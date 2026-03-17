import { COLS, ROWS, BASE_SPEED } from './constants.js';
import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { bindInput } from './input.js';

const canvas = document.getElementById('board');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const overlay = document.getElementById('overlay');
const overlayMsg = document.getElementById('overlayMsg');
const startBtn = document.getElementById('startBtn');

const game = new Game();
const renderer = new Renderer(canvas);

let timer = null;

function startGame() {
  game.reset();
  scoreEl.textContent = 0;
  overlay.classList.add('hidden');
  clearInterval(timer);
  timer = setInterval(loop, BASE_SPEED);
}

function loop() {
  const alive = game.tick();
  if (!alive) {
    clearInterval(timer);
    bestEl.textContent = game.best;
    overlayMsg.textContent = `游戏结束！得分: ${game.score}`;
    startBtn.textContent = '再来一局';
    overlay.classList.remove('hidden');
    return;
  }
  scoreEl.textContent = game.score;
  renderer.draw(game);
}

bindInput(game, { onStart: startGame });
startBtn.addEventListener('click', startGame);

// initial idle screen
game.snake = [{ x: Math.floor(COLS / 2), y: Math.floor(ROWS / 2) }];
game.food = { x: Math.floor(COLS / 2) + 5, y: Math.floor(ROWS / 2) };
renderer.draw(game);
