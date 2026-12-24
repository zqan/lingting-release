# 聆听 · 公开成品仓库

聚合音乐播放器（Windows 安装版 / Android 版）的成品发布仓库，只存放可执行成品、校验值与自动更新清单；源码不在本仓库公开。

## 最新版本

| 平台 | 版本 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows x64 安装版 | 1.0.32 | [lingting-desktop-1.0.32-x64.msi](https://gitee.com/zqan/lingting-release/releases/download/lingting-desktop-1.0.32/lingting-desktop-1.0.32-x64.msi) | 用户级安装到 `%LOCALAPPDATA%\Programs\聆听`，自动创建桌面/开始菜单快捷方式 |
| Android arm64 / x86_64 | 1.0.33 | [lingting-android-1.0.33.apk](https://gitee.com/zqan/lingting-release/releases/download/lingting-android-1.0.33/lingting-android-1.0.33.apk) | versionCode 34，包名 `com.lingting.app` |

校验值见对应 Release 的 `.sha256` 附件。

## 自动更新清单

- Windows：<https://gitee.com/zqan/lingting-release/raw/master/update-win.json>
- Android：<https://gitee.com/zqan/lingting-release/raw/master/update-android.json>

客户端「关于 → 自动更新」读取上述清单，下载成品并校验 SHA256 后安装；电脑版拉起 MSI，安卓版调起系统安装器。旧版客户端通过小工具仓库的旧清单收到新版信息后，也会自动更新到本仓库版本。

## 本版更新

- 八路并发取址：加密平台（music-lib）最多 4 路 + 洛雪音源最多 4 路同时取址，Range 严格探活，首个通过的直接起播。
- 洛雪多音源参与：音源列表里的多个脚本各算 1 路（最多 4 个脚本），按脚本支持平台自动分配；只有列表里仅剩 1 个脚本时，才在该脚本内按平台拆分 4 路。
- 版本过滤更严：补充演唱会、巡演、音乐会、cover、KTV 等版本关键词，避免把 Live、翻唱当原曲。
- 结果联动：并发获胜歌曲自动替换播放队列槽位并更新平台标签；安卓下一首预取与下载同步使用获胜音源。
- 修改bug。

## 相关项目

- 聚合音乐播放器说明与双端能力：见 [zqan/xiaogongju](https://gitee.com/zqan/xiaogongju) 工具索引
- 小工具仓库仍维护全部工具索引与直链：<https://gitee.com/zqan/xiaogongju>