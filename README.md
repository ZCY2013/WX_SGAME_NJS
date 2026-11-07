# 浏览器 / 微信小游戏双端 3D 游戏

两款游戏共用玩法、物理和 WebGL 场景，通过独立适配层分别运行浏览器界面与微信小游戏 Canvas 界面。原微信示例项目已删除，保留原有 `LICENSE`。

| 游戏 | 浏览器入口 | 微信小游戏导入目录 |
| --- | --- | --- |
| RAIDEN / 雷电 · 零号空域 | [raiden-3d/index.html](raiden-3d/index.html) | [raiden-3d/wechat/](raiden-3d/wechat/) |
| TERRAIN / 驭境 · 山地驾驶试炼 | [terrain-drive/index.html](terrain-drive/index.html) | [terrain-drive/wechat/](terrain-drive/wechat/) |

两个游戏不依赖 CDN、外部 H5 链接或后端。微信产物不包含 HTML/CSS，也不通过 web-view 加载网页。

## 独立适配层

[shared/platform.js](shared/platform.js) 统一提供画布、界面状态与事件、输入、捕获多点触控、屏幕尺寸、音频、生命周期和帧调度。详细接口见 [shared/README.md](shared/README.md)。

- 浏览器：使用真实 DOM/CSS、Pointer Events 与 Web Audio，保留原有页面和键盘操作。
- 微信小游戏：使用 `wx.createCanvas`、Canvas 2D 绘制界面，合成到主 WebGL 画布；通过 `wx.onTouch*`、`wx.onHide/onShow` 和本地 `InnerAudioContext` 工作，不模拟 DOM。
- `raiden-3d/game.js`、`terrain-drive/game.js` 共用同一套游戏逻辑。各文件开头根据浏览器脚本或 CommonJS 入口启动，其余逻辑通过适配接口访问平台。

## 浏览器运行

从仓库根目录启动服务，让页面能加载共用的 `shared/platform.js`：

```sh
python -m http.server 8080 --bind 127.0.0.1
```

浏览器打开本机服务中的 `raiden-3d/` 或 `terrain-drive/`。也可直接打开对应 `index.html`，但请保持根目录及 `shared/` 的相对路径。不要仅复制一个游戏目录来部署浏览器版本。

## 微信小游戏构建与导入

```sh
node tools/build-wechat.cjs
```

分别生成两个可独立复制的 `wechat/` 目录，包含：

- `game.js`：真实 CommonJS 小游戏入口。
- `game.json`：横屏配置。
- `project.config.json`：开发者工具项目配置。
- `platform.js`：独立适配层的构建副本。
- `core.js`：对应游戏核心；驾驶游戏还包含 `physics.js`。
- `audio/*.wav`：构建时确定性生成的本地 PCM 音效。

在微信开发者工具中选择“小游戏”，分别导入对应 `wechat/` 目录，并配置你自己的**小游戏 AppID**。初始 `touristappid` 是开发占位，不代表账号具备发布权限。重新构建会保留已有 `project.config.json`，避免覆盖你配置的 AppID。

请修改游戏源文件与 `shared/`，然后重新构建，不要直接修改生成的 `core.js` 或 `platform.js`。构建输出不会包含设计图、浏览器 HTML/CSS、文档、测试或外部运行依赖。

微信版空战：左侧摇杆机动，拖动舱外画面瞄准，右侧按住开火或点击导弹。微信版驾驶：点击 R/N/1–5 换挡，左侧拖动方向盘，右侧按住踏板，上方暂停、声音，底部手刹和返回路标。支持同时多指操作。

## 验证及交付边界

```sh
node terrain-drive/check.cjs
node tools/build-wechat.cjs
# 以下需要 Playwright 和本机 Chromium：
node tools/check-minigame.cjs
node raiden-3d/smoke.cjs http://127.0.0.1:8080/raiden-3d/
node terrain-drive/smoke.cjs http://127.0.0.1:8080/terrain-drive/
```

`check-minigame.cjs` 加载生成包的真实 CommonJS 入口，使游戏模块的 `window/document` 为 undefined，并提供 wx 形状的宿主 API 和真实 WebGL/2D 画布。它检查 Canvas 界面与场景合成、触摸命中、多点操作、换挡、射击、暂停/重开、后台取消输入、屏幕变化和本地音频资源调用。它是自动运行接口检查，**不是微信 SDK、微信开发者工具或手机真机**。

当前已通过浏览器游戏回归、物理检查及上述小游戏运行接口检查。微信开发者工具编译、实际微信音频/图形表现、真机性能与平台审核尚未验证；当前环境没有安装微信开发者工具。不能将模拟宿主检查描述为微信真机验证通过。

当前两个生成目录分别约 94 KB、97 KB（以每次构建输出为准），不含设计稿。源文件大小不等于平台最终构建包体检查结果。个人主体权限、包体限制、备案、适龄、隐私和审核要求仍需按当前官方后台和文档确认。本次官方文档访问被环境代理以 403 拒绝，未在线核验这些政策。

参考：[小游戏开发指南](https://developers.weixin.qq.com/minigame/dev/guide/)、[小程序 web-view](https://developers.weixin.qq.com/miniprogram/dev/component/web-view.html)。截图中的“小游戏 web-view 直接加载包内 HTML”没有作为本项目的适配方案。
