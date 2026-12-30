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
| Windows x64 安装版 | 1.0.40 | [lingting-desktop-1.0.40-x64.msi](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.40/lingting-desktop-1.0.40-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.41 | [lingting-android-1.0.41.apk](https://ghproxy.io/https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.41/lingting-android-1.0.41.apk) | versionCode 42，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.40 / 1.0.41）

- **双端体验**：A-B 循环、睡眠定时（最后 3 秒淡出/播完当前）、桌面 0.5–2× 倍速、重复 3/5 次、听歌统计增强（时间筛选/今日收听/近 14 天每日收听）。
- **第二批功能**：跳过静音、多根目录与文件夹层级、书签/笔记并可复用 A-B、应用内标签覆盖。
- **开源能力补齐**：本地曲库移动复用、歌词偏移、桌面在线无缝、CUE 分轨、DSP 预设/电平表/模块旁路、来源健康度、M3U8 互通、交叉淡入淡出、规则/智能歌单、歌词 2.0 对唱/翻译/音译、Last.fm/ListenBrainz 听歌记录与网页授权、Last.fm Now Playing、本地批量补歌词；修复多项真机与桌面测试问题。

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
- Gitee 成品仓库（镜像）：<https://gitee.com/zqan/lingting-release>
- Gitee 小工具索引：<https://gitee.com/zqan/xiaogongju>