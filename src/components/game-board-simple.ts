/**
 * 游戏板组件 - 简化版本用于测试
 */

import { LitElement, html, css, TemplateResult } from 'lit';
import { GameEngine } from '../engine/game-engine';
import { Direction, GameState, InputEvent, InputMode } from '../types/game';
import { COLOR_CONFIG } from '../constants/game-config';

class GameBoard extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      font-family: Arial, sans-serif;
    }

    .game-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      background: #f0f0f0;
      min-height: 100vh;
    }

    .game-header {
      display: flex;
      justify-content: space-between;
      width: 100%;
      max-width: 600px;
      margin-bottom: 20px;
      padding: 10px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .score-display {
      font-size: 18px;
      font-weight: bold;
      color: #333;
    }

    .game-canvas-container {
      position: relative;
      border: 2px solid #333;
      border-radius: 8px;
      background: white;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    canvas {
      display: block;
      image-rendering: pixelated;
      image-rendering: -moz-crisp-edges;
      image-rendering: crisp-edges;
    }

    .game-controls {
      margin-top: 20px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .control-button {
      padding: 10px 20px;
      background: #2196F3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.2s;
    }

    .control-button:hover {
      background: #1976D2;
    }

    .control-button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .game-status {
      margin-top: 20px;
      padding: 10px 20px;
      background: #e3f2fd;
      border-radius: 4px;
      text-align: center;
      font-weight: bold;
    }

    .game-over {
      background: #ffebee;
      color: #c62828;
    }

    .instructions {
      margin-top: 20px;
      padding: 15px;
      background: #fff3e0;
      border-radius: 4px;
      text-align: center;
    }

    .fps-counter {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(0,0,0,0.7);
      color: white;
      padding: 5px 10px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 12px;
    }
  `;

  static properties = {
    gridSize: { type: Number },
    cellSize: { type: Number }
  };

  gridSize = 20;
  cellSize = 20;

  private gameEngine: GameEngine;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private animationId: number | null = null;
  private lastFrameTime: number = 0;
  private fps: number = 0;
  private inputMode: InputMode = InputMode.KEYBOARD;

  constructor() {
    super();
    this.gameEngine = new GameEngine(this.gridSize);
    this.setupEventListeners();
  }

  connectedCallback() {
    super.connectedCallback();
    this.startGameLoop();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.stopGameLoop();
  }

  firstUpdated() {
    this.setupCanvas();
    this.startGame();
  }

  private setupCanvas() {
    this.canvas = this.shadowRoot?.querySelector('canvas') as HTMLCanvasElement;
    if (this.canvas) {
      this.ctx = this.canvas.getContext('2d');
      this.canvas.width = this.gridSize * this.cellSize;
      this.canvas.height = this.gridSize * this.cellSize;
    }
  }

  private setupEventListeners() {
    // 游戏引擎事件监听
    this.gameEngine.addEventListener('food_eaten', (event: any) => {
      console.log('Food eaten:', event.data);
    });

    this.gameEngine.addEventListener('collision', (event: any) => {
      console.log('Game over:', event.data);
      this.showGameOver();
    });

    this.gameEngine.addEventListener('level_up', (event: any) => {
      console.log('Level up:', event.data);
    });

    // 键盘事件
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
  }

  private handleKeyDown(event: KeyboardEvent) {
    let direction: Direction | null = null;

    switch (event.key) {
      case 'ArrowUp':
        direction = Direction.UP;
        break;
      case 'ArrowDown':
        direction = Direction.DOWN;
        break;
      case 'ArrowLeft':
        direction = Direction.LEFT;
        break;
      case 'ArrowRight':
        direction = Direction.RIGHT;
        break;
      case ' ':
        event.preventDefault();
        this.togglePause();
        return;
      case 'r':
      case 'R':
        this.restartGame();
        return;
    }

    if (direction) {
      event.preventDefault();
      const inputEvent: InputEvent = {
        type: 'direction_change',
        direction,
        timestamp: Date.now()
      };
      this.gameEngine.handleInput(inputEvent);
    }
  }

  private startGame() {
    this.gameEngine.startGame();
  }

  private togglePause() {
    const gameState = this.gameEngine.getGameState();
    if (gameState === GameState.PLAYING) {
      this.gameEngine.pauseGame();
    } else if (gameState === GameState.PAUSED) {
      this.gameEngine.resumeGame();
    }
  }

  private restartGame() {
    this.gameEngine.restartGame();
  }

  private showGameOver() {
    console.log('Game Over!');
  }

  private startGameLoop() {
    const loop = (currentTime: number) => {
      // 计算FPS
      if (this.lastFrameTime > 0) {
        const deltaTime = currentTime - this.lastFrameTime;
        this.fps = Math.round(1000 / deltaTime);
      }
      this.lastFrameTime = currentTime;

      // 更新游戏逻辑
      this.gameEngine.update(currentTime);

      // 渲染
      this.render();

      // 继续循环
      this.animationId = requestAnimationFrame(loop);
    };

    this.animationId = requestAnimationFrame(loop);
  }

  private stopGameLoop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  private render() {
    if (!this.ctx || !this.canvas) return;

    // 清空画布
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 绘制网格
    this.drawGrid();

    // 绘制食物
    this.drawFood();

    // 绘制蛇
    this.drawSnake();

    // 绘制游戏状态
    this.drawGameStatus();
  }

  private drawGrid() {
    if (!this.ctx) return;
    
    this.ctx.strokeStyle = COLOR_CONFIG.grid;
    this.ctx.lineWidth = 1;

    for (let i = 0; i <= this.gridSize; i++) {
      // 垂直线
      this.ctx.beginPath();
      this.ctx.moveTo(i * this.cellSize, 0);
      this.ctx.lineTo(i * this.cellSize, this.canvas.height);
      this.ctx.stroke();

      // 水平线
      this.ctx.beginPath();
      this.ctx.moveTo(0, i * this.cellSize);
      this.ctx.lineTo(this.canvas.width, i * this.cellSize);
      this.ctx.stroke();
    }
  }

  private drawSnake() {
    if (!this.ctx) return;
    
    const snake = this.gameEngine.getSnake();
    const segments = snake.getSegments();

    segments.forEach((segment, index) => {
      const color = index === 0 ? COLOR_CONFIG.snake.head : COLOR_CONFIG.snake.body;
      this.ctx.fillStyle = color;
      
      this.ctx.fillRect(
        segment.x * this.cellSize + 2,
        segment.y * this.cellSize + 2,
        this.cellSize - 4,
        this.cellSize - 4
      );
    });
  }

  private drawFood() {
    if (!this.ctx) return;
    
    const food = this.gameEngine.getFood();
    const position = food.getPosition();

    this.ctx.fillStyle = COLOR_CONFIG.food;
    this.ctx.beginPath();
    this.ctx.arc(
      position.x * this.cellSize + this.cellSize / 2,
      position.y * this.cellSize + this.cellSize / 2,
      this.cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    this.ctx.fill();
  }

  private drawGameStatus() {
    if (!this.ctx || !this.canvas) return;
    
    const gameState = this.gameEngine.getGameState();
    
    if (gameState === GameState.PAUSED) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      
      this.ctx.fillStyle = 'white';
      this.ctx.font = 'bold 24px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('暂停', this.canvas.width / 2, this.canvas.height / 2);
    }

    if (gameState === GameState.GAME_OVER) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      
      this.ctx.fillStyle = 'white';
      this.ctx.font = 'bold 24px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('游戏结束', this.canvas.width / 2, this.canvas.height / 2 - 20);
      
      const stats = this.gameEngine.getStats();
      this.ctx.font = '18px Arial';
      this.ctx.fillText(`最终分数: ${stats.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20);
    }
  }

  render(): TemplateResult {
    const stats = this.gameEngine.getStats();
    const gameState = this.gameEngine.getGameState();

    return html`
      <div class="game-container">
        <div class="game-header">
          <div class="score-display">分数: ${stats.score}</div>
          <div class="score-display">最高分: ${stats.highScore}</div>
          <div class="score-display">速度: ${Math.round(1000 / stats.currentSpeed)}</div>
        </div>

        <div class="game-canvas-container">
          <canvas></canvas>
          <div class="fps-counter">FPS: ${this.fps}</div>
        </div>

        <div class="game-controls">
          <button class="control-button" @click=${() => this.startGame()}>
            开始游戏
          </button>
          <button class="control-button" @click=${() => this.togglePause()}>
            ${gameState === GameState.PAUSED ? '继续' : '暂停'}
          </button>
          <button class="control-button" @click=${() => this.restartGame()}>
            重新开始
          </button>
        </div>

        <div class="game-status ${gameState === GameState.GAME_OVER ? 'game-over' : ''}">
          ${this.getGameStatusText(gameState)}
        </div>

        <div class="instructions">
          <strong>操作说明:</strong><br>
          方向键控制移动 | 空格键暂停 | R键重新开始
        </div>
      </div>
    `;
  }

  private getGameStatusText(gameState: GameState): string {
    switch (gameState) {
      case GameState.MENU:
        return '准备开始游戏';
      case GameState.PLAYING:
        return '游戏进行中';
      case GameState.PAUSED:
        return '游戏已暂停';
      case GameState.GAME_OVER:
        return '游戏结束';
      default:
        return '';
    }
  }
}

// 注册自定义元素
customElements.define('game-board', GameBoard);
