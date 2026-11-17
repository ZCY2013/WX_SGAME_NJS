# 独立平台适配层

`shared/platform.js` 提供输入与界面适配，`shared/touch-ui.js` 绘制触屏界面，`shared/three-world.js` 提供 Three.js 渲染。浏览器通过 `browser-touch.js` 提供 wx 形状的宿主，然后加载 `three-runtime.js`、`touch-ui.js` 与 `platform.js`；微信入口通过 CommonJS 加载对应构建副本。微信环境不注入假的 `window`、`document` 或 HTML 元素。

## 创建与游戏启动

浏览器入口（已由各游戏的 `game.js` 自动处理）：

```js
const platform = window.GamePlatform.create('raiden', {wx: window.wx, global: window, raf: requestAnimationFrame});
```

微信小游戏入口（构建脚本自动生成）：

```js
const platform = require('./platform.js').create('raiden', {
  wx,
  global: GameGlobal,
  raf: requestAnimationFrame
});
require('./core.js')(platform, require('./renderer.js'));
```

驾驶游戏使用 `create('terrain', ...)`，工厂参数依次为 `platform`、`require('./physics.js')`、`require('./renderer.js')`。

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
| `cancelTouches()` | 取消现有触摸并清理捕获，防止后台或尺寸变化后持续按住 |
| `insets / menuBottom` | 原生安全区域与微信胶囊底边，供触控布局避让 |
| `present(gl, hud, state)` | 绘制 Canvas 菜单、控件与仪表；微信与触屏浏览器预览共用 |
| `raf(fn)` | 宿主帧调度 |
| `sound.start / pause / continue / finish` | 音乐与音效的游戏生命周期；重开重新播放，继续保留音乐位置 |
| `sound.toggle / effect / engine / brake / suspend / resume` | 音量总开关、事件音效、引擎与刹车循环、后台停声 |
| `fullscreen / error` | 浏览器全屏或错误界面 / 微信提示与错误弹窗 |
| `expose(name, value)` | 只读诊断遥测：浏览器 window 或微信 GameGlobal |

控件 ID 对应游戏 UI 语义，界面绘制与命中区域在 `touch-ui.js` 中共同定义。主控件至少 48 像素，支持横屏、窄屏和竖屏布局。旧键盘界面 `desktop.html` 的样式仍位于各游戏 `style.css`。

微信端只有第一个 `wx.createCanvas()` 是主屏幕，HUD/地图在后续 Canvas 绘制。`platform.world.present()` 使用 Three.js CanvasTexture 和正交摄像机覆盖界面，由同一个 Three.js WebGLRenderer 管理场景与界面的 GPU 状态。动态几何缓冲按容量复用，尺寸变化时更新相机与纹理。

`wx.onHide` 取消所有手指捕获和持续输入、暂停音频并触发游戏暂停。`wx.onShow` 更新尺寸与音频状态，但仍须点击“继续”恢复游戏。声音默认开启，首次点击“开始”才播放；每款游戏分别保存静音偏好。`audio.js` 统一管理原生 InnerAudioContext 与浏览器本地音频，最多四个一次性音效实例和三个循环轨道。暂停、静音、后台与离开游戏会停止全部相关声音。小游戏使用横屏，不调用浏览器全屏或浏览器音频接口。

触屏游戏中仅保留必要控件，声音与驾驶模式放在 `settings` 面板。`back-menu` 从暂停页返回游戏首页并保留进度，`resume` 恢复同一局；只有首页出现 `home` 大厅入口。浏览器暴露的 `back()` 同样逐层处理返回，返回 `true` 时才允许父页面离开游戏。

## 构建与检查

```sh
node tools/build-wechat.cjs
node tools/check-minigame.cjs
```

构建脚本复制这一个适配层到两款游戏的独立 `wechat/` 目录。测试模拟 wx 宿主并使用真实 WebGL，不替代微信开发者工具或真机验证。实际 SDK 的 Canvas、触摸、音频表现须在真实微信环境复核。
