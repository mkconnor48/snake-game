# Change: 添加设置系统

## Why
为贪吃蛇游戏添加完整的设置系统，允许用户自定义游戏参数，包括音效控制、难度设置、控制配置和显示选项，提供个性化的游戏体验。

## What Changes
- 创建设置页面界面组件（使用 Lit Element）
- 实现音效控制开关系统
- 添加难度设置（简单/普通/困难模式）
- 实现控制设置（键位映射、触摸灵敏度）
- 添加显示设置（网格显示、动画速度）
- 实现设置数据持久化（localStorage）
- 集成设置系统到现有游戏逻辑

## Impact
- **Affected specs**: settings (新增)
- **Affected code**: 
  - src/pages/settings-page.ts (设置页面组件)
  - src/components/settings/ (设置相关组件)
  - src/utils/settings-manager.ts (设置管理器)
  - src/engine/game-engine.ts (游戏引擎集成)
  - game-test.html (添加设置入口)
