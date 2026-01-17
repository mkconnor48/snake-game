/**
 * 蛇实体类
 */

import { Direction, Position, SnakeSegment, isValidPosition, arePositionsEqual, getOppositeDirection } from '../types/game';

export class Snake {
  private segments: SnakeSegment[];
  private direction: Direction;
  private nextDirection: Direction;
  private gridSize: number;

  constructor(startPosition: Position, initialLength: number = 3, gridSize: number) {
    this.gridSize = gridSize;
    this.direction = Direction.RIGHT;
    this.nextDirection = Direction.RIGHT;
    
    // 初始化蛇身
    this.segments = [];
    for (let i = 0; i < initialLength; i++) {
      this.segments.push({
        x: startPosition.x - i,
        y: startPosition.y
      });
    }
  }

  /**
   * 获取蛇头位置
   */
  getHead(): SnakeSegment {
    return this.segments[0];
  }

  /**
   * 获取所有蛇身段
   */
  getSegments(): SnakeSegment[] {
    return [...this.segments];
  }

  /**
   * 获取蛇身长度
   */
  getLength(): number {
    return this.segments.length;
  }

  /**
   * 获取当前方向
   */
  getDirection(): Direction {
    return this.direction;
  }

  /**
   * 设置下一个移动方向（防止反向移动）
   */
  setDirection(newDirection: Direction): boolean {
    const opposite = getOppositeDirection(this.direction);
    
    // 防止反向移动
    if (newDirection === opposite) {
      return false;
    }
    
    this.nextDirection = newDirection;
    return true;
  }

  /**
   * 移动蛇
   */
  move(): Position {
    // 更新方向
    this.direction = this.nextDirection;
    
    // 计算新头部位置
    const head = this.getHead();
    const newHead = this.calculateNewPosition(head, this.direction);
    
    // 添加新头部
    this.segments.unshift(newHead);
    
    // 移除尾部（由游戏逻辑决定是否移除）
    const removedTail = this.segments.pop()!;
    
    return removedTail;
  }

  /**
   * 增长蛇身
   */
  grow(): void {
    const tail = this.segments[this.segments.length - 1];
    this.segments.push({ ...tail });
  }

  /**
   * 检查是否与自身碰撞
   */
  checkSelfCollision(): boolean {
    const head = this.getHead();
    
    // 检查头部是否与身体其他部分碰撞
    for (let i = 1; i < this.segments.length; i++) {
      if (arePositionsEqual(head, this.segments[i])) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * 检查是否与指定位置碰撞
   */
  checkCollisionWith(position: Position): boolean {
    return this.segments.some(segment => arePositionsEqual(segment, position));
  }

  /**
   * 检查是否撞墙
   */
  checkWallCollision(): boolean {
    const head = this.getHead();
    return !isValidPosition(head, this.gridSize);
  }

  /**
   * 重置蛇到初始状态
   */
  reset(startPosition: Position, initialLength: number = 3): void {
    this.segments = [];
    this.direction = Direction.RIGHT;
    this.nextDirection = Direction.RIGHT;
    
    for (let i = 0; i < initialLength; i++) {
      this.segments.push({
        x: startPosition.x - i,
        y: startPosition.y
      });
    }
  }

  /**
   * 获取蛇占用的所有位置
   */
  getOccupiedPositions(): Set<string> {
    const positions = new Set<string>();
    this.segments.forEach(segment => {
      positions.add(`${segment.x},${segment.y}`);
    });
    return positions;
  }

  /**
   * 计算新位置
   */
  private calculateNewPosition(position: Position, direction: Direction): Position {
    switch (direction) {
      case Direction.UP:
        return { x: position.x, y: position.y - 1 };
      case Direction.DOWN:
        return { x: position.x, y: position.y + 1 };
      case Direction.LEFT:
        return { x: position.x - 1, y: position.y };
      case Direction.RIGHT:
        return { x: position.x + 1, y: position.y };
      default:
        return { ...position };
    }
  }

  /**
   * 获取蛇的边界框
   */
  getBounds(): { min: Position; max: Position } {
    const xs = this.segments.map(s => s.x);
    const ys = this.segments.map(s => s.y);
    
    return {
      min: { x: Math.min(...xs), y: Math.min(...ys) },
      max: { x: Math.max(...xs), y: Math.max(...ys) }
    };
  }

  /**
   * 序列化蛇状态
   */
  serialize(): SnakeSegment[] {
    return this.getSegments();
  }

  /**
   * 从序列化数据恢复蛇状态
   */
  deserialize(data: SnakeSegment[]): void {
    if (data.length > 0) {
      this.segments = [...data];
      this.direction = Direction.RIGHT;
      this.nextDirection = Direction.RIGHT;
    }
  }
}
