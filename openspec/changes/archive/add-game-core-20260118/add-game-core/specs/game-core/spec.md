## ADDED Requirements

### Requirement: 蛇的移动系统
游戏 SHALL 提供蛇的移动机制，支持四个方向的移动。

#### Scenario: 基本移动
- **WHEN** 玩家按下方向键
- **THEN** 蛇向对应方向移动一格

#### Scenario: 连续移动
- **WHEN** 游戏运行时
- **THEN** 蛇按照当前方向自动连续移动

### Requirement: 食物系统
游戏 SHALL 在游戏板上随机生成食物，蛇吃到食物后增长。

#### Scenario: 食物生成
- **WHEN** 游戏开始或食物被吃掉
- **THEN** 在空白位置随机生成新食物

#### Scenario: 吃食物
- **WHEN** 蛇头移动到食物位置
- **THEN** 食物消失，蛇身增长一节，分数增加

### Requirement: 碰撞检测
游戏 SHALL 检测蛇与墙壁和自身的碰撞。

#### Scenario: 墙壁碰撞
- **WHEN** 蛇头碰到游戏板边界
- **THEN** 游戏结束

#### Scenario: 自身碰撞
- **WHEN** 蛇头碰到蛇身
- **THEN** 游戏结束

### Requirement: 游戏状态管理
游戏 SHALL 管理不同的游戏状态。

#### Scenario: 游戏开始
- **WHEN** 玩家点击开始游戏
- **THEN** 游戏进入运行状态，蛇开始移动

#### Scenario: 游戏暂停
- **WHEN** 玩家按下暂停键
- **THEN** 游戏进入暂停状态，蛇停止移动

#### Scenario: 游戏结束
- **WHEN** 发生碰撞
- **THEN** 游戏结束，显示最终分数

### Requirement: 计分系统
游戏 SHALL 记录和显示玩家分数。

#### Scenario: 分数计算
- **WHEN** 蛇吃到食物
- **THEN** 分数增加对应的分值

#### Scenario: 分数显示
- **WHEN** 游戏进行中
- **THEN** 实时显示当前分数

### Requirement: 难度系统
游戏 SHALL 提供三种难度等级供玩家选择。

#### Scenario: 难度选择
- **WHEN** 玩家在主菜单选择难度
- **THEN** 游戏应用对应难度的速度配置

#### Scenario: 简单难度
- **WHEN** 选择简单难度
- **THEN** 初始速度 300ms/格，最高速度 150ms/格，速度递增 5%

#### Scenario: 普通难度
- **WHEN** 选择普通难度
- **THEN** 初始速度 200ms/格，最高速度 100ms/格，速度递增 10%

#### Scenario: 困难难度
- **WHEN** 选择困难难度
- **THEN** 初始速度 150ms/格，最高速度 50ms/格，速度递增 15%

### Requirement: 音效系统
游戏 SHALL 提供音效反馈增强游戏体验。

#### Scenario: 吃食物音效
- **WHEN** 蛇吃到食物
- **THEN** 播放短促的"叮"声

#### Scenario: 游戏结束音效
- **WHEN** 游戏结束
- **THEN** 播放低沉的"游戏结束"提示音

#### Scenario: 按键音效
- **WHEN** 玩家按下控制键
- **THEN** 播放轻微的点击声（可选）

### Requirement: 屏幕适配
游戏 SHALL 支持不同屏幕尺寸的适配显示。

#### Scenario: 桌面端显示
- **WHEN** 在桌面端打开游戏
- **THEN** 游戏板居中显示，保持固定尺寸

#### Scenario: 移动端显示
- **WHEN** 在移动端打开游戏
- **THEN** 根据屏幕空间裁剪显示，保持正方形比例

#### Scenario: 响应式调整
- **WHEN** 屏幕方向改变或窗口大小调整
- **THEN** 重新计算显示尺寸，保持游戏逻辑不变

### Requirement: 输入控制
游戏 SHALL 支持键盘和触摸输入控制。

#### Scenario: 键盘控制
- **WHEN** 玩家使用方向键
- **THEN** 蛇向对应方向转向

#### Scenario: 触摸控制
- **WHEN** 玩家在移动端滑动
- **THEN** 蛇向滑动方向转向
