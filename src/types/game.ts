/**
 * 游戏核心类型定义
 */

// 方向枚举
export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT'
}

// 游戏状态枚举
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER'
}

// 难度等级枚举
export enum Difficulty {
  EASY = 'EASY',
  NORMAL = 'NORMAL',
  HARD = 'HARD'
}

// 位置坐标
export interface Position {
  x: number;
  y: number;
}

// 蛇身段
export interface SnakeSegment extends Position {}

// 游戏配置
export interface GameConfig {
  gridSize: number;
  cellSize: number;
  initialSpeed: number;
  maxSpeed: number;
  speedIncrement: number;
  foodValue: number;
  speedIncreaseInterval: number;
}

// 难度配置
export interface DifficultyConfig {
  name: string;
  initialSpeed: number;
  maxSpeed: number;
  speedIncrement: number;
  description: string;
}

// 游戏统计
export interface GameStats {
  score: number;
  highScore: number;
  foodEaten: number;
  gameTime: number;
  currentSpeed: number;
}

// 游戏事件
export interface GameEvent {
  type: 'food_eaten' | 'collision' | 'level_up' | 'pause' | 'resume';
  timestamp: number;
  data?: any;
}

// 输入控制类型
export enum InputMode {
  KEYBOARD = 'KEYBOARD',
  TOUCH_SWIPE = 'TOUCH_SWIPE',
  TOUCH_JOYSTICK = 'TOUCH_JOYSTICK'
}

// 输入事件
export interface InputEvent {
  type: 'direction_change' | 'pause' | 'resume' | 'restart';
  direction?: Direction;
  timestamp: number;
}

// 音效类型
export enum SoundType {
  EAT = 'EAT',
  GAME_OVER = 'GAME_OVER',
  CLICK = 'CLICK',
  PAUSE = 'PAUSE'
}

// 音效配置
export interface SoundConfig {
  type: SoundType;
  frequency: number;
  duration: number;
  waveType: OscillatorType;
}

// 屏幕适配配置
export interface ScreenConfig {
  gridSize: number;
  cellSize: number;
  containerWidth: number;
  containerHeight: number;
  adaptMode: 'contain' | 'cover' | 'fill' | 'crop';
  minCellSize: number;
}

// 渲染配置
export interface RenderConfig {
  showGrid: boolean;
  showFPS: boolean;
  pixelPerfect: boolean;
  antialiasing: boolean;
}

// 游戏设置（持久化）
export interface GameSettings {
  difficulty: Difficulty;
  soundEnabled: boolean;
  inputMode: InputMode;
  highScore: number;
  screenConfig: ScreenConfig;
  renderConfig: RenderConfig;
}

// 游戏状态快照
export interface GameStateSnapshot {
  snake: SnakeSegment[];
  food: Position;
  direction: Direction;
  gameState: GameState;
  stats: GameStats;
  config: GameConfig;
  timestamp: number;
}

// 验证函数
export const isValidPosition = (pos: Position, gridSize: number): boolean => {
  return pos.x >= 0 && pos.x < gridSize && pos.y >= 0 && pos.y < gridSize;
};

export const arePositionsEqual = (pos1: Position, pos2: Position): boolean => {
  return pos1.x === pos2.x && pos1.y === pos2.y;
};

export const getOppositeDirection = (direction: Direction): Direction => {
  switch (direction) {
    case Direction.UP:
      return Direction.DOWN;
    case Direction.DOWN:
      return Direction.UP;
    case Direction.LEFT:
      return Direction.RIGHT;
    case Direction.RIGHT:
      return Direction.LEFT;
    default:
      return direction;
  }
};
