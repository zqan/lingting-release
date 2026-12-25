# 聆听 · 公开成品仓库

聚合音乐播放器（Windows 安装版 / Android 版）的成品发布仓库，只存放可执行成品、校验值与自动更新清单；源码不在本仓库公开。

## 最新版本

| 平台 | 版本 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows x64 安装版 | 1.0.34 | [lingting-desktop-1.0.34-x64.msi](https://gitee.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.34/lingting-desktop-1.0.34-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.35 | [lingting-android-1.0.35.apk](https://gitee.com/zqan/lingting-release/releases/download/lingting-android-1.0.35/lingting-android-1.0.35.apk) | versionCode 36，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件。

## 自动更新清单

- Windows：<https://gitee.com/zqan/lingting-release/raw/master/update-win.json>
- Android：<https://gitee.com/zqan/lingting-release/raw/master/update-android.json>

客户端「关于 → 自动更新」读取上述清单，下载成品并校验 SHA256 后安装；电脑版拉起 MSI，安卓版调起系统安装器。旧版客户端通过小工具仓库的旧清单收到新版信息后，也会自动更新到本仓库版本。

## 本版更新

- 音源商店改为在线读取 Gitee 小工具仓库的 `音源/sources.json`，新增/删除/排序音源只需改仓库清单，不用再更新 App；断网或读取失败自动回退内置清单。
- 插件市场同样以仓库 `插件/plugins.json` 为准，并取消来源白名单写死，新增/删除插件条目无需更新 App。
- 音源商店增加「刷新」按钮与在线/内置清单状态提示。
- 修改 bug。

## 相关项目

- 聚合音乐播放器说明与双端能力：见 [zqan/xiaogongju](https://gitee.com/zqan/xiaogongju) 工具索引
- 小工具仓库仍维护全部工具索引与直链：<https://gitee.com/zqan/xiaogongju>