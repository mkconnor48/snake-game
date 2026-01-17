# Project Context

## Purpose
使用 HTML5 + TypeScript 开发一个现代化的贪吃蛇游戏，充分利用 Web 技术的跨平台优势和现代前端工具链。

## Tech Stack
- HTML5 + CSS3 + JavaScript (ES2020+)
- TypeScript 作为主要开发语言
- Vite 作为构建工具和开发服务器
- Lit Element 作为 Web Components 框架
- Vitest 作为单元测试框架

## Project Conventions

### Code Style
- TypeScript 代码：使用 Prettier 标准格式化，遵循 TypeScript 命名约定
- CSS 代码：使用 BEM 命名约定，CSS-in-JS 方案
- 中文注释，英文代码标识符
- 使用 ESLint 进行代码质量检查

### Architecture Patterns
- Web Components (Lit Element) 用于 UI 组件化开发
- 状态机模式管理游戏状态（菜单、游戏中、暂停、结束）
- 事件驱动架构处理用户输入和游戏事件
- 单页应用 (SPA) 架构，组件化设计

### Testing Strategy
- TypeScript 单元测试覆盖核心游戏逻辑
- Web Components 集成测试验证用户交互
- E2E 测试确保完整游戏流程
- 性能测试确保 60 FPS 流畅运行

### Git Workflow
- feature 分支开发新功能
- main 分支保持稳定可运行状态
- 提交信息使用中文，格式：[类型] 简短描述
- 代码审查后合并到主分支

## Domain Context
贪吃蛇游戏是一个经典的街机游戏，玩家控制蛇在网格中移动吃食物，蛇会变长，撞墙或撞到自己则游戏结束。支持计分、难度递增、最高分记录等特性。

## Important Constraints
- 游戏必须流畅运行，目标 60 FPS
- 跨浏览器支持（Chrome、Firefox、Safari、Edge）
- 响应式设计，支持不同屏幕分辨率
- 移动端友好，支持触摸操作
- PWA 支持，可离线使用

## External Dependencies
- 现代浏览器（支持 ES2020+）
- Node.js 18+ 开发环境
- Vite 构建工具
- Lit Element 框架
- TypeScript 编译器
