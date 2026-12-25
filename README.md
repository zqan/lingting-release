# 聆听 · 公开成品仓库

聚合音乐播放器（Windows 安装版 / Android 版）的成品发布仓库，只存放可执行成品、校验值与自动更新清单；源码不在本仓库公开。

## 最新版本

| 平台 | 版本 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows x64 安装版 | 1.0.33 | [lingting-desktop-1.0.33-x64.msi](https://gitee.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.33/lingting-desktop-1.0.33-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.34 | [lingting-android-1.0.34.apk](https://gitee.com/zqan/lingting-release/releases/download/lingting-android-1.0.34/lingting-android-1.0.34.apk) | versionCode 35，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件。

## 自动更新清单

- Windows：<https://gitee.com/zqan/lingting-release/raw/master/update-win.json>
- Android：<https://gitee.com/zqan/lingting-release/raw/master/update-android.json>

客户端「关于 → 自动更新」读取上述清单，下载成品并校验 SHA256 后安装；电脑版拉起 MSI，安卓版调起系统安装器。旧版客户端通过小工具仓库的旧清单收到新版信息后，也会自动更新到本仓库版本。

## 本版更新

- 音源商店新增「六源合一」v1.7.3（by 研发1号，原仓库 hebijunge/musicfree-plugins），通过 gh-proxy 代理直连。
- 支持六平台取址：酷狗 kg、酷我 kw、咪咕 mg、汽水 qs、QQ tx、网易 wy；可解析 128k/320k/flac（qs 仅 128k）。
- 修改bug。

## 相关项目

- 聚合音乐播放器说明与双端能力：见 [zqan/xiaogongju](https://gitee.com/zqan/xiaogongju) 工具索引
- 小工具仓库仍维护全部工具索引与直链：<https://gitee.com/zqan/xiaogongju>