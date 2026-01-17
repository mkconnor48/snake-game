# Change: 添加皮肤系统

## Why
为贪吃蛇游戏添加完整的自定义外观系统，允许玩家个性化蛇身、背景、食物等视觉元素，提升游戏体验和用户参与度。

## What Changes
- 创建皮肤管理界面（皮肤页面、玩家皮肤页面）
- 实现背景和食物外观自定义页面
- 添加图片上传功能和圆形裁剪处理
- 实现自定义资源管理和预览系统

## Impact
- **Affected specs**: customization (新增)
- **Affected code**: 
  - scenes/customization/ (自定义界面场景)
  - scripts/customization/ (自定义逻辑)
  - src/skin_manager.rs (皮肤管理)
  - src/image_processor.rs (图片处理)
