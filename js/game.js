import { COLS, ROWS } from './constants.js';

export class Game {
  constructor() {
    this.snake = [];
    this.food = { x: 0, y: 0 };
    this.dir = { x: 1, y: 0 };
    this.nextDir = { x: 1, y: 0 };
    this.score = 0;
    this.best = 0;
    this.running = false;
    this.paused = false;
  }

  reset() {
    this.snake = [{ x: Math.floor(COLS / 2), y: Math.floor(ROWS / 2) }];
    this.dir = { x: 1, y: 0 };
    this.nextDir = { ...this.dir };
    this.score = 0;
    this.running = true;
    this.paused = false;
    this.placeFood();
  }

  placeFood() {
    let pos;
    do {
      pos = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    } while (this.snake.some(s => s.x === pos.x && s.y === pos.y));
    this.food = pos;
  }

  /** @returns {boolean} true if alive, false if dead */
  tick() {
    if (this.paused) return true;

    this.dir = { ...this.nextDir };
    const head = { x: this.snake[0].x + this.dir.x, y: this.snake[0].y + this.dir.y };

    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
        this.snake.some(s => s.x === head.x && s.y === head.y)) {
      this.running = false;
      if (this.score > this.best) this.best = this.score;
      return false;
    }

    this.snake.unshift(head);

    if (head.x === this.food.x && head.y === this.food.y) {
      this.score++;
      this.placeFood();
    } else {
      this.snake.pop();
    }

    return true;
  }

  setDirection(x, y) {
    if (!this.running || this.paused) return;
    if (this.dir.x === -x && this.dir.y === -y) return;
    this.nextDir = { x, y };
  }
}
