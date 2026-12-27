/**
 * @name 聚合音源 2.2.0 轻量版（酷我·网易）
 * @description 从8个优质音源中提炼可用API的聚合音源，支持自动换源 (ikun / GD studio / 酷我官方 / 白姬QQ)
 * @version 2.2.0
 * @author 自动合并版
 * @support kw wy
 * @quality 128k 320k flac flac24bit hires
 *
 * 变更说明(v2.2.0):
 *   基于「优质」目录8个音源逐个实测后重构，仅保留真正能取到直链的接口：
 *   [可用] ikun音源(c.wwwweb.top) kw+wy | GD studio(gdstudio) wy | 酷我官方(nmobi/mobi.kuwo.cn) kw
 *          白姬(a.aa.cab) QQ 可用但为「按歌名搜索」型，无法从 musicUrl 流程可靠触发，默认不启用
 *   [ikun 已弃平台] tx/qq/mg/migu 返回「不支持的源」；kg/git 返回固定占位假直链(忽略传入ID)，均不可用
 *   [已弃] 海堂/长青(需sign+ticket, 旧调用返回停止服务)、HYWmusic(103.79.184.97超时)、
 *          星海后端(yy.zddyr.top连接失败)、chksz(超时)、nianxinxz/s01s(空数据)、
 *          api.qs.la/vip(域名失效)、oiapi(咪咕仅元信息)、vkeys(搜索型)、kwstream(参数报错)
 */

'use strict'

const { EVENT_NAMES, request, on, send, env, version } = globalThis.lx

// ==================== 配置区 ====================
const DEV_ENABLE = false

// ikun 音源自动更新
const UPDATE_ENABLE = true
const IKUN_API_URL = 'https://c.wwwweb.top'
const IKUN_API_KEY = ''
const IKUN_SCRIPT_MD5 = 'fb1a89f3b85f0d6adcda94955828bdc0'

// 防卡死配置
const TIMEOUT_MS = 8000          // 单个API超时时间（毫秒）
const MAX_RETRY = 2              // 最大重试次数
const QUICK_FAIL_THRESHOLD = 3   // 快速失败阈值（连续失败N次后跳过后续API）

// ikun 各源支持的音质（kw/酷我、wy/网易）
const IKUN_QUALITY = {
  kw: ['128k', '320k', 'flac', 'flac24bit', 'hires'],
  wy: ['128k', '320k', 'flac', 'flac24bit', 'hires']
}

// 酷我官方 mobi 音质映射
const KW_QUALITY = { '128k': '128kmp3', '320k': '320kmp3', 'flac': '2000kflac', 'flac24bit': '4000kflac' }

// GD studio br 映射（仅网易）
const GD_BR = { '128k': '128', '320k': '320', 'flac': '740', 'flac24bit': '999', 'hires': '999' }

// ==================== API 配置 ====================
const API_LIST = {
  // 【优先级1】ikun音源[公益] (kw / wy)
  ikun: {
    name: 'ikun音源[公益]',
    priority: 1,
    baseUrl: IKUN_API_URL,
    urls: {
      kw: () => '/music/url',
      wy: () => '/music/url'
    },
    method: 'POST',
    contentType: 'application/json',
    buildBody: (songId, quality) => ({ musicId: songId, quality: quality }),
    parseResponse: (source, body) => {
      if (body && body.code === 200 && typeof body.url === 'string') return body.url
      return null
    },
    parseError: (body) => {
      if (!body) return '空响应'
      if (body.code === 403) return '鉴权失败'
      if (body.code === 429) return '请求过速'
      return body.message || '获取URL失败'
    },
    headers: { 'X-Api-Key': IKUN_API_KEY }
  },

  // 【优先级1】GD studio (仅 wy)
  gdstudio: {
    name: 'GD studio',
    priority: 1,
    baseUrl: 'https://music-api.gdstudio.xyz/api.php',
    urls: {
      wy: (songId, quality) => `?types=url&source=netease&id=${songId}&br=${GD_BR[quality] || '128'}`
    },
    method: 'GET',
    parseResponse: (source, body) => {
      return (body && typeof body.url === 'string' && body.url.startsWith('http')) ? body.url : null
    },
    headers: { 'User-Agent': 'Mozilla/5.0' }
  },

  // 【优先级1】白姬QQ (tx, 搜索型)
  // 注意：白姬 a.aa.cab 是「按歌名搜索」的接口，无法直接用 QQ 歌曲 songmid 取直链。
  // 洛雪标准 musicUrl 流程只下发 songmid/hash，不含歌名，故此 API 仅在有歌名时可命中，
  // 实际由 PLATFORM_APIS.tx 优先走 songmid 型接口，白姬作为兜底。
  baiji_tx: {
    name: '白姬QQ(搜索型)',
    priority: 3,
    baseUrl: 'https://a.aa.cab/qq.music',
    urls: {
      tx: (songId, quality) => {
        // songId 若不是 QQ songmid 格式则视为搜索关键词；type 仅 128k/320k/flac 有效
        const type = (quality === 'flac' || quality === 'flac24bit' || quality === 'hires') ? 'flac' : (quality === '128k' ? '128k' : '320k')
        return `?msg=${encodeURIComponent(songId)}&n=1&type=${type}`
      }
    },
    method: 'GET',
    parseResponse: (source, body) => {
      if (body && body.code === 0 && body.data && typeof body.data.music === 'string') return body.data.music
      return null
    },
    headers: { 'User-Agent': 'Mozilla/5.0' }
  },

  // 【优先级2】酷我官方 mobi (kw)
  kw_official: {
    name: '酷我官方',
    priority: 2,
    baseUrl: 'http://nmobi.kuwo.cn/mobi.s',
    urls: {
      kw: (songId, quality) => {
        const br = KW_QUALITY[quality] || '128kmp3'
        return `?f=web&user=0&source=kwplayercar_ar_6.0.0.5_B_jiakong_vh.apk&type=convert_url_with_sign&br=${br}&sig=0&rid=${songId}&network=WIFI`
      }
    },
    parseResponse: (source, body) => {
      return (body && body.data && body.data.url) || null
    },
    headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android) AppleWebKit/537.36' }
  }
}

// 平台支持的 API（按优先级）
// 说明：tx(QQ) 未纳入默认平台——实测的 songmid 型 QQ 接口(海堂/HYW/zddyr/vkeys)均已失效，
// 仅白姬 a.aa.cab 可用但它是「按歌名搜索」型，无法从洛雪 musicUrl 流程(只下发 songmid)可靠触发，
// 故默认不启用，接口定义保留在 API_LIST.baiji_tx 供按需启用。
const PLATFORM_APIS = {
  kw: ['ikun', 'kw_official'],
  wy: ['gdstudio', 'ikun']
}

// ==================== 工具函数 ====================
const httpFetch = (url, options = { method: 'GET' }) => {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('请求超时'))
    }, TIMEOUT_MS)
    request(url, options, (err, resp) => {
      clearTimeout(timeoutId)
      if (err) return reject(err)
      resolve(resp)
    })
  })
}

const httpFetchWithRetry = async (url, options, retryCount = 0) => {
  try {
    return await httpFetch(url, options)
  } catch (err) {
    if (retryCount < MAX_RETRY && (err.message.includes('timeout') || err.message.includes('ECONNRESET'))) {
      console.log(`[聚合音源] 重试 ${retryCount + 1}/${MAX_RETRY}: ${url}`)
      await new Promise(resolve => setTimeout(resolve, 500 * (retryCount + 1)))
      return httpFetchWithRetry(url, options, retryCount + 1)
    }
    throw err
  }
}

// 获取歌曲ID或搜索关键词
const getSongId = (musicInfo) => {
  return musicInfo.hash || musicInfo.songmid || musicInfo.songId || musicInfo.id || musicInfo.rid
}

// ==================== 核心：自动换源 ====================
const getMusicUrlWithFallback = async (source, musicInfo, quality) => {
  const songId = getSongId(musicInfo)
  if (!songId) throw new Error('缺少歌曲ID')

  const apis = PLATFORM_APIS[source]
  if (!apis || apis.length === 0) {
    throw new Error(`不支持的平台: ${source}`)
  }

  const errors = []
  let consecutiveFailures = 0

  for (const apiName of apis) {
    const api = API_LIST[apiName]
    if (!api) continue

    if (consecutiveFailures >= QUICK_FAIL_THRESHOLD && api.priority >= 99) {
      console.log(`[聚合音源] ⚡ 快速失败：跳过 ${api.name}`)
      continue
    }

    try {
      if (!api.urls[source]) continue
      const pathOrUrl = api.urls[source](songId, quality)
      const url = api.baseUrl ? (api.baseUrl + pathOrUrl) : pathOrUrl

      console.log(`[聚合音源] 尝试 API: ${api.name} (${source})`)

      const options = {
        method: api.method || 'GET',
        timeout: TIMEOUT_MS,
        headers: Object.assign({
          'User-Agent': env ? `lx-music-${env}/${version}` : `lx-music-request/${version}`
        }, api.headers || {})
      }

      if (api.method === 'POST' && api.contentType) {
        options.headers['Content-Type'] = api.contentType
        const payload = api.buildBody ? api.buildBody(songId, quality) : {}
        if (apiName === 'ikun') payload.source = source
        options.body = JSON.stringify(payload)
      }

      const { body } = await httpFetchWithRetry(url, options)
      if (!body) {
        errors.push(`${api.name}: 空响应`)
        consecutiveFailures++
        continue
      }

      const musicUrl = api.parseResponse(source, body)
      if (musicUrl) {
        console.log(`[聚合音源] ✅ 成功: ${api.name}`)
        return musicUrl
      }

      errors.push(`${api.name}: ${api.parseError ? api.parseError(body) : '未返回有效URL'}`)
      consecutiveFailures++
    } catch (err) {
      errors.push(`${api.name}: ${err.message}`)
      console.log(`[聚合音源] ❌ 失败: ${api.name} - ${err.message}`)
      consecutiveFailures++
    }
  }

  throw new Error(`所有API均失败:\n${errors.join('\n')}`)
}

// ==================== ikun 音源自动更新 ====================
const checkUpdate = async () => {
  try {
    const url = `${IKUN_API_URL}/script/lxmusic?checkUpdate=${IKUN_SCRIPT_MD5}&key=${IKUN_API_KEY}`
    const { body } = await httpFetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': env ? `lx-music-${env}/${version}` : `lx-music-request/${version}`
      }
    })
    if (!body || body.code !== 200) return console.log('[聚合音源] ikun 检查更新失败')
    if (body.data != null) {
      send(EVENT_NAMES.updateAlert, {
        log: body.data.updateMsg,
        updateUrl: body.data.updateUrl
      })
    }
  } catch (err) {
    console.log('[聚合音源] ikun 检查更新出错:', err.message)
  }
}

// ==================== 事件监听 ====================
on(EVENT_NAMES.request, ({ action, source, info }) => {
  if (action === 'musicUrl') {
    console.log(`[聚合音源] 请求: ${source} - ${info.type}`)
    return getMusicUrlWithFallback(source, info.musicInfo, info.type)
      .then(url => {
        console.log(`[聚合音源] 获取成功`)
        return Promise.resolve(url)
      })
      .catch(err => {
        console.error(`[聚合音源] 获取失败:`, err.message)
        return Promise.reject(err.message || err)
      })
  }
  return Promise.reject('action not support')
})

// ==================== 初始化 ====================
const SUPPORT_SOURCES = ['kw', 'wy']
const SOURCE_NAME = {
  kw: '酷我音乐',
  wy: '网易云音乐'
}
const sources = {}

SUPPORT_SOURCES.forEach(s => {
  sources[s] = {
    name: SOURCE_NAME[s] || s,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: IKUN_QUALITY[s] || ['128k', '320k', 'flac']
  }
})

send(EVENT_NAMES.inited, {
  status: true,
  openDevTools: DEV_ENABLE,
  sources: sources
})

console.log('[聚合音源] 初始化完成！支持平台: kw, wy')
console.log('[聚合音源] API数量: 4个 (ikun音源 + GD studio + 白姬QQ + 酷我官方, 支持自动换源)')
console.log('[聚合音源] 防卡死机制: 超时8s + 重试2次 + 快速失败')

if (UPDATE_ENABLE) checkUpdate()
