/*!
 * @name 三站直搜音源（hi·曼波·xmwav）
 * @description 无视当前平台，按歌名+歌手在 flac.music.hi.cn、manboyy.cc、xmwav.net 并行搜索并返回在线播放直链。
 * @version 1.0.0
 * @author 聆听
 * @support wy tx kw kg mg
 * @quality 128k 320k flac
 */
(function () {
  'use strict';

  var lx = globalThis.lx;
  if (!lx || !lx.request || !lx.on || !lx.send) throw new Error('播放器未提供 LX 音源接口');

  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
  var REQ_TIMEOUT = 7000;

  function decodeHtml(s) {
    return String(s || '')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(Number(n)); });
  }

  function norm(s) {
    return decodeHtml(s)
      .toLowerCase()
      .replace(/[（(\[【][^）)\]】]*[）)\]】]/g, '')
      .replace(/[\s\-_·'’"“”.,，。!！?？:：、&/\\]/g, '');
  }

  function cleanName(s) {
    return decodeHtml(s)
      .replace(/[（(\[【][^）)\]】]*[）)\]】]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitArtists(s) {
    return String(s || '')
      .split(/[\/,&、;；]|feat\.?|ft\.?|\s+vs\.?\s+/i)
      .map(norm)
      .filter(function (x) { return x.length > 0; });
  }

  function artistMatch(target, candidate) {
    var a = splitArtists(target);
    var b = splitArtists(candidate);
    if (!a.length) return true;
    if (!b.length) return false;
    for (var i = 0; i < a.length; i++) {
      for (var j = 0; j < b.length; j++) {
        if (a[i] === b[j] || a[i].indexOf(b[j]) >= 0 || b[j].indexOf(a[i]) >= 0) return true;
      }
    }
    return false;
  }

  function strictName(s) {
    return decodeHtml(s).toLowerCase().replace(/[\s\-_·'’"“”.,，。!！?？:：、&/\\]/g, '');
  }

  var VERSION_MARKERS = ['伴奏', '纯音乐', 'ktv', 'live', '现场', '翻唱', 'cover', 'dj', 'remix', '混音', '加速', '慢速', '降速', '女声', '男声', '钢琴版', '吉他版', '八音盒', '铃声', '片段', '串烧'];

  // 名称必须匹配；歌手若提供则必须对上，避免搜到同名翻唱；原版优先于 Live/伴奏/翻唱版本。
  function scoreSong(targetName, targetSinger, candName, candArtist) {
    var nt = norm(targetName), nc = norm(candName);
    if (!nt || !nc) return -1;
    var titleScore = nt === nc ? 100 : ((nc.indexOf(nt) >= 0 || nt.indexOf(nc) >= 0) ? 50 : 0);
    if (!titleScore) return -1;
    if (targetSinger && !artistMatch(targetSinger, candArtist)) return -1;
    var rawTarget = decodeHtml(targetName).toLowerCase();
    var rawCand = decodeHtml(candName).toLowerCase();
    var score = titleScore + (targetSinger ? 60 : 0);
    if (strictName(targetName) === strictName(candName)) score += 30;
    for (var i = 0; i < VERSION_MARKERS.length; i++) {
      var marker = VERSION_MARKERS[i];
      if (rawCand.indexOf(marker) >= 0 && rawTarget.indexOf(marker) < 0) score -= 35;
    }
    return score;
  }

  function pickBest(list, name, singer, nameOf, artistOf) {
    var best = null, bestScore = -1;
    for (var i = 0; i < (list || []).length; i++) {
      var item = list[i];
      var score = scoreSong(name, singer, nameOf(item), artistOf(item));
      if (score > bestScore) { best = item; bestScore = score; }
    }
    return best;
  }

  function request(url, options) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var cancel = null;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        try { if (typeof cancel === 'function') cancel(); } catch (_) {}
        reject(new Error('请求超时'));
      }, (options && options.timeout) || REQ_TIMEOUT);
      function finish(error, response, body) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (error) return reject(new Error(error.message || String(error)));
        response = response || {};
        var code = Number(response.statusCode || 0);
        if (code >= 400) return reject(new Error('HTTP ' + code));
        resolve({ status: code, body: body !== undefined ? body : response.body, headers: response.headers || {} });
      }
      try {
        var opts = Object.assign({ method: 'GET', timeout: (options && options.timeout) || REQ_TIMEOUT, headers: { 'User-Agent': UA } }, options || {});
        cancel = lx.request(url, opts, finish);
      } catch (e) {
        finish(e);
      }
    });
  }

  function parseJson(text) {
    if (text && typeof text === 'object') return text;
    try { return JSON.parse(text); } catch (_) { return null; }
  }

  // ---- 站点 1：flac.music.hi.cn（酷我，支持 FLAC/320k/128k） ----
  function pickHiQuality(minfo, quality) {
    var target = quality === 'flac' ? 2000 : (quality === '320k' ? 320 : 128);
    var best = null, bestDiff = Infinity;
    for (var i = 0; i < (minfo || []).length; i++) {
      var m = minfo[i];
      if (!m || !m.format) continue;
      var br = Number(m.bitrate) || (m.format === 'flac' ? 2000 : 128);
      var diff = Math.abs(br - target);
      if (diff < bestDiff) { best = m; bestDiff = diff; }
    }
    return best || { format: quality === 'flac' ? 'flac' : 'mp3', bitrate: target };
  }

  async function hiPost(act, form) {
    var headers = {
      'Origin': 'https://flac.music.hi.cn',
      'Referer': 'https://flac.music.hi.cn/'
    };
    var lastError = new Error('hi.cn 请求失败');
    for (var attempt = 0; attempt < 3; attempt++) {
      var res = await request('https://flac.music.hi.cn/ajax.php?act=' + act, {
        method: 'POST',
        headers: headers,
        form: form
      });
      var data = parseJson(res.body);
      if (data && data.code === 0) return data;
      lastError = new Error('hi.cn ' + ((data && data.msg) || '响应异常'));
      if (attempt < 2) await new Promise(function (r) { setTimeout(r, 250); });
    }
    throw lastError;
  }

  async function fromHi(name, singer, keyword, quality) {
    var data = await hiPost('search', { platform: 'kuwo', keyword: keyword, page: '1', size: '12' });
    var list = data.data && data.data.list;
    if (!list || !list.length) throw new Error('hi.cn 无搜索结果');
    var song = pickBest(list, name, singer, function (x) { return x.name; }, function (x) { return x.artist; });
    if (!song) throw new Error('hi.cn 无匹配歌曲');
    var m = pickHiQuality(song.minfo, quality);
    var urlData = await hiPost('getUrl', {
      platform: 'kuwo',
      songid: song.id,
      format: m.format,
      bitrate: String(m.bitrate),
      time: String(song.time),
      sign: String(song.sign)
    });
    var url = urlData.data && urlData.data.url;
    if (!url) throw new Error('hi.cn 取址失败');
    return url;
  }

  // ---- 站点 2：manboyy.cc（搜索后需按 id 取详情里的 url） ----
  async function fromMan(name, singer, keyword) {
    var res = await request('https://manboyy.cc/api/music/getMusicListByKeyword?keyword=' + encodeURIComponent(keyword), {
      headers: { 'Referer': 'https://manboyy.cc/' }
    });
    var list = parseJson(res.body);
    if (!Array.isArray(list) || !list.length) throw new Error('manboyy 无搜索结果');
    var song = pickBest(list, name, singer, function (x) { return x.name; }, function (x) { return x.artist_name; });
    if (!song || !song.id) throw new Error('manboyy 无匹配歌曲');
    var infoRes = await request('https://manboyy.cc/api/music/getMusicInfoById?id=' + encodeURIComponent(song.id), {
      headers: { 'Referer': 'https://manboyy.cc/' }
    });
    var info = parseJson(infoRes.body);
    if (!info || !info.url) throw new Error('manboyy 无播放地址');
    return info.url;
  }

  // ---- 站点 3：xmwav.net（搜索页 -> 歌曲页解析 audio data-src） ----
  async function fromXmwav(name, singer, keyword) {
    var res = await request('https://www.xmwav.net/xmmusicsrc/?keyword=' + encodeURIComponent(keyword), {
      headers: { 'Referer': 'https://www.xmwav.net/' }
    });
    var html = String(res.body || '');
    var re = /<li class="astra_songs__item">[\s\S]*?<a class="astra_songs__link" href="\/xmmusic\/(\d+)\.html"[\s\S]*?<span class="astra_songs__name">([\s\S]*?)<\/span>/g;
    var list = [], m;
    while ((m = re.exec(html))) {
      var full = decodeHtml(m[2]).trim();
      var cut = full.lastIndexOf(' - ');
      var title = cut > 0 ? full.slice(0, cut).trim() : full;
      var artist = cut > 0 ? full.slice(cut + 3).trim() : '';
      list.push({ id: m[1], name: title, artist: artist });
    }
    if (!list.length) throw new Error('xmwav 无搜索结果');
    var song = pickBest(list, name, singer, function (x) { return x.name; }, function (x) { return x.artist; });
    if (!song) throw new Error('xmwav 无匹配歌曲');
    var page = await request('https://www.xmwav.net/xmmusic/' + song.id + '.html', {
      headers: { 'Referer': 'https://www.xmwav.net/xmmusicsrc/' }
    });
    var tag = /<audio[^>]*id="astra_audio"[^>]*>/.exec(String(page.body || ''));
    if (!tag) throw new Error('xmwav 页面无音频标签');
    var src = /data-src="([^"]+)"/.exec(tag[0]);
    if (!src) throw new Error('xmwav 页面无音频地址');
    return decodeHtml(src[1]);
  }

  function firstSuccess(tasks) {
    return new Promise(function (resolve, reject) {
      var pending = tasks.length, errors = [], done = false;
      if (!pending) return reject(new Error('没有可用音源站点'));
      tasks.forEach(function (run, i) {
        Promise.resolve().then(run).then(function (url) {
          if (done) return;
          if (!url) {
            errors[i] = '空地址';
            if (--pending === 0) reject(new Error('全部站点失败：' + errors.join('；')));
            return;
          }
          done = true;
          resolve(url);
        }, function (err) {
          errors[i] = err && err.message ? err.message : String(err);
          if (done) return;
          if (--pending === 0) reject(new Error('全部站点失败：' + errors.join('；')));
        });
      });
    });
  }

  async function resolveMusic(info, quality) {
    info = info || {};
    var meta = info.meta || {};
    var name = String(info.name || meta.name || '').trim();
    var singer = String(info.singer || meta.singer || info.artist || '').trim();
    if (!name) throw new Error('缺少歌曲名');
    var keyword = cleanName(name) || name;
    var tasks = [
      function () { return fromMan(name, singer, keyword); },
      function () { return fromXmwav(name, singer, keyword); },
      function () { return fromHi(name, singer, keyword, quality); }
    ];
    return firstSuccess(tasks);
  }

  lx.on(lx.EVENT_NAMES.request, function (event) {
    if (!event || event.action !== 'musicUrl') return Promise.reject(new Error('仅支持歌曲播放取链'));
    var payload = event.info || {};
    return resolveMusic(payload.musicInfo || {}, payload.type || '128k');
  });

  var names = { kw: '酷我音乐', wy: '网易云音乐', tx: 'QQ音乐', kg: '酷狗音乐', mg: '咪咕音乐' };
  var sources = {};
  ['kw', 'wy', 'tx', 'kg', 'mg'].forEach(function (key) {
    sources[key] = { name: names[key], type: 'music', actions: ['musicUrl'], qualitys: ['128k', '320k', 'flac'] };
  });
  lx.send(lx.EVENT_NAMES.inited, { openDevMode: false, status: true, sources: sources });
})();



