# island-bakery 背包

## R0052 生鱼行居中并去掉优质标签（2026-11-27）

- 现象：背包弹窗生鱼左对齐，且带「优质 N」。
- 根因：`drawInventory` 拼了优质统计并用左对齐绘制。
- 方案：文案改为「鱼名 数量」；用 `drawOrderRow` 相对弹窗中心整行居中。
- 改动：`package/gameplay/render/renderer.js` 的 `drawInventory`。
- 设计文档：`docs/codeMonkey/specs/2026-11-27--17-背包弹窗生鱼居中并去掉优质-design.md`
- 自测：代码审查确认优质统计已删、对齐改为居中；浏览器打开背包点验未在本轮实测。
- 状态：待用户验收
