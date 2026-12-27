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
| Windows x64 安装版 | 1.0.37 | [lingting-desktop-1.0.37-x64.msi](https://github.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.37/lingting-desktop-1.0.37-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.38 | [lingting-android-1.0.38.apk](https://github.com/zqan/lingting-release/releases/download/lingting-android-1.0.38/lingting-android-1.0.38.apk) | versionCode 39，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件，也随文件放在 `成品/` 目录。

## 本版更新（1.0.37 / 1.0.38）

- **加密平台3 上线**：插件市场新增「加密平台3」（密码启动，酷我 / 网易 / QQ / 酷狗 / 音乐库五路并发），电脑版与安卓版均可直接安装使用。
- **通用加密与并发插件架构**：插件可声明 `adapters` 与 `concurrency`，自动接入统一并发取址池；以后新增插件或音源无需升级主体。
- **插件安装与更新不再弹窗确认**；插件市场继续支持 GitHub 主仓库 / Gitee 备用仓库切换。
- **音效能力补齐**：参数 EQ 支持 LP / HP / BP / NO / AP biquad 与 8 阶自定义 IIR，Equalizer APO 导入支持 LSC / HSC / IIR / Convolution，新增 WAV 脉冲响应卷积与干湿混合。
- **自适应优化**：AutoEQ 型号匹配支持无连字符、世代与基础款优先，排除通用设备名；输出设备切换/热插拔后自动套用对应设备配置。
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