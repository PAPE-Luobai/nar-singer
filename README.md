# NAR Singer

面向 K 歌、翻唱与多轨录音的本地化音频应用。伴奏导入、人声录制、混音处理全部在设备本地完成，音频不会上传到任何服务器。

由 **PAPE NARSH STUDIO™** 制作与维护。

## 平台

| 平台 | 形态 | 状态 |
| --- | --- | --- |
| Android | APK | 可用 |
| Windows | 免安装 exe（x64 / x86） | 可用 |
| Web | 浏览器网页版 | 可用 |

三端共用同一套 `www/` 前端代码，分别通过 Capacitor（Android）和 Electron（Windows）打包。

## 下载

最新版本：**NAR Singer Beta V2.1.0**

- 全部版本：[Releases](https://github.com/PAPE-Luobai/nar-singer/releases)
- 网页版：<https://pape-luobai.github.io/nar-singer/>

Windows 版本暂未做数字签名，SmartScreen 提示时选择「更多信息 → 仍要运行」。

## 版本命名

```
NAR Singer
├─ Beta（内测）    V1 … V4、V6，可带子版本，如 V2.1.0
├─ Alpha（公测）   占 V5 位置，仅一版，无子版本
├─ RC（候选发布）  仅一版，无子版本
└─ Release（正式） 不带版本号
```

- `V{大版本}.{子版本}.{修订}`，如 `V2.1.0` 表示大版本 V2 的第 1 个子版本
- 大版本之间功能有显著变化，子版本为大版本内的功能迭代
- V5 位置由公测版 Alpha 占用，因此 Beta 的大版本号跳过 5

## 功能进度

| 功能 | 状态 |
| --- | --- |
| 开屏动画 | 完成 |
| 用户协议与隐私政策 | 完成 |
| 主界面（欢迎语、最近项目、新建入口） | 完成 |
| 设置 / 关于我们 | 完成 |
| 互动彩蛋 | 完成 |
| 新建项目 | 计划中（V3） |
| 导入素材包 / 工程包 | 计划中（V3） |
| 导入歌词 / 音频 / 视频 | 计划中（V3） |
| 录音与多轨录音 | 计划中（V3） |
| 歌词显示 / 视频显示 | 计划中（V3） |
| 轨道调整 | 计划中（V3） |
| 导出工程包 / 素材包 / 音频 / 视频 | 计划中（V3） |

## 技术栈

- 前端：原生 HTML / CSS / JavaScript，无框架
- Android：Capacitor 9、Android Gradle Plugin 9.4、Gradle 9.8、JDK 21（minSdk 26 / targetSdk 37）
- Windows：Electron 33 + electron-builder（portable 免安装）
- 网页：GitHub Pages（`gh-pages` 分支）

## 目录结构

```
nar-singer/
├─ www/                  前端源码，三端共用
│  ├─ index.html
│  ├─ style.css
│  ├─ script.js
│  └─ assets/            logo 与图标
├─ android/              Capacitor Android 工程
├─ capacitor.config.json
└─ package.json
```

## 本地构建

网页预览：

```bash
python -m http.server 8080 --directory www
```

Android：

```bash
npm install
npx cap copy android
cd android
./gradlew :app:assembleDebug
```

Release 包需要本地 keystore 签名，签名文件与密码不入库。

Windows 桌面包在独立的 Electron 工程中构建，使用 `electron-builder --win portable`。

## 签名说明

Android Release 使用固定的本地 keystore。**该 keystore 不可更换**，否则已安装用户无法覆盖升级，只能卸载重装并丢失数据。keystore 与密码均保存在本地，不提交到仓库。

## 开发路线

```
Beta V1 -> V2 -> V3 -> V4 -> Alpha(V5) -> V6 -> RC -> Release
```

当前处于大版本 V2 收尾，下一阶段为大版本 V3：新建项目、导入素材、录音与导出。

## 鸣谢

- 开发：PAPE
- 特别鸣谢：克雷符、柳芷研

## 许可证

本项目基于 [MIT License](LICENSE) 开源。

Copyright (c) 2026 PAPE NARSH STUDIO

> MIT 仅授权代码本身，不包含 `NAR Singer`、`PAPE NARSH STUDIO™` 等名称与标识的使用权。

## 声明

本仓库为内测阶段的开发仓库，当前发布版本为内测版，请勿对外分发。
