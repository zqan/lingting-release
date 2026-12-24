# 聆听 · 公开成品仓库

聚合音乐播放器（Windows 安装版 / Android 版）的成品发布仓库，只存放可执行成品、校验值与自动更新清单；源码不在本仓库公开。

## 最新版本

| 平台 | 版本 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows x64 安装版 | 1.0.31 | [lingting-desktop-1.0.31-x64.msi](https://gitee.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.31/lingting-desktop-1.0.31-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.32 | [lingting-android-1.0.32.apk](https://gitee.com/zqan/lingting-release/releases/download/lingting-android-1.0.32/lingting-android-1.0.32.apk) | versionCode 33，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件。

## 自动更新清单

- Windows：<https://gitee.com/zqan/lingting-release/raw/master/update-win.json>
- Android：<https://gitee.com/zqan/lingting-release/raw/master/update-android.json>

客户端「关于 → 自动更新」读取上述清单，下载成品并校验 SHA256 后安装；电脑版拉起 MSI，安卓版调起系统安装器。旧版客户端通过小工具仓库的旧清单收到新版信息后，也会自动更新到本仓库版本。

## 本版更新

- 电脑版 1.0.31：自动更新源迁移到本仓库；新增下一首预缓存；发现页过滤相声、评书等非音乐歌单。
- 安卓版 1.0.32：自动更新源迁移到本仓库；洛雪音源失败自动兜底；下一首整首预取到内存，命中后直接内存播放；发现页过滤相声、评书等非音乐歌单。
- 修改bug：同步跨平台换源回退修复，部分歌曲可继续匹配到可播平台。

## 相关项目

- 聚合音乐播放器说明与双端能力：见 [zqan/xiaogongju](https://gitee.com/zqan/xiaogongju) 工具索引
- 小工具仓库仍维护全部工具索引与直链：<https://gitee.com/zqan/xiaogongju>