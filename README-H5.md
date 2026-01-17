# 贪吃蛇游戏

使用 HTML5 + TypeScript + Lit Element 开发的现代化贪吃蛇游戏。

## 技术栈

- **前端框架**: HTML5 + CSS3 + TypeScript (ES2020+)
- **组件库**: Lit Element (Web Components)
- **构建工具**: Vite
- **测试框架**: Vitest
- **代码质量**: ESLint + Prettier

## 项目结构

```
贪吃蛇/
├── src/                    # TypeScript 源代码
│   ├── main.ts            # 应用入口
│   ├── types/             # 类型定义
│   ├── pages/             # 页面组件
│   ├── components/        # 通用组件
│   ├── utils/             # 工具函数
│   └── assets/            # 静态资源
│       ├── styles/        # 样式文件
│       └── images/        # 图片资源
├── public/                # 公共资源
├── tests/                 # 测试文件
├── openspec/              # OpenSpec 规格文档
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── index.html             # HTML 入口
```

## 开发环境设置

### 前置要求

1. **Node.js 18+** - 从 [Node.js 官网](https://nodejs.org/) 下载
2. **现代浏览器** - 支持 ES2020+ 的 Chrome、Firefox、Safari、Edge

### 安装和运行

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 构建生产版本：
   ```bash
   npm run build
   ```

4. 运行测试：
   ```bash
   npm test
   ```

5. 代码格式化：
   ```bash
   npm run format
   ```

## 开发状态

### 当前版本: v0.1.0

#### ✅ 已完成
- [x] 项目基础结构搭建
- [x] TypeScript + Vite 环境配置
- [x] Lit Element 组件架构
- [x] 主菜单界面设计
- [x] 响应式布局和样式

#### 🚧 进行中
- [ ] 主菜单交互逻辑
- [ ] 游戏核心逻辑实现
- [ ] 设置系统开发
- [ ] 皮肤系统开发

#### 📋 待开发
- [ ] 游戏画布和渲染
- [ ] 计分和最高分系统
- [ ] 音效和背景音乐
- [ ] PWA 功能
- [ ] 移动端适配

## OpenSpec 变更提案

当前项目使用 OpenSpec 管理变更：

1. **add-main-menu** - 主菜单界面系统
2. **add-customization-system** - 皮肤定制系统  
3. **add-settings-system** - 游戏设置系统

详细规格文档请查看 `openspec/` 目录。

## 特性

### 🎮 游戏特性
- 经典贪吃蛇玩法
- 流畅的 60 FPS 动画
- 响应式设计，支持多设备
- 触摸屏支持
- 本地最高分记录

### 🎨 界面特性
- 现代化 UI 设计
- 渐变色彩和动画效果
- 暗色主题支持
- 多种皮肤选择

### ⚡ 技术特性
- Web Components 组件化
- TypeScript 类型安全
- 热重载开发体验
- 快速构建和部署

## 浏览器支持

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## 贡献指南

1. Fork 项目仓库
2. 创建 feature 分支
3. 遵循代码风格约定
4. 添加测试用例
5. 提交 Pull Request

### 代码风格
- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 使用 Prettier 格式化
- 中文注释，英文标识符

## 许可证

MIT License
