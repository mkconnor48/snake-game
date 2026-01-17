/**
 * 碰撞检测器
 */

import { Position, Direction, isValidPosition, arePositionsEqual } from '../types/game';
import { Snake } from './snake';
import { Food } from './food';

export class CollisionDetector {
  private gridSize: number;

  constructor(gridSize: number) {
    this.gridSize = gridSize;
  }

  /**
   * 检查蛇是否撞墙
   */
  checkWallCollision(snakeHead: Position): boolean {
    return !isValidPosition(snakeHead, this.gridSize);
  }

  /**
   * 检查蛇是否与自身碰撞
   */
  checkSelfCollision(snake: Snake): boolean {
    return snake.checkSelfCollision();
  }

  /**
   * 检查蛇是否吃到食物
   */
  checkFoodCollision(snakeHead: Position, food: Food): boolean {
    return food.checkCollision(snakeHead);
  }

  /**
   * 检查蛇头是否会与身体碰撞（用于预测）
   */
  checkFutureSelfCollision(snake: Snake, newDirection: Direction): boolean {
    const head = snake.getHead();
    const newPosition = this.calculateNewPosition(head, newDirection);
    
    // 检查新位置是否与身体碰撞（除了头部）
    const segments = snake.getSegments();
    for (let i = 1; i < segments.length; i++) {
      if (arePositionsEqual(newPosition, segments[i])) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * 检查位置是否被占用
   */
  isPositionOccupied(position: Position, occupiedPositions: Set<string>): boolean {
    const key = `${position.x},${position.y}`;
    return occupiedPositions.has(key);
  }

  /**
   * 获取安全的食物生成位置
   */
  getSafeFoodPosition(snake: Snake, excludePositions: Position[] = []): Position | null {
    const occupiedPositions = snake.getOccupiedPositions();
    
    // 添加排除位置
    excludePositions.forEach(pos => {
      occupiedPositions.add(`${pos.x},${pos.y}`);
    });

    // 尝试找到空位置
    for (let attempt = 0; attempt < 100; attempt++) {
      const position = {
        x: Math.floor(Math.random() * this.gridSize),
        y: Math.floor(Math.random() * this.gridSize)
      };
      
      if (!this.isPositionOccupied(position, occupiedPositions)) {
        return position;
      }
    }

    return null; // 找不到安全位置
  }

  /**
   * 检查移动是否有效
   */
  isValidMove(snake: Snake, direction: Direction): boolean {
    // 检查是否是反向移动
    const currentDirection = snake.getDirection();
    const opposite = this.getOppositeDirection(currentDirection);
    
    if (direction === opposite) {
      return false;
    }

    // 检查是否会撞墙
    const head = snake.getHead();
    const newHead = this.calculateNewPosition(head, direction);
    
    if (this.checkWallCollision(newHead)) {
      return false;
    }

    // 检查是否会撞到自己
    if (this.checkFutureSelfCollision(snake, direction)) {
      return false;
    }

    return true;
  }

  /**
   * 获取所有可能的移动方向
   */
  getPossibleMoves(snake: Snake): Direction[] {
    const possibleMoves: Direction[] = [];
    
    // 检查四个方向
    const directions: Direction[] = [Direction.UP, Direction.DOWN, Direction.LEFT, Direction.RIGHT];
    
    for (const direction of directions) {
      if (this.isValidMove(snake, direction)) {
        possibleMoves.push(direction);
      }
    }

    return possibleMoves;
  }

  /**
   * 检查游戏是否结束
   */
  isGameOver(snake: Snake): boolean {
    return this.checkWallCollision(snake.getHead()) || 
           this.checkSelfCollision(snake);
  }

  /**
   * 获取碰撞类型
   */
  getCollisionType(snake: Snake): 'wall' | 'self' | 'none' {
    if (this.checkWallCollision(snake.getHead())) {
      return 'wall';
    }
    
    if (this.checkSelfCollision(snake)) {
      return 'self';
    }
    
    return 'none';
  }

  /**
   * 计算新位置
   */
  private calculateNewPosition(position: Position, direction: Direction): Position {
    switch (direction) {
      case 'UP':
        return { x: position.x, y: position.y - 1 };
      case 'DOWN':
        return { x: position.x, y: position.y + 1 };
      case 'LEFT':
        return { x: position.x - 1, y: position.y };
      case 'RIGHT':
        return { x: position.x + 1, y: position.y };
      default:
        return { ...position };
    }
  }

  /**
   * 获取相反方向
   */
  private getOppositeDirection(direction: Direction): Direction {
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
  }

  /**
   * 检查两个位置是否相邻
   */
  arePositionsAdjacent(pos1: Position, pos2: Position): boolean {
    const dx = Math.abs(pos1.x - pos2.x);
    const dy = Math.abs(pos1.y - pos2.y);
    
    return (dx === 1 && dy === 0) || (dx === 0 && dy === 1);
  }

  /**
   * 获取位置间的曼哈顿距离
   */
  getManhattanDistance(pos1: Position, pos2: Position): number {
    return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
  }

  /**
   * 检查路径是否畅通（用于AI寻路）
   */
  isPathClear(start: Position, end: Position, obstacles: Set<string>): boolean {
    // 简单的直线检查
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = Math.round(start.x + dx * t);
      const y = Math.round(start.y + dy * t);
      const key = `${x},${y}`;
      
      if (obstacles.has(key)) {
        return false;
      }
    }
    
    return true;
  }
}
