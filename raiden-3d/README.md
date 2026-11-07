# RAIDEN / 雷电 · 零号空域

独立的第一视角 3D 网页空战游戏。原生 WebGL 场景与 Canvas 驾驶舱仪表，无运行依赖、浏览器无需构建、无 CDN 请求。已提供浏览器与微信小游戏两个入口，玩法共用，平台差异位于 [shared/platform.js](../shared/platform.js)。[构建、导入及验证边界见根目录说明](../README.md)。

## 启动

从仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`，然后在浏览器访问本机服务中的 `raiden-3d/`。请保留 `shared/` 相对路径，不要只部署本游戏目录。也可直接打开 `index.html`。

## 操作

| 输入 | 操作 |
| --- | --- |
| WASD / 方向键 | 左右与高度机动，躲避敌弹 |
| 鼠标移动 | 瞄准 |
| 按住鼠标左键 / 空格 | 双联脉冲炮，无限弹药 |
| E | 导弹，自动选择最接近准星的目标 |
| P / Esc | 暂停 / 继续 |
| M | 开关合成音效，默认静音 |
| F | 全屏 |
| R | 任务结束后重新开始 |

触屏可拖动瞄准，按住“开火”或点击“导弹”。雷达红点表示敌机，黄点为重型敌机。导弹提示与目标标记对应实际三维坐标。每 28 秒进入下一波，补充 3 枚导弹与 15 点护盾。每三波出现重型敌机。击落普通敌机得 250 分、重型敌机得 1500 分；漏过敌机及被敌弹击中会损失护盾。

画面是实时低多边形三维风格；`design/cockpit-concept.png` 是原始概念图，不作为游戏背景。

## 可选浏览器验证

先启动静态服务器。已有 Playwright 与 Chromium 时运行 `node smoke.cjs`。也可在仓库外安装验证工具：

```sh
npm install --prefix /tmp/raiden-check playwright
NODE_PATH=/tmp/raiden-check/node_modules node smoke.cjs http://127.0.0.1:8080/raiden-3d/
```

默认使用 `/usr/bin/chromium`，可通过 `CHROMIUM_PATH` 指定路径。验证运行真实 WebGL 和游戏逻辑，用受控动画时钟检查机动、暂停、导弹、机炮命中、计分、波次补给、移动尺寸、受伤、结束与重新开始。游戏本身不需要 Playwright。

## 微信小游戏版本

在仓库根目录执行 `node tools/build-wechat.cjs`，然后将本目录的 `wechat/` 子目录作为小游戏项目导入微信开发者工具，并设置自己的小游戏 AppID。默认横屏，使用 Canvas 界面与原生触摸、本地音频，不需要 web-view、HTML 或服务器。

浏览器回归和模拟 wx 宿主的运行接口检查已通过；微信开发者工具编译与真机测试尚未执行。详细操作及适配接口见根目录和 `shared/README.md`。
