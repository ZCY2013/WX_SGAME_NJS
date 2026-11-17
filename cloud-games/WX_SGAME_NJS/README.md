# 浏览器 / 微信小游戏双端 3D 游戏

两款游戏共用玩法、物理和 Three.js 场景，通过独立适配层分别运行浏览器界面与微信小游戏 Canvas 界面。此本地版本基于 `work` 分支 `c978f304`，已将手写 WebGL 渲染迁移到 Three.js 0.162.0，保留原有 `LICENSE` 和新增 `THREE-LICENSE.txt`。

| 游戏 | 浏览器入口 | 微信小游戏导入目录 |
| --- | --- | --- |
| RAIDEN / 雷电 · 零号空域 | [raiden-3d/index.html](raiden-3d/index.html) | [raiden-3d/wechat/](raiden-3d/wechat/) |
| TERRAIN / 驭境 · 山地驾驶试炼 | [terrain-drive/index.html](terrain-drive/index.html) | [terrain-drive/wechat/](terrain-drive/wechat/) |

两个游戏不依赖 CDN、外部 H5 链接或后端。微信产物不包含 HTML/CSS，也不通过 web-view 加载网页。

## 独立适配层

[shared/platform.js](shared/platform.js) 统一提供画布、界面状态与事件、输入、捕获多点触控、屏幕尺寸、音频、生命周期和帧调度。详细接口见 [shared/README.md](shared/README.md)。

- 浏览器：默认入口使用 `shared/browser-touch.js` 接入与微信相同的 Canvas 触控界面，鼠标也可以点按、拖动。旧键盘界面保留在各游戏的 `desktop.html`，用于兼容性回归。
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
npm install
node tools/build-wechat.cjs
```

分别生成两个可独立复制的 `wechat/` 目录，包含：

- `game.js`：真实 CommonJS 小游戏入口。
- `game.json`：横屏配置。
- `project.config.json`：开发者工具项目配置。
- `platform.js`：独立适配层的构建副本。
- `touch-ui.js`：支持安全区域、微信胶囊避让和双拇指操作的统一界面。
- `audio.js`：背景音乐、事件音效、静音偏好与生命周期控制。
- `renderer.js`：包含 Three.js 的场景渲染与 CanvasTexture 界面合成器。
- `core.js`：对应游戏核心；驾驶游戏还包含 `physics.js`。
- `audio/*.wav`：构建时确定性生成的本地 PCM 音效。

在微信开发者工具中选择“小游戏”，分别导入对应 `wechat/` 目录，并配置你自己的**小游戏 AppID**。初始 `touristappid` 是开发占位，不代表账号具备发布权限。重新构建会保留已有 `project.config.json`，避免覆盖你配置的 AppID。

请修改游戏源文件与 `shared/`，然后重新构建，不要直接修改生成的 `core.js` 或 `platform.js`。构建输出不会包含设计图、浏览器 HTML/CSS、文档、测试或外部运行依赖。

空战：只保留菜单、左侧模拟摇杆和右侧导弹，机炮自动辅助瞄准与射击。海面和岛屿沿同一速度向镜头接近，使前进方向与弹道一致。

驾驶：左侧滑动转向，松手回中；右侧按住油门或刹车，刹车优先。默认自动换挡，爬坡与泥地优先保持低挡牵引力。前进／倒车合为一个按键，行驶中直接反向仍有保护。自动挡刹停后自动驻车，踩油门解除，入库无需额外操作手刹。设置中可改用手动挡，显示加减挡与手刹。返回路标放在暂停菜单。各控件独立绑定手指，横竖屏切换、取消触摸与进入后台均会释放输入。

退出按“游戏中 → 暂停菜单 → 游戏首页 → 大厅”逐层返回；首页保留当前进度，继续游戏即可恢复。声音与驾驶模式放在设置中，大厅入口只在游戏首页显示。

## 音乐与音效

两款游戏有各自的原创循环音乐：空战为 124 BPM 电子节奏，驾驶为 100 BPM 轻快旋律。所有音频由 `tools/audio-assets.cjs` 确定性合成，构建为本地 16 位单声道 WAV，无外部采样或运行时下载。背景音乐采用 16 kHz 以缩减包体，音效保留 22.05 kHz。空战音乐约 15.48 秒，驾驶约 19.20 秒，循环边界平滑。

空战包含机炮、导弹、命中、爆炸、受击和波次补给音效；驾驶包含随转速变化的引擎、换挡、刹车、手刹、碰撞、路标和结算音效。点击开始后播放，设置中的声音开关控制全部声音，并按游戏保存偏好。暂停与后台停声，回到游戏需点击继续；重玩从曲首开始。主大厅按 `audio/cloud/raiden/` 与 `audio/cloud/terrain/` 分开放置资源。

## 验证及交付边界

```sh
node terrain-drive/check.cjs
node tools/build-wechat.cjs
# 以下需要 Playwright 和本机 Chromium：
node tools/check-minigame.cjs
node raiden-3d/smoke.cjs http://127.0.0.1:8080/raiden-3d/desktop.html
node terrain-drive/smoke.cjs http://127.0.0.1:8080/terrain-drive/desktop.html
```

`check-minigame.cjs` 加载生成包的真实 CommonJS 入口，使游戏模块的 `window/document` 为 undefined，并提供 wx 形状的宿主 API 和真实 WebGL/2D 画布。它检查 Canvas 界面与场景合成、触摸命中、多点操作、换挡、射击、暂停/重开、后台取消输入、屏幕变化和本地音频资源调用。它是自动运行接口检查，**不是微信 SDK、微信开发者工具或手机真机**。

浏览器游戏回归、物理检查及小游戏运行接口检查可通过以上命令复核。小游戏接口检查使用 Chromium 中的真实 WebGL，不能将它描述为微信真机验证通过。实际微信音频、图形、触控和真机性能仍需单独验证。Windows 默认使用已安装的 Microsoft Edge，其他环境可通过 `GAME_BROWSER` 指定浏览器路径；截图输出到 `.preview/`。

两款独立生成包分别约 1.4 MB、1.6 MB（以每次构建输出为准），包含 Three.js 和本地音乐音效，不含设计稿。源文件大小不等于平台最终构建包体检查结果。

参考：[小游戏开发指南](https://developers.weixin.qq.com/minigame/dev/guide/)、[小程序 web-view](https://developers.weixin.qq.com/miniprogram/dev/component/web-view.html)。截图中的“小游戏 web-view 直接加载包内 HTML”没有作为本项目的适配方案。
