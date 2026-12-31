# 聆听 · 公开成品仓库

聚合音乐播放器（Windows 安装版 / Android 版）的公开仓库，存放可执行成品、插件、音源、校验值与自动更新清单；源码在私有仓库 `zqan/lingting-src` 维护，不在本仓库公开。

## 目录

- `成品/`：Windows 安装包、Android APK 及 `.sha256` 校验值
- `插件/`：插件市场 `.ltp` 插件包与 `plugins.json` 清单
- `音源/`：在线音源脚本与 `sources.json` 清单
- `update-win.json` / `update-android.json`：两端自动更新清单

## 最新版本

| 平台 | 版本 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows x64 安装版 | 1.0.42 | [lingting-desktop-1.0.42-x64.msi](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.42/lingting-desktop-1.0.42-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.43 | [lingting-android-1.0.43.apk](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.43/lingting-android-1.0.43.apk) | versionCode 44，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.42 / 1.0.43）

- **搜索与换源去污染**：按歌手名搜索时首位歌手完全匹配优先，标题带歌手名的合集/翻唱不再压过原唱；现场、DJ、串烧、试听、清唱、加速、降调及 60–90 秒短剪辑统一降权；自动换源拒绝“孙燕姿翻唱/伴奏”等伪歌手名与带修饰后缀的歌手包含匹配。
- **公开平台插件 1.1.0**：插件介绍注明接口来自网络公开收集；聚合网易云、QQ 音乐、酷我、酷狗、音乐库的搜索/歌单/榜单/推荐，并内置五路取源，播放与自动换源统一走签名插件包。
- **沿用能力**：版本签名拦截（Live/伴奏/翻唱/DJ/续作/Extended/Nightcore）、同名不同时长分级、插件市场、下载队列、GitHub 自动更新与代理直链。

## 自动更新清单

- Windows：<https://raw.githubusercontent.com/zqan/lingting-release/master/update-win.json>
- Android：<https://raw.githubusercontent.com/zqan/lingting-release/master/update-android.json>

客户端「关于 → 自动更新」读取清单，下载成品并校验 SHA256 后安装；电脑版拉起 MSI，安卓版调起系统安装器。

## 插件与音源清单

- 插件市场：<https://raw.githubusercontent.com/zqan/lingting-release/master/插件/plugins.json>
- 音源商店：<https://raw.githubusercontent.com/zqan/lingting-release/master/音源/sources.json>

新增、删除或调整插件和音源只需修改对应目录与清单。

## 相关项目

- 私有源码仓库：[zqan/lingting-src](https://github.com/zqan/lingting-src)
- 成品仓库：[zqan/lingting-release](https://github.com/zqan/lingting-release)
- 插件市场：[plugins.json](https://raw.githubusercontent.com/zqan/lingting-release/master/插件/plugins.json)
