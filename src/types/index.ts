export enum MenuState {
  MAIN = 'main',
  SETTINGS = 'settings',
  CUSTOMIZATION = 'customization',
  GAME = 'game',
  QUIT = 'quit'
}

export interface GameState {
  score: number;
  highScore: number;
  level: number;
  isPaused: boolean;
  isGameOver: boolean;
}

export interface SnakePosition {
  x: number;
  y: number;
}

export interface GameSettings {
  gridSize: number;
  gameSpeed: number;
  soundEnabled: boolean;
  theme: 'light' | 'dark';
  snakeColor: string;
  foodColor: string;
}

export interface CustomizationTheme {
  id: string;
  name: string;
  snakeColor: string;
  foodColor: string;
  backgroundColor: string;
  gridColor: string;
  preview?: string;
}
