# 钓鱼抛竿音效替换为 throw.mp3

## 背景

用户要求：点击「按住抛竿」完成抛出时的抛竿音效，换成  
`package/res/Audio/fish/throw.mp3`（已在包内，约 15KB）。  
根因：松开抛竿时播 `fish.cast`，当前与咬钩/收杆共用 `fish/cast_reel.mp3`。

## 调用链路

1. 按住「按住抛竿」→ `charging` 蓄力（此阶段无抛竿音）  
2. 松开 → `releaseCast` → `SoundManager.play("fish.cast")` ← 目标  
3. 进入 `cast_anim` 再进 `waiting`  

同表另有：`fish.bite` / `fish.catch` 仍指向 `cast_reel.mp3`（本次不改）。

## 方案设计

旧：`fish.cast` = `fish.bite` = `fish.catch` = `cast_reel.mp3`  

新：
1. [改] CATALOG 仅 `fish.cast` → `res/Audio/fish/throw.mp3`  
2. [改] `Audio/README.md`；`sound-manager.js?v=` +1  
3. [改] `releaseCast` 旁日志 R0057  

不动：咬钩、收杆成功瞬间、拉线循环、鱼跑了/钓到鱼了音效。

## 预期效果

松开抛竿时听到 `throw.mp3`；咬钩/收杆仍用原 `cast_reel`。

## 改动范围

| 文件 | 改动 |
|------|------|
| `package/gameplay/core/sound-manager.js` | fish.cast 路径 |
| `package/gameplay/play/collection.js` | 排查日志 |
| `package/res/Audio/README.md` | 登记 |
| `package/index.html` | sound-manager 缓存 |

轮次建议：**R0057**。
