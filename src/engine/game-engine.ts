/**
 * 游戏引擎 - 核心游戏逻辑
 */

import { 
  GameState, 
  Difficulty, 
  GameConfig, 
  GameStats, 
  GameEvent, 
  InputEvent
} from '../types/game';
import { Snake } from '../entities/snake';
import { Food } from '../entities/food';
import { CollisionDetector } from '../entities/collision-detector';
import { DEFAULT_GAME_CONFIG, DIFFICULTY_CONFIGS } from '../constants/game-config';

export class GameEngine {
  private snake: Snake;
  private food: Food;
  private collisionDetector: CollisionDetector;
  private gameState: GameState;
  private difficulty: Difficulty;
  private config: GameConfig;
  private stats: GameStats;
  private lastMoveTime: number;
  private moveInterval: number;
  private eventListeners: Map<string, Function[]> = new Map();

  constructor(gridSize: number = 20) {
    this.config = { ...DEFAULT_GAME_CONFIG, gridSize };
    this.difficulty = Difficulty.NORMAL;
    this.stats = {
      score: 0,
      highScore: 0,
      foodEaten: 0,
      gameTime: 0,
      currentSpeed: this.config.initialSpeed
    };
    
    this.snake = new Snake(
      { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) },
      3,
      gridSize
    );
    this.food = new Food(gridSize);
    this.collisionDetector = new CollisionDetector(gridSize);
    
    this.gameState = GameState.MENU;
    this.lastMoveTime = 0;
    this.moveInterval = this.config.initialSpeed;
    
    this.generateFood();
  }

  /**
   * 开始游戏
   */
  startGame(): void {
    this.gameState = GameState.PLAYING;
    this.lastMoveTime = Date.now();
    this.stats.gameTime = 0;
    this.stats.score = 0;
    this.stats.foodEaten = 0;
    this.stats.currentSpeed = this.config.initialSpeed;
    
    this.emitEvent({ type: 'pause', timestamp: Date.now() });
  }

  /**
   * 暂停游戏
   */
  pauseGame(): void {
    if (this.gameState === GameState.PLAYING) {
      this.gameState = GameState.PAUSED;
      this.emitEvent({ type: 'pause', timestamp: Date.now() });
    }
  }

  /**
   * 恢复游戏
   */
  resumeGame(): void {
    if (this.gameState === GameState.PAUSED) {
      this.gameState = GameState.PLAYING;
      this.lastMoveTime = Date.now();
      this.emitEvent({ type: 'resume', timestamp: Date.now() });
    }
  }

  /**
   * 重新开始游戏
   */
  restartGame(): void {
    const gridSize = this.config.gridSize;
    const startPosition = { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) };
    
    this.snake.reset(startPosition, 3);
    this.food.reset();
    this.generateFood();
    
    this.stats.score = 0;
    this.stats.foodEaten = 0;
    this.stats.gameTime = 0;
    this.stats.currentSpeed = this.config.initialSpeed;
    this.moveInterval = this.config.initialSpeed;
    
    this.gameState = GameState.PLAYING;
    this.lastMoveTime = Date.now();
  }

  /**
   * 设置难度
   */
  setDifficulty(difficulty: Difficulty): void {
    this.difficulty = difficulty;
    const difficultyConfig = DIFFICULTY_CONFIGS[difficulty];
    
    this.config.initialSpeed = difficultyConfig.initialSpeed;
    this.config.maxSpeed = difficultyConfig.maxSpeed;
    this.config.speedIncrement = difficultyConfig.speedIncrement;
    
    // 如果游戏正在进行，更新当前速度
    if (this.gameState === GameState.PLAYING) {
      this.moveInterval = this.stats.currentSpeed = this.config.initialSpeed;
    }
  }

  /**
   * 处理输入事件
   */
  handleInput(input: InputEvent): void {
    switch (input.type) {
      case 'direction_change':
        if (input.direction && this.gameState === GameState.PLAYING) {
          this.snake.setDirection(input.direction);
        }
        break;
        
      case 'pause':
        this.pauseGame();
        break;
        
      case 'resume':
        this.resumeGame();
        break;
        
      case 'restart':
        this.restartGame();
        break;
    }
  }

  /**
   * 更新游戏状态
   */
  update(currentTime: number): void {
    if (this.gameState !== GameState.PLAYING) {
      return;
    }

    // 检查是否该移动
    if (currentTime - this.lastMoveTime >= this.moveInterval) {
      this.moveSnake();
      this.lastMoveTime = currentTime;
    }

    // 更新游戏时间
    this.stats.gameTime = currentTime - (this.lastMoveTime - this.moveInterval);
  }

  /**
   * 移动蛇
   */
  private moveSnake(): void {
    // 移动蛇
    this.snake.move();
    const head = this.snake.getHead();

    // 检查碰撞
    if (this.collisionDetector.checkWallCollision(head)) {
      this.gameOver();
      return;
    }

    if (this.collisionDetector.checkSelfCollision(this.snake)) {
      this.gameOver();
      return;
    }

    // 检查是否吃到食物
    if (this.collisionDetector.checkFoodCollision(head, this.food)) {
      this.eatFood();
    }
    // 如果没有吃到食物，蛇已经自动移除尾部
  }

  /**
   * 吃食物
   */
  private eatFood(): void {
    // 增长蛇身
    this.snake.grow();
    
    // 更新统计
    this.stats.foodEaten++;
    this.stats.score += this.config.foodValue;
    
    // 检查并更新最高分
    if (this.stats.score > this.stats.highScore) {
      this.stats.highScore = this.stats.score;
    }
    
    // 生成新食物
    this.generateFood();
    
    // 发出事件
    this.emitEvent({ 
      type: 'food_eaten', 
      timestamp: Date.now(),
      data: { score: this.stats.score, foodEaten: this.stats.foodEaten }
    });
    
    // 检查是否需要提升速度
    if (this.stats.foodEaten % this.config.speedIncreaseInterval === 0) {
      this.increaseSpeed();
    }
  }

  /**
   * 生成食物
   */
  private generateFood(): void {
    const occupiedPositions = this.snake.getOccupiedPositions();
    this.food.generateRandom(occupiedPositions);
  }

  /**
   * 提升游戏速度
   */
  private increaseSpeed(): void {
    this.moveInterval = Math.max(
      this.config.maxSpeed,
      this.moveInterval * (1 - this.config.speedIncrement)
    );
    this.stats.currentSpeed = this.moveInterval;
    
    this.emitEvent({
      type: 'level_up',
      timestamp: Date.now(),
      data: { speed: this.moveInterval, level: Math.floor(this.stats.foodEaten / this.config.speedIncreaseInterval) }
    });
  }

  /**
   * 游戏结束
   */
  private gameOver(): void {
    this.gameState = GameState.GAME_OVER;
    this.emitEvent({ 
      type: 'collision', 
      timestamp: Date.now(),
      data: { 
        finalScore: this.stats.score,
        foodEaten: this.stats.foodEaten,
        gameTime: this.stats.gameTime
      }
    });
  }

  /**
   * 添加事件监听器
   */
  addEventListener(eventType: string, listener: Function): void {
    if (!this.eventListeners.has(eventType)) {
      this.eventListeners.set(eventType, []);
    }
    this.eventListeners.get(eventType)!.push(listener);
  }

  /**
   * 移除事件监听器
   */
  removeEventListener(eventType: string, listener: Function): void {
    const listeners = this.eventListeners.get(eventType);
    if (listeners) {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  /**
   * 发出事件
   */
  private emitEvent(event: GameEvent): void {
    const listeners = this.eventListeners.get(event.type);
    if (listeners) {
      listeners.forEach(listener => listener(event));
    }
  }

  /**
   * 获取游戏状态
   */
  getGameState(): GameState {
    return this.gameState;
  }

  /**
   * 获取游戏统计
   */
  getStats(): GameStats {
    return { ...this.stats };
  }

  /**
   * 获取蛇
   */
  getSnake(): Snake {
    return this.snake;
  }

  /**
   * 获取食物
   */
  getFood(): Food {
    return this.food;
  }

  /**
   * 获取游戏配置
   */
  getConfig(): GameConfig {
    return { ...this.config };
  }

  /**
   * 获取难度
   */
  getDifficulty(): Difficulty {
    return this.difficulty;
  }

  /**
   * 序列化游戏状态
   */
  serialize(): any {
    return {
      snake: this.snake.serialize(),
      food: this.food.serialize(),
      gameState: this.gameState,
      stats: this.stats,
      difficulty: this.difficulty,
      config: this.config,
      timestamp: Date.now()
    };
  }

  /**
   * 反序列化游戏状态
   */
  deserialize(data: any): void {
    if (data.snake) {
      this.snake.deserialize(data.snake);
    }
    
    if (data.food) {
      this.food.deserialize(data.food);
    }
    
    if (data.gameState) {
      this.gameState = data.gameState;
    }
    
    if (data.stats) {
      this.stats = { ...data.stats };
    }
    
    if (data.difficulty) {
      this.difficulty = data.difficulty;
    }
    
    if (data.config) {
      this.config = { ...data.config };
    }
  }
}
