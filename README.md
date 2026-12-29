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
| Windows x64 安装版 | 1.0.39 | [lingting-desktop-1.0.39-x64.msi](https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.39/lingting-desktop-1.0.39-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.40 | [lingting-android-1.0.40.apk](https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.40/lingting-android-1.0.40.apk) | versionCode 41，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.39 / 1.0.40）

- **双端歌曲下载兜底**：按音质阶梯、候选地址与聚合搜索同曲换源多轮重试，下载后校验音频完整性并补齐歌词/封面；安卓改为应用内带请求头与断点续传的下载器。
- **搜索并发扩展**：搜索同时接入加密平台 X、公开平台 X 与洛雪脚本，统一合并去重排序。
- **播放与内容增强**：补齐歌词 2.0、本地曲库索引、真无缝播放、插件健康度等能力，并修复全功能测试中的搜索、音质切换、显示与播放恢复问题。
- 修改 bug。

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