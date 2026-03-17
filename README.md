# 贪吃蛇 / スネークゲーム / Snake Game

---

## 中文

经典贪吃蛇游戏，采用赛博朋克霓虹风格，基于纯 HTML5 Canvas 2D 构建，零依赖。

### 特性

- 赛博朋克霓虹绿主题，带发光特效
- 经典贪吃蛇玩法
- 实时得分显示
- localStorage 本地最高分记录

### 在线游玩

[https://eurekazzzz.github.io/snake-game/](https://eurekazzzz.github.io/snake-game/)

### 如何运行

直接在浏览器中打开 `index.html` 即可，或使用本地服务器：

```bash
# 使用 Python
python -m http.server 8080

# 使用 Node.js
npx serve .
```

### 操作方式

| 按键 | 功能 |
|------|------|
| 方向键 / WASD | 控制蛇的移动方向 |
| 空格键 | 开始 / 暂停 |

### 项目结构

```
snake-game/
├── index.html          # 入口页面（Canvas、计分板、遮罩层）
├── css/
│   └── style.css       # 赛博朋克霓虹风格样式
├── js/
│   ├── constants.js    # 游戏常量（网格 20px、画布 400x400、基础速度 150ms）
│   ├── game.js         # 核心游戏逻辑（蛇移动、食物、碰撞检测）
│   ├── renderer.js     # Canvas 2D 渲染器（霓虹发光特效）
│   ├── input.js        # 键盘输入（方向键 + WASD + 空格）
│   └── main.js         # 入口模块，组装各模块
├── docs/
│   └── company-handbook.md  # SOP 手册
└── README.md
```

### 技术栈

- HTML5 Canvas 2D
- ES Modules
- 零外部依赖

### 文档

详细的代码架构说明请参阅 [SOP 手册](docs/company-handbook.md)。

---

## 日本語

クラシックなスネークゲームです。サイバーパンク・ネオン風テーマで、純粋な HTML5 Canvas 2D で構築されており、外部依存はゼロです。

### 特徴

- サイバーパンク・ネオングリーンテーマ（グロー効果付き）
- クラシックなスネークゲームの操作感
- リアルタイムスコア表示
- localStorage によるハイスコア保存

### オンラインプレイ

[https://eurekazzzz.github.io/snake-game/](https://eurekazzzz.github.io/snake-game/)

### 遊び方

ブラウザで `index.html` を直接開くか、ローカルサーバーを使用してください：

```bash
# Python の場合
python -m http.server 8080

# Node.js の場合
npx serve .
```

### 操作方法

| キー | 機能 |
|------|------|
| 矢印キー / WASD | 蛇の移動方向を制御 |
| スペースキー | 開始 / 一時停止 |

### プロジェクト構成

```
snake-game/
├── index.html          # エントリーページ（Canvas、スコアボード、オーバーレイ）
├── css/
│   └── style.css       # サイバーパンク・ネオンスタイル
├── js/
│   ├── constants.js    # ゲーム定数（グリッド 20px、キャンバス 400x400、基本速度 150ms）
│   ├── game.js         # コアゲームロジック（蛇の移動、食べ物、衝突判定）
│   ├── renderer.js     # Canvas 2D レンダラー（ネオングロー効果）
│   ├── input.js        # キーボード入力（矢印キー + WASD + スペース）
│   └── main.js         # エントリーモジュール
├── docs/
│   └── company-handbook.md  # SOP マニュアル
└── README.md
```

### 技術スタック

- HTML5 Canvas 2D
- ES Modules
- 外部依存ゼロ

### ドキュメント

コードアーキテクチャの詳細は [SOP マニュアル](docs/company-handbook.md) を参照してください。

---

## English

A classic Snake game with a cyberpunk neon theme, built with pure HTML5 Canvas 2D and zero dependencies.

### Features

- Cyberpunk neon green theme with glow effects
- Classic snake game mechanics
- Real-time score display
- localStorage high score persistence

### Play Online

[https://eurekazzzz.github.io/snake-game/](https://eurekazzzz.github.io/snake-game/)

### How to Run

Open `index.html` directly in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .
```

### Controls

| Key | Action |
|-----|--------|
| Arrow Keys / WASD | Control snake direction |
| Space | Start / Pause |

### Project Structure

```
snake-game/
├── index.html          # Entry page (Canvas, scoreboard, overlay)
├── css/
│   └── style.css       # Cyberpunk neon green theme
├── js/
│   ├── constants.js    # Game constants (grid 20px, canvas 400x400, base speed 150ms)
│   ├── game.js         # Core game logic (snake movement, food, collision)
│   ├── renderer.js     # Canvas 2D renderer (neon glow effects)
│   ├── input.js        # Keyboard input (Arrow keys + WASD + Space)
│   └── main.js         # Entry module that wires everything together
├── docs/
│   └── company-handbook.md  # SOP manual
└── README.md
```

### Tech Stack

- HTML5 Canvas 2D
- ES Modules
- Zero external dependencies

### Documentation

For detailed code architecture, see the [SOP Manual](docs/company-handbook.md).
