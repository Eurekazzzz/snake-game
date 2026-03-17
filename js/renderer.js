import { GRID, COLS, ROWS, COLORS } from './constants.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  draw(game) {
    const { ctx, canvas } = this;

    this.drawBackground(ctx, canvas);
    this.drawGrid(ctx, canvas);
    this.drawFood(ctx, game.food);
    this.drawSnake(ctx, game.snake);
  }

  drawBackground(ctx, canvas) {
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  drawGrid(ctx, canvas) {
    ctx.strokeStyle = COLORS.gridLine;
    for (let i = 0; i <= COLS; i++) {
      ctx.beginPath();
      ctx.moveTo(i * GRID, 0);
      ctx.lineTo(i * GRID, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i <= ROWS; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * GRID);
      ctx.lineTo(canvas.width, i * GRID);
      ctx.stroke();
    }
  }

  drawFood(ctx, food) {
    ctx.fillStyle = COLORS.food;
    ctx.shadowColor = COLORS.food;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(food.x * GRID + GRID / 2, food.y * GRID + GRID / 2, GRID / 2 - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  drawSnake(ctx, snake) {
    snake.forEach((seg, i) => {
      const ratio = 1 - i / snake.length;
      ctx.fillStyle = `rgb(0, ${Math.floor(180 + 75 * ratio)}, 0)`;
      ctx.shadowColor = COLORS.snakeGlow;
      ctx.shadowBlur = i === 0 ? 8 : 0;
      const pad = i === 0 ? 1 : 2;
      ctx.fillRect(seg.x * GRID + pad, seg.y * GRID + pad, GRID - pad * 2, GRID - pad * 2);
    });
    ctx.shadowBlur = 0;
  }
}
