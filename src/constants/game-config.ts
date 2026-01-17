/**
 * 游戏配置常量
 */

import { Difficulty, DifficultyConfig, GameConfig, SoundConfig, SoundType } from '../types/game';

// 默认游戏配置
export const DEFAULT_GAME_CONFIG: GameConfig = {
  gridSize: 20,
  cellSize: 20,
  initialSpeed: 200,
  maxSpeed: 50,
  speedIncrement: 0.1,
  foodValue: 10,
  speedIncreaseInterval: 5
};

// 难度配置
export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  [Difficulty.EASY]: {
    name: '简单',
    initialSpeed: 300,
    maxSpeed: 150,
    speedIncrement: 0.05,
    description: '适合新手，速度较慢'
  },
  [Difficulty.NORMAL]: {
    name: '普通',
    initialSpeed: 200,
    maxSpeed: 100,
    speedIncrement: 0.1,
    description: '标准游戏体验'
  },
  [Difficulty.HARD]: {
    name: '困难',
    initialSpeed: 150,
    maxSpeed: 50,
    speedIncrement: 0.15,
    description: '挑战模式，速度很快'
  }
};

// 音效配置
export const SOUND_CONFIGS: Record<SoundType, SoundConfig> = {
  [SoundType.EAT]: {
    type: SoundType.EAT,
    frequency: 800,
    duration: 0.1,
    waveType: 'sine'
  },
  [SoundType.GAME_OVER]: {
    type: SoundType.GAME_OVER,
    frequency: 200,
    duration: 0.5,
    waveType: 'sawtooth'
  },
  [SoundType.CLICK]: {
    type: SoundType.CLICK,
    frequency: 600,
    duration: 0.05,
    waveType: 'square'
  },
  [SoundType.PAUSE]: {
    type: SoundType.PAUSE,
    frequency: 400,
    duration: 0.1,
    waveType: 'triangle'
  }
};

// 屏幕适配配置
export const SCREEN_CONFIGS = {
  MOBILE_PORTRAIT: {
    gridSize: 15,
    cellSize: 12,
    containerWidth: 300,
    containerHeight: 300,
    adaptMode: 'contain' as const,
    minCellSize: 10
  },
  MOBILE_LANDSCAPE: {
    gridSize: 20,
    cellSize: 15,
    containerWidth: 400,
    containerHeight: 400,
    adaptMode: 'contain' as const,
    minCellSize: 12
  },
  TABLET: {
    gridSize: 20,
    cellSize: 20,
    containerWidth: 500,
    containerHeight: 500,
    adaptMode: 'contain' as const,
    minCellSize: 15
  },
  DESKTOP: {
    gridSize: 25,
    cellSize: 20,
    containerWidth: 600,
    containerHeight: 600,
    adaptMode: 'contain' as const,
    minCellSize: 20
  }
};

// 渲染配置
export const RENDER_CONFIG = {
  showGrid: true,
  showFPS: true,
  pixelPerfect: true,
  antialiasing: false
};

// 性能配置
export const PERFORMANCE_CONFIG = {
  targetFPS: 60,
  maxFrameTime: 16.67, // 1000ms / 60fps
  memoryCheckInterval: 5000,
  maxMemoryUsage: 50 * 1024 * 1024, // 50MB
  gcThreshold: 0.8
};

// 存储键名
export const STORAGE_KEYS = {
  GAME_SETTINGS: 'snake_game_settings',
  HIGH_SCORE: 'snake_high_score',
  DIFFICULTY: 'snake_difficulty',
  SOUND_ENABLED: 'snake_sound_enabled',
  INPUT_MODE: 'snake_input_mode'
};

// 触摸控制配置
export const TOUCH_CONFIG = {
  swipeThreshold: 30,
  swipeTimeout: 500,
  joystickRadius: 60,
  joystickMaxDistance: 50,
  minTouchTarget: 44,
  debounceTime: 100
};

// 键盘控制配置
export const KEYBOARD_CONFIG = {
  repeatDelay: 150,
  repeatInterval: 50,
  preventDefault: ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Escape']
};

// 动画配置
export const ANIMATION_CONFIG = {
  snakeMoveDuration: 50,
  foodAppearDuration: 200,
  gameOverDuration: 500,
  fadeOutDuration: 300,
  scaleDuration: 150
};

// 颜色配置
export const COLOR_CONFIG = {
  background: '#fafafa',
  grid: '#e0e0e0',
  snake: {
    head: '#4CAF50',
    body: '#8BC34A',
    tail: '#CDDC39'
  },
  food: '#F44336',
  text: '#333333',
  overlay: 'rgba(0, 0, 0, 0.7)',
  button: '#2196F3',
  buttonHover: '#1976D2'
};

// 调试配置
export const DEBUG_CONFIG = {
  enabled: false,
  showCollisionBoxes: false,
  showGridCoordinates: false,
  logGameEvents: false,
  logPerformance: false
};
