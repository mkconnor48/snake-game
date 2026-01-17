## ADDED Requirements

### Requirement: 主菜单系统
游戏 SHALL 提供一个主菜单界面，包含游戏开始、设置和退出功能。

#### Scenario: 用户启动游戏
- **WHEN** 用户启动游戏
- **THEN** 显示主菜单界面，包含游戏标题、开始按钮、设置按钮和退出按钮

#### Scenario: 用户点击开始游戏
- **WHEN** 用户点击开始游戏按钮
- **THEN** 关闭菜单界面并启动游戏场景

#### Scenario: 用户点击设置
- **WHEN** 用户点击设置按钮
- **THEN** 切换到设置页面界面

#### Scenario: 用户点击退出
- **WHEN** 用户点击退出按钮
- **THEN** 显示确认对话框，确认后退出游戏

#### Scenario: 菜单动画效果
- **WHEN** 用户与菜单界面交互
- **THEN** 按钮有悬停效果，界面切换有平滑过渡动画

#### Scenario: 键盘快捷键支持
- **WHEN** 用户在主菜单界面
- **THEN** 支持 Enter 开始游戏，S 打开设置，ESC 退出游戏
