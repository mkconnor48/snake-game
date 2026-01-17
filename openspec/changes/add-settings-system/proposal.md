# Change: 添加设置系统

## Why
为贪吃蛇游戏添加完整的设置系统，允许用户自定义音量、亮度、键位等游戏参数，提供个性化的游戏体验。

## What Changes
- 创建设置页面界面和导航系统
- 实现音量控制功能
- 添加亮度调节功能
- 实现键位设置和自定义功能
- 添加设置数据持久化

## Impact
- **Affected specs**: settings (新增)
- **Affected code**: 
  - scenes/settings/ (设置界面场景)
  - scripts/settings/ (设置逻辑)
  - src/settings_manager.rs (设置管理)
  - src/input_manager.rs (输入管理)
