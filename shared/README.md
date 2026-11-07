# 独立平台适配层

唯一源文件是 `shared/platform.js`，无第三方依赖。浏览器通过脚本加载 `GamePlatform`；微信入口通过 CommonJS `require('./platform.js')` 加载其构建副本。它不向微信环境注入假的 `window`、`document` 或 HTML 元素。

## 创建与游戏启动

浏览器入口（已由各游戏的 `game.js` 自动处理）：

```js
const platform = window.GamePlatform.create('raiden');
```

微信小游戏入口（构建脚本自动生成）：

```js
const platform = require('./platform.js').create('raiden', {
  wx,
  global: GameGlobal,
  raf: requestAnimationFrame
});
require('./core.js')(platform);
```

驾驶游戏使用 `create('terrain', ...)`，并将 `require('./physics.js')` 作为核心工厂第二个参数传入。

## 接口

| 接口 | 用途 |
| --- | --- |
| `canvas(id)` | 浏览器原画布 / 微信主画布与离屏画布；核心始终先创建主 WebGL 画布 |
| `width / height / pixelRatio` | 逻辑屏幕尺寸和像素比 |
| `text / visible / style / attribute / toggle` | 更新界面状态；浏览器直接更新对应元素，微信 Canvas 绘制时读取 |
| `progress / selectGear / pedal` | 进度、选中挡位和踏板显示 |
| `on(type, fn)` | 全局输入、尺寸变化、失焦和生命周期事件 |
| `control(id, type, fn)` | 特定控件的 pointerdown/move/up/cancel 和 click |
| `bounds / capture / hasCapture` | 统一命中区域与每根手指的捕获；手指移动或松开不影响另一根手指 |
| `present(gl, hud, state)` | 微信端绘制 Canvas 菜单、控件、仪表并合成到 WebGL；浏览器无需额外合成 |
| `raf(fn)` | 宿主帧调度 |
| `sound.toggle / beep / engine / suspend / resume` | 浏览器 Web Audio / 微信本地 WAV 音效 |
| `fullscreen / error` | 浏览器全屏或错误界面 / 微信提示与错误弹窗 |
| `expose(name, value)` | 只读诊断遥测：浏览器 window 或微信 GameGlobal |

控件 ID 对应两个游戏已有的 UI 语义。微信界面绘制与触摸区域在适配层内显式定义，不实现 HTML 解析器、CSS 引擎或 DOM 兼容层。浏览器样式仍位于各游戏 `style.css`。

微信端只有第一个 `wx.createCanvas()` 是主屏幕，HUD/地图在后续 Canvas 绘制。适配层把 2D 结果上传为纹理并覆盖到主画面。WebGL 核心每帧恢复自己的 program、buffer 和 attribute 指针，使合成器不会污染下一帧场景绘制。

`wx.onHide` 取消所有手指捕获和持续输入、暂停音频并触发游戏暂停。`wx.onShow` 更新尺寸与音频状态，但仍须点击“继续”恢复游戏。声音默认关闭，需玩家主动开启。小游戏使用横屏，不调用浏览器全屏或浏览器音频接口。

## 构建与检查

```sh
node tools/build-wechat.cjs
node tools/check-minigame.cjs
```

构建脚本复制这一个适配层到两款游戏的独立 `wechat/` 目录。测试模拟 wx 宿主并使用真实 WebGL，不替代微信开发者工具或真机验证。实际 SDK 的 Canvas、触摸、音频表现须在真实微信环境复核。
