# Yoola 校验禁词与快捷方式打包合规

## 背景

对 `island-bakery` 跑 ks-yoola-devkit `validate-package` 时出现 2 个 ERROR：`ui-manager` 文案「重置游戏」、`index.html` title 含「游戏」；同时缺桌面快捷方式调用与 `creator-checklist.txt`。目标是 ERROR=0 后打可上传 ZIP。

## 调用链路

1. 创作者确认打包可玩工程  
2. `validate-package.mjs` 扫描字符串字面量与三大能力 ← 禁词 ERROR / 快捷方式 WARN  
3. 修文案 + 接入 `KwaiShortcut` + 写清单  
4. 再校验 → `build-zip.mjs`

## 方案设计

1. 「重置游戏」→「重置进度」；title →「孤岛烤鱼店」。  
2. `game.js` / `index.html` 引入 `kwai-shortcut.js`；新增 `shortcut-manager.js`，在 `Game.init` 调 `check`，设置面板增加「添加到桌面」调 `add`。  
3. 新增 `package/creator-checklist.txt`；`aigc-context.json` features 补 `shortcut`。  
4. 资源下划线命名等 WARN 本轮不批量改名（易断引用），仅记遗留。

## 预期效果

校验 `passed: true`，产出可上传 ZIP；真机可测桌面快捷方式引导。
