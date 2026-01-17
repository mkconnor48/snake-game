# Change: 添加主菜单界面

## Why
为贪吃蛇游戏创建基础的主菜单界面，提供游戏启动、设置访问和退出功能，建立用户与游戏的第一个交互点。

## What Changes
- 添加主菜单场景和界面布局
- 实现游戏开始、设置、退出按钮
- 添加菜单动画和过渡效果
- 实现菜单状态管理

## Impact
- **Affected specs**: ui (新增)
- **Affected code**: 
  - scenes/main_menu/ (主菜单场景)
  - scripts/ui/main_menu.rs (主菜单逻辑)
  - src/menu_state.rs (菜单状态管理)
