# 贪吃蛇游戏

使用 Godot Engine 4 + Rust 开发的高性能贪吃蛇游戏。

## 技术栈

- **游戏引擎**: Godot Engine 4.1+
- **核心逻辑**: Rust + godot-rust (gdext)
- **脚本**: GDScript (简单逻辑)
- **序列化**: serde + serde_yaml
- **构建工具**: Cargo + Godot 编辑器

## 项目结构

```
贪吃蛇/
├── src/                    # Rust 源代码
│   ├── lib.rs             # 库入口
│   ├── menu_state.rs      # 菜单状态管理
│   └── ui/                # UI 相关模块
│       └── main_menu.rs   # 主菜单逻辑
├── scenes/                # Godot 场景文件
│   └── main_menu/         # 主菜单场景
├── scripts/               # GDScript 脚本
│   └── ui/               # UI 脚本
├── assets/               # 游戏资源
│   ├── textures/        # 纹理图片
│   └── fonts/           # 字体文件
├── tests/               # 测试文件
├── openspec/            # OpenSpec 规格文档
├── Cargo.toml           # Rust 项目配置
└── project.godot        # Godot 项目配置
```

## 开发环境设置

### 前置要求

1. **Godot Engine 4.1+** - 从 [Godot 官网](https://godotengine.org/) 下载
2. **Rust 工具链** - 安装 [Rust](https://rustup.rs/)
3. **godot-rust** - GDext 绑定库

### 构建步骤

1. 克隆项目到本地
2. 在 Godot 编辑器中打开项目
3. 编译 Rust 库：
   ```bash
   cargo build
   ```
4. 在 Godot 编辑器中运行项目

## 开发状态

### 当前版本: v0.1.0

#### ✅ 已完成
- [x] 项目基础结构搭建
- [x] Rust + Godot 集成配置
- [x] 菜单状态机实现
- [x] 主菜单界面设计
- [x] 基础按钮交互逻辑

#### 🚧 进行中
- [ ] 主菜单动画效果
- [ ] 场景切换逻辑
- [ ] 设置系统实现
- [ ] 皮肤系统实现

#### 📋 待开发
- [ ] 游戏核心逻辑
- [ ] 计分系统
- [ ] 音效系统
- [ ] 跨平台打包

## OpenSpec 变更提案

当前项目使用 OpenSpec 管理变更：

1. **add-main-menu** - 主菜单界面系统
2. **add-customization-system** - 皮肤定制系统  
3. **add-settings-system** - 游戏设置系统

详细规格文档请查看 `openspec/` 目录。

## 贡献指南

1. 遵循项目的代码风格约定
2. 使用 feature 分支开发新功能
3. 提交前运行测试确保代码质量
4. 提交信息使用中文，格式：`[类型] 简短描述`

## 许可证

MIT License
