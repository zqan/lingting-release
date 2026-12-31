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
| Windows x64 安装版 | 1.0.41 | [lingting-desktop-1.0.41-x64.msi](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.41/lingting-desktop-1.0.41-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.42 | [lingting-android-1.0.42.apk](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.42/lingting-android-1.0.42.apk) | versionCode 43，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.41 / 1.0.42）

- **换源匹配更准**：简繁归一、短标题严格匹配，版本类别签名拦截 Live/伴奏/翻唱/DJ/续作/Extended/Nightcore，拉丁歌手防误配；同名不同时长分级（严格 ≤5 秒或 2%，接近档 ≤15 秒仅在严格候选失败后兜底并提示时长差异，下载仍严格）。
- **公开平台插件**：聚合网易云/QQ音乐/酷我/酷狗搜索、歌单、12 张榜单与推荐，与现有插件并发工作；插件安装/卸载后双端浏览页即时刷新。
- **安卓下载队列**：最多 2 首并行、显示排队/准备/进度，已下载同名文件防重复、空间与码率校验、408/429/5xx 退避续传并清理遗留 `.part`。
- **其他**：三音源融合改为作者发布在线 URL（安禾音源商店同版本地址）；清理旧仓库入口与链接，统一 GitHub；插件商店 1.3.4、元数据插件重签。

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
