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
| Windows x64 安装版 | 1.0.38 | [lingting-desktop-1.0.38-x64.msi](https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.38/lingting-desktop-1.0.38-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.39 | [lingting-android-1.0.39.apk](https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.39/lingting-android-1.0.39.apk) | versionCode 40，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.38 / 1.0.39）

- **自动更新双通道**：设置 → 关于新增「更新通道」切换，电脑版与安卓版均可选 `GitHub · ghproxy.io`（主通道，加速）或 `Gitee 备用`（直连）；下载失败自动按代理候选回退，并校验体积与 SHA256。
- **GitHub 主代理统一为 `ghproxy.io`**：插件市场、音源商店、自动更新与双仓库清单中的 GitHub 直链统一走 `ghproxy.io`，保留 `gh-proxy.com` / `wget.la` / 直连回退。
- **音源商店「全部导入」完成态修复**：电脑版与安卓版完成后弹出成功/失败数量与失败列表弹窗，进度条停止闪烁。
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