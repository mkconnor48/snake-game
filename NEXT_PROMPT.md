# 下一轮对话提示词

## 项目状态
贪吃蛇游戏项目已完成基础架构搭建和主菜单界面实现。

## 技术栈
- HTML5 + CSS3 + TypeScript (ES2020+)
- Lit Element Web Components
- Vite 构建工具
- 响应式设计，支持桌面和移动端

## 已完成功能
✅ 主菜单界面系统
- 现代化UI设计（渐变背景、毛玻璃效果）
- 四个功能按钮（开始游戏、设置、皮肤定制、退出）
- 响应式布局和悬停动画
- TypeScript + Lit Element 组件架构

## 项目结构
```
贪吃蛇/
├── src/
│   ├── main-fixed.ts          # 主入口
│   ├── pages/               # 页面组件
│   ├── assets/styles/        # 样式文件
│   └── types/              # 类型定义
├── openspec/               # 规格文档
├── package.json            # 项目配置
└── vite.config.ts         # 构建配置
```

## 当前运行状态
- 开发服务器: `npm run dev` → http://localhost:3000
- Git 仓库: 已初始化，首次提交完成
- OpenSpec: add-main-menu 提案已归档

## 下一步开发方向
1. **游戏核心逻辑** - 实现蛇的移动、食物生成、碰撞检测
2. **页面路由系统** - 实现主菜单到游戏页面的导航
3. **设置系统** - 游戏参数配置界面
4. **皮肤系统** - 主题和颜色自定义功能

## 技术约束
- 保持 60 FPS 流畅运行
- 支持现代浏览器（Chrome 88+, Firefox 85+, Safari 14+, Edge 88+）
- 移动端触摸操作支持
- PWA 离线功能

## OpenSpec 状态
- add-main-menu: ✅ 已完成并归档
- add-settings-system: 📋 待开发
- add-customization-system: 📋 待开发

## 开发建议
1. 继续使用 Lit Element 组件化开发
2. 遵循 TypeScript 严格模式
3. 保持响应式设计原则
4. 使用 Git 管理代码版本
5. 按照 OpenSpec 规格进行开发

请基于当前状态继续开发游戏功能。
