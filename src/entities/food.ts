/**
 * 食物实体类
 */

import { Position, isValidPosition, arePositionsEqual } from '../types/game';

export class Food {
  private position: Position;
  private gridSize: number;

  constructor(gridSize: number) {
    this.gridSize = gridSize;
    this.position = { x: 0, y: 0 };
  }

  /**
   * 获取食物位置
   */
  getPosition(): Position {
    return { ...this.position };
  }

  /**
   * 在随机位置生成食物
   */
  generateRandom(occupiedPositions: Set<string>): void {
    let newPosition: Position;
    let positionKey: string;
    let attempts = 0;
    const maxAttempts = this.gridSize * this.gridSize;

    do {
      newPosition = {
        x: Math.floor(Math.random() * this.gridSize),
        y: Math.floor(Math.random() * this.gridSize)
      };
      positionKey = `${newPosition.x},${newPosition.y}`;
      attempts++;
    } while (
      occupiedPositions.has(positionKey) && 
      attempts < maxAttempts
    );

    // 如果尝试次数过多，使用备用算法
    if (attempts >= maxAttempts) {
      newPosition = this.findEmptyPosition(occupiedPositions);
    }

    this.position = newPosition;
  }

  /**
   * 检查蛇是否吃到食物
   */
  checkCollision(snakeHead: Position): boolean {
    return arePositionsEqual(this.position, snakeHead);
  }

  /**
   * 移动食物到新位置
   */
  moveTo(position: Position): void {
    if (isValidPosition(position, this.gridSize)) {
      this.position = { ...position };
    }
  }

  /**
   * 重置食物位置
   */
  reset(): void {
    this.position = { x: 0, y: 0 };
  }

  /**
   * 查找空位置的备用算法
   */
  private findEmptyPosition(occupiedPositions: Set<string>): Position {
    const allPositions: Position[] = [];
    
    // 生成所有可能的位置
    for (let x = 0; x < this.gridSize; x++) {
      for (let y = 0; y < this.gridSize; y++) {
        const pos = { x, y };
        const key = `${x},${y}`;
        if (!occupiedPositions.has(key)) {
          allPositions.push(pos);
        }
      }
    }

    // 如果有空位置，随机选择一个
    if (allPositions.length > 0) {
      const randomIndex = Math.floor(Math.random() * allPositions.length);
      return allPositions[randomIndex];
    }

    // 如果没有空位置（理论上不应该发生），返回默认位置
    return { x: 0, y: 0 };
  }

  /**
   * 检查位置是否有效
   */
  isValidPosition(position: Position): boolean {
    return isValidPosition(position, this.gridSize);
  }

  /**
   * 序列化食物状态
   */
  serialize(): Position {
    return this.getPosition();
  }

  /**
   * 从序列化数据恢复食物状态
   */
  deserialize(data: Position): void {
    if (this.isValidPosition(data)) {
      this.position = { ...data };
    }
  }

  /**
   * 获取食物的渲染信息
   */
  getRenderInfo(): {
    position: Position;
    radius: number;
    animationOffset: number;
  } {
    return {
      position: this.getPosition(),
      radius: 0.4, // 相对于格子大小的半径
      animationOffset: Date.now() / 1000 // 用于动画效果
    };
  }
}
