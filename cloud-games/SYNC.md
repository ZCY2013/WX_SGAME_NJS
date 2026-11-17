# WX_SGAME_NJS 本地同步记录

- 来源：<https://github.com/ZCY2013/WX_SGAME_NJS>
- 分支：`work`，本地跟踪 `origin/work`
- 同步基准：`c978f3044416e92683fb6ac51f67d69bd61f9979`
- 同步日期：2026-11-16
- 本地目录：`cloud-games/WX_SGAME_NJS/`。原工作区保留独立 `.git`；完整大厅分支中按普通源码目录保存，保留原始素材、音频、文档和许可证。

## 本地改造

`raiden-3d`（零号空域）与 `terrain-drive`（驭境）原先使用手写 WebGL。现在共享 `shared/three-world.js`：使用 Three.js Scene、PerspectiveCamera、BufferGeometry、MeshBasicMaterial 和 CanvasTexture，负责三维场景与小游戏 HUD 合成；保留原有几何造型、玩法和驾驶物理。

根目录 `index.html` 聚合三款游戏；`play.html` 提供统一返回入口。微信版通过 `js/game-hub.js` 共用一个屏幕画布和 Three.js 渲染器，分别管理三款游戏的输入、帧调度与生命周期，切出时暂停。

根目录执行 `npm run build` 会同时生成浏览器脚本、统一小游戏 `game.js` 和两款独立 `wechat/` 包。全部引擎本地打包，无运行时 CDN 依赖。根目录与独立包保留 Three.js MIT 许可证和来源仓库 GPL 许可证。

2026-11-17 的完整大厅分支包含三款游戏、触控适配、音乐音效、4 MB 构建检查、精简操作、逐层返回和飞行方向修正。根目录运行 `npm ci`、`npm run build` 即可构建，无需额外的嵌套 Git 仓库。

## 后续同步

本分支保持大厅目录结构；整合原 `work` 的更新时，应将对应修改应用到 `cloud-games/WX_SGAME_NJS/` 下。先检查并保存本地差异，不要强制重置或覆盖迁移成果。
