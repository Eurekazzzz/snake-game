# 🏢 贪吃蛇股份有限公司 —— 员工手册与运营指南

> **致每一位新入职的同事：**
>
> 欢迎加入「贪吃蛇股份有限公司」！这是一本公司运营手册。读完它，你将完全理解我们公司的每一个部门、每一位员工、以及每一条标准作业流程（SOP）。无论你是否有技术背景，都能看懂——因为我们把代码世界翻译成了职场语言。

---

## 目录

1. [公司总览](#1-公司总览)
2. [组织架构图](#2-组织架构图)
3. [办公大楼（index.html）—— 公司的物理空间](#3-办公大楼indexhtml-公司的物理空间)
4. [装修部（style.css）—— 让大楼好看的人](#4-装修部stylecss-让大楼好看的人)
5. [政策法规部（constants.js）—— 制定公司铁律的人](#5-政策法规部constantsjs-制定公司铁律的人)
6. [核心业务部（game.js）—— 公司的大脑](#6-核心业务部gamejs-公司的大脑)
7. [宣传展示部（renderer.js）—— 把业务画出来给客户看](#7-宣传展示部rendererjs-把业务画出来给客户看)
8. [前台接待部（input.js）—— 倾听客户指令的人](#8-前台接待部inputjs-倾听客户指令的人)
9. [总经理办公室（main.js）—— 统筹一切的大管家](#9-总经理办公室mainjs-统筹一切的大管家)
10. [一天的工作流程：从开门到打烊](#10-一天的工作流程从开门到打烊)
11. [常见场景剧本](#11-常见场景剧本)
12. [附录：术语对照表](#12-附录术语对照表)

---

## 1. 公司总览

「贪吃蛇股份有限公司」是一家经营"蛇吃食物"业务的公司。我们的客户就是坐在屏幕前的玩家。客户按下键盘方向键，我们的蛇就会移动，吃到食物就得分。如果蛇撞到墙壁或自己的身体，业务失败，公司宣布一轮结束。

公司的目标很简单：**让客户玩得开心，分数越高越好。**

公司一共有 **6 个部门**（对应 6 个文件），每个部门各司其职。下面我们逐一认识它们。

---

## 2. 组织架构图

```
                    ┌─────────────────────┐
                    │    办公大楼          │
                    │   (index.html)       │
                    │  提供物理空间和布局   │
                    └─────────┬───────────┘
                              │
                    ┌─────────▼───────────┐
                    │   总经理办公室       │
                    │    (main.js)         │
                    │  统筹协调所有部门     │
                    └──┬───┬───┬───┬──────┘
                       │   │   │   │
          ┌────────────┘   │   │   └────────────┐
          │                │   │                │
  ┌───────▼──────┐ ┌──────▼───▼─────┐ ┌────────▼───────┐
  │ 前台接待部   │ │  核心业务部    │ │  宣传展示部    │
  │  (input.js)  │ │   (game.js)    │ │ (renderer.js)  │
  │ 听客户指令   │ │  处理所有逻辑  │ │  画面呈现      │
  └──────────────┘ └───────┬────────┘ └────────────────┘
                           │
                   ┌───────▼────────┐
                   │  政策法规部    │
                   │(constants.js)  │
                   │ 提供规则常量   │
                   └────────────────┘

  （装修部 style.css 独立服务于办公大楼的外观）
```

---

## 3. 办公大楼（index.html）—— 公司的物理空间

### 这个部门是谁？

`index.html` 就是我们公司的**办公大楼**。它本身不干活，但它提供了所有部门工作的物理空间。没有这栋楼，员工们连坐都没地方坐。

### 大楼里有什么？

打开大楼的平面图（也就是打开这个文件），你会看到：

| 楼层/区域 | HTML 元素 | 比喻 |
|---|---|---|
| 大楼招牌 | `<h1>贪吃蛇</h1>` | 公司门口的大招牌 |
| 信息屏 | `<div id="info">` 里的得分和最高分 | 大厅里的电子显示屏，实时显示业绩 |
| 主作业区 | `<canvas id="board">` | 一块 400×400 像素的大白板，蛇和食物都画在这里 |
| 公告栏 | `<div id="overlay">` | 盖在白板上面的透明公告板，用来显示"游戏结束"等通知 |
| 提示牌 | `<div id="tip">` | 门口的操作说明小牌子 |

### 大楼如何引入各部门？

大楼做了两件关键的"招租"操作：

```html
<link rel="stylesheet" href="css/style.css">
```
这一行相当于：**请装修部进场，把大楼装修好。**

```html
<script type="module" src="js/main.js"></script>
```
这一行相当于：**请总经理上班，总经理会负责召集其他所有部门的人。**

注意 `type="module"` 这个标记——它告诉浏览器："总经理会使用 `import` 语句自己去叫其他部门的人来上班，你不用操心。"

---

## 4. 装修部（style.css）—— 让大楼好看的人

### 员工档案

| 属性 | 内容 |
|---|---|
| 姓名 | 小美（style.css） |
| 职位 | 首席装修师 |
| 职责 | 负责公司所有视觉外观 |
| 口头禅 | "好看就完事了！" |

### 小美的工作内容

小美不参与任何业务逻辑。她只负责一件事：**让一切看起来漂亮**。

她的工作清单：

1. **重置所有默认样式**：`* { margin: 0; padding: 0; }` —— 小美上班第一件事就是把浏览器自带的"毛坯装修"全部拆掉，从零开始。

2. **装修大厅（body）**：
   - 把墙壁刷成深蓝色（`#1a1a2e`）
   - 把所有家具居中摆放（`display: flex; align-items: center; justify-content: center`）
   - 字体用 Segoe UI，文字颜色淡白（`#eee`）

3. **装修招牌（h1）**：绿色霓虹灯效果，带发光（`text-shadow: 0 0 10px #0f0`）

4. **装修主白板（canvas）**：绿色边框，圆角，外加一圈绿色光晕

5. **装修公告板（#overlay）**：
   - 正常状态：浮在白板正中央
   - 隐藏状态（`.hidden`）：完全消失（`display: none`）
   - 按钮：透明底+绿色边框，鼠标悬停时绿底黑字

6. **装修提示牌（#tip）**：小字，灰色，低调不抢眼

### 为什么小美很重要？

如果没有小美，大楼就是一个白底黑字的毛坯房。游戏能玩，但丑得让人不想玩。小美的存在让公司看起来像一个赛博朋克风格的酷炫游戏厅。

---

## 5. 政策法规部（constants.js）—— 制定公司铁律的人

### 员工档案

| 属性 | 内容 |
|---|---|
| 姓名 | 老规（constants.js） |
| 职位 | 首席政策官 |
| 职责 | 定义所有不可更改的公司规则 |
| 口头禅 | "规矩就是规矩，谁都不能改！" |

### 老规定了哪些铁律？

```javascript
export const GRID = 20;          // 每个格子 20 像素
export const CANVAS_SIZE = 400;  // 白板总大小 400 像素
export const COLS = 20;          // 横向 20 列（400 ÷ 20）
export const ROWS = 20;          // 纵向 20 行
export const BASE_SPEED = 150;   // 每 150 毫秒推进一步
```

翻译成人话：

| 铁律 | 含义 |
|---|---|
| `GRID = 20` | 公司白板被划分成了格子，每个格子 20 像素宽。蛇的身体、食物都必须占一个完整格子，不能半格半格地走。 |
| `CANVAS_SIZE = 400` | 白板是 400×400 像素的正方形。 |
| `COLS = 20, ROWS = 20` | 白板一共有 20×20 = 400 个格子。 |
| `BASE_SPEED = 150` | 蛇每 150 毫秒走一步。也就是说，公司每 0.15 秒推进一个业务周期。 |

老规还定义了**标准色卡**：

```javascript
export const COLORS = {
  background: '#1a1a2e',   // 背景色：深邃的暗蓝
  gridLine: 'rgba(255,255,255,0.03)',  // 网格线：几乎看不见的白
  food: '#ff2255',         // 食物：骚气的玫红
  snakeHead: '#0f0',       // 蛇头高亮色
  snakeGlow: '#0f0',       // 蛇的发光色
};
```

### 为什么需要老规？

想象一下，如果"格子大小"这个数字直接写在各个部门的代码里，散落在十几个地方。有一天老板说"把格子改成 25 像素"，你就得满公司找，改漏一个就出 bug。

有了老规，所有人都来找他要数字，修改只需要改一处。这就是**"单一数据源"原则**。

### 老规的 `export` 是什么意思？

`export` 就相当于老规把规则**打印成文件、放在公司公告栏上**。任何部门想查阅规则，只需要说：

```javascript
import { GRID, COLS } from './constants.js';
```

意思是："我去公告栏取了 GRID 和 COLS 这两条规则的副本。"

---

## 6. 核心业务部（game.js）—— 公司的大脑

### 部门简介

这是公司最重要的部门。如果说公司是一个人，核心业务部就是**大脑**。它负责：

- 蛇在哪里、怎么走
- 食物在哪里
- 分数是多少
- 游戏是否在运行、是否暂停
- 蛇有没有撞墙或撞到自己

### 部门经理：Game 先生

核心业务部只有一位全能经理——**Game 先生**。他是一个 `class`（类），意味着他是一个"角色模板"，公司开业时会按这个模板聘用一位真人（`new Game()`）。

#### Game 先生的个人档案（属性）

当 Game 先生入职时（`constructor` 构造函数被调用），他会准备好以下资料：

```javascript
constructor() {
  this.snake = [];           // 蛇的身体坐标列表（一开始是空的）
  this.food = { x: 0, y: 0 }; // 食物的坐标
  this.dir = { x: 1, y: 0 };  // 当前移动方向（默认向右）
  this.nextDir = { x: 1, y: 0 }; // 下一步要转的方向
  this.score = 0;            // 当前得分
  this.best = 0;             // 历史最高分
  this.running = false;      // 游戏是否在跑
  this.paused = false;       // 游戏是否暂停
}
```

把这些翻译成人话：

- **`snake`（蛇）**：一个列表，存着蛇每一节身体的坐标。比如 `[{x:10, y:10}, {x:9, y:10}, {x:8, y:10}]` 表示一条长度为 3、向右爬的蛇。第一个元素永远是**蛇头**。
- **`dir`（方向）**：当前这一步蛇要往哪走。`{x:1, y:0}` 表示向右，`{x:0, y:-1}` 表示向上。
- **`nextDir`（下一个方向）**：客户（玩家）按键后想让蛇转的方向。为什么不直接改 `dir`？因为蛇正在走这一步，方向改了会出乱子。所以先记在 `nextDir` 里，等下一步再应用。这就像你跟出租车司机说"下个路口左转"，司机不会在路中间急转弯。
- **`running`**：公司是否在营业。`false` 表示还没开始或已经结束。
- **`paused`**：公司是否在午休。`true` 表示暂停，时间冻结。

#### Game 先生的工作职责（方法）

##### 📋 SOP 1：`reset()` —— 重新开业

```
触发时机：玩家点击"开始"或按空格键
```

当客户说"开始游戏"时，总经理会通知 Game 先生执行 `reset()`。Game 先生会：

1. **重置蛇的位置**：把蛇放回白板正中央（第 10 列、第 10 行），长度为 1 节。
   ```javascript
   this.snake = [{ x: Math.floor(COLS / 2), y: Math.floor(ROWS / 2) }];
   ```
   `Math.floor(20 / 2)` = 10，所以蛇头初始位置是 (10, 10)。

2. **重置方向**：默认向右走。

3. **清零分数**。

4. **标记为"营业中"**：`this.running = true`。

5. **取消暂停**：`this.paused = false`。

6. **投放一颗新食物**：调用 `this.placeFood()`。

##### 📋 SOP 2：`placeFood()` —— 投放食物

```
触发时机：游戏开始时、蛇吃到食物后
```

这是公司的"食物投放员"子流程。流程如下：

1. 随机生成一个坐标 `{x, y}`，x 在 0~19 之间，y 在 0~19 之间。
2. 检查这个坐标是否和蛇的身体重叠（`this.snake.some(...)`）。
3. 如果重叠了，回到第 1 步重新随机。
4. 如果不重叠，就把食物放在这里。

```javascript
placeFood() {
  let pos;
  do {
    pos = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
  } while (this.snake.some(s => s.x === pos.x && s.y === pos.y));
  this.food = pos;
}
```

**为什么要检查重叠？** 因为如果食物刚好出现在蛇身体上，玩家看不到食物，会困惑。而且蛇会"自动吃到"，不公平。

**`do...while` 是什么？** 这是一种循环："先做一次，然后检查条件，如果条件成立就再做一次"。翻译成人话就是："先随机扔一个位置，如果位置不好（和蛇重叠了）就重新扔，直到找到一个好位置。"

##### 📋 SOP 3：`tick()` —— 推进一个业务周期（最核心！）

```
触发时机：每 150 毫秒自动执行一次
返回值：true = 蛇还活着；false = 蛇死了
```

这是公司的**心跳**。每 0.15 秒，Game 先生就要执行一次 `tick()`。这是全公司最重要的 SOP：

**第一步：检查是否暂停**
```javascript
if (this.paused) return true;
```
如果公司在午休（暂停），什么都不做，直接报告"蛇还活着"。

**第二步：应用新方向**
```javascript
this.dir = { ...this.nextDir };
```
还记得之前说的"下个路口再转弯"吗？现在到路口了，把 `nextDir`（预约的方向）正式应用到 `dir`（当前方向）。

`{ ...this.nextDir }` 中的 `...` 叫"展开运算符"，意思是"复制一份"。为什么要复制而不是直接赋值？因为如果直接写 `this.dir = this.nextDir`，那 `dir` 和 `nextDir` 会指向同一个对象，改一个另一个也会变，就像两个人共用一张纸——你在纸上写字，对方也看得到。复制一份就是各持一张纸，互不影响。

**第三步：计算蛇头下一步的位置**
```javascript
const head = { x: this.snake[0].x + this.dir.x, y: this.snake[0].y + this.dir.y };
```
蛇头当前位置 + 方向偏移 = 蛇头下一步的位置。比如蛇头在 (10, 10)，方向是 `{x:1, y:0}`（向右），那下一步蛇头就在 (11, 10)。

**第四步：碰撞检测——蛇是否撞墙或撞自己**
```javascript
if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
    this.snake.some(s => s.x === head.x && s.y === head.y)) {
  this.running = false;
  if (this.score > this.best) this.best = this.score;
  return false;
}
```

四面墙的检测：
- `head.x < 0`：撞到左墙了（跑出白板左边界）
- `head.x >= COLS`（即 >= 20）：撞到右墙了
- `head.y < 0`：撞到上墙了
- `head.y >= ROWS`：撞到下墙了

撞自己的检测：
- `this.snake.some(s => s.x === head.x && s.y === head.y)`：遍历蛇的每一节身体，看有没有哪一节和新蛇头位置重合

如果撞了，Game 先生会：
1. 宣布停业（`this.running = false`）
2. 检查是否破纪录，如果是就更新最高分
3. 返回 `false`（蛇死了）

**第五步：蛇向前移动**
```javascript
this.snake.unshift(head);
```
`unshift` 的意思是"在数组最前面插入一个元素"。相当于蛇头往前伸了一格。

这时候蛇**暂时变长了一节**（因为我们只加了头，还没去掉尾巴）。

**第六步：判断是否吃到食物**
```javascript
if (head.x === this.food.x && head.y === this.food.y) {
  this.score++;
  this.placeFood();
} else {
  this.snake.pop();
}
```

这里有一个非常精妙的设计：

- **如果蛇头和食物重合**（吃到了）：加 1 分，投放新食物，**不去掉尾巴**——这样蛇就自然长了一节！
- **如果没吃到**：用 `pop()` 去掉蛇的最后一节（尾巴）——这样蛇的总长度不变，看起来就像整体向前移动了一格。

这就是贪吃蛇最经典的移动算法：**加头去尾 = 移动，加头不去尾 = 生长**。

**第七步：报告存活**
```javascript
return true;
```

##### 📋 SOP 4：`setDirection(x, y)` —— 接收转向指令

```
触发时机：玩家按下方向键时
```

```javascript
setDirection(x, y) {
  if (!this.running || this.paused) return;
  if (this.dir.x === -x && this.dir.y === -y) return;
  this.nextDir = { x, y };
}
```

这个方法有两个安全检查：

1. **公司没营业或在午休？** 不接受指令，直接忽略。
2. **客户要蛇掉头？** 不允许！比如蛇正在向右走（`dir = {1, 0}`），客户按了左键（传入 `{-1, 0}`），那 `dir.x === -x` 即 `1 === 1` 成立，`dir.y === -y` 即 `0 === 0` 成立，拒绝这个指令。原因是：蛇不能 180 度掉头，否则蛇头会直接撞进自己的第二节身体里，瞬间死亡，这不合理。

通过检查后，把新方向记录到 `nextDir`，等下一次 `tick()` 时生效。

---

## 7. 宣传展示部（renderer.js）—— 把业务画出来给客户看

### 部门简介

核心业务部在内部处理完所有数据后，客户其实什么都看不到——因为数据只是一堆数字。宣传展示部的工作就是把这些数字**画成画面**，让客户看到蛇在动、食物在闪。

### 部门经理：Renderer 女士

#### Renderer 女士的入职准备

```javascript
constructor(canvas) {
  this.canvas = canvas;
  this.ctx = canvas.getContext('2d');
}
```

Renderer 女士上班时会拿到一块画布（`canvas`），然后从画布上取出一支**2D 画笔**（`ctx`，全称 `context`，即"绘图上下文"）。之后所有的绘制操作都通过这支画笔完成。

#### 📋 SOP 5：`draw(game)` —— 绘制完整画面

```
触发时机：每次 tick() 之后，由总经理调用
输入：game 对象（从中读取蛇和食物的位置）
```

```javascript
draw(game) {
  this.drawBackground(ctx, canvas);  // 第一步：刷背景
  this.drawGrid(ctx, canvas);        // 第二步：画网格
  this.drawFood(ctx, game.food);     // 第三步：画食物
  this.drawSnake(ctx, game.snake);   // 第四步：画蛇
}
```

Renderer 女士每次画画都遵循固定的四步流程，**顺序不能乱**。为什么？因为后画的会覆盖先画的。如果先画蛇再画背景，蛇就被背景盖住看不见了。

##### 子流程 5a：`drawBackground()` —— 刷底色

```javascript
ctx.fillStyle = COLORS.background;  // 选颜色
ctx.fillRect(0, 0, canvas.width, canvas.height);  // 整块涂满
```

相当于：拿一桶深蓝色油漆，把整块白板刷一遍。这也**顺便清除了上一帧的画面**。没有这一步，蛇走过的每个位置都会留下残影。

##### 子流程 5b：`drawGrid()` —— 画网格线

```javascript
ctx.strokeStyle = 'rgba(255,255,255,0.03)';
```

用一种**几乎透明的白色**画网格线（透明度只有 3%）。两个 `for` 循环分别画竖线和横线，把白板划分成 20×20 的格子。

为什么要画网格？增加科技感，让玩家能隐约感知到格子的存在。但又不能太明显，否则会干扰视线。

##### 子流程 5c：`drawFood()` —— 画食物

```javascript
ctx.fillStyle = '#ff2255';       // 玫红色
ctx.shadowColor = '#ff2255';     // 发光颜色也是玫红
ctx.shadowBlur = 10;             // 发光半径 10 像素
ctx.beginPath();
ctx.arc(food.x * GRID + GRID/2, food.y * GRID + GRID/2, GRID/2 - 2, 0, Math.PI * 2);
ctx.fill();
ctx.shadowBlur = 0;              // 画完关掉发光，免得影响后面的绘制
```

食物被画成一个**带发光效果的圆形**。坐标计算的逻辑：

- `food.x * GRID`：食物在第几列 × 每格像素数 = 食物左边缘的像素位置
- `+ GRID / 2`：加半格，定位到格子正中心
- `GRID / 2 - 2`：半径 = 半个格子再缩小 2 像素，让圆形不会贴满格子边缘

`ctx.arc(圆心x, 圆心y, 半径, 起始角度, 结束角度)` 画一个圆弧。从 0 到 `Math.PI * 2`（360°）就是一个完整的圆。

##### 子流程 5d：`drawSnake()` —— 画蛇

```javascript
snake.forEach((seg, i) => {
  const ratio = 1 - i / snake.length;
  ctx.fillStyle = `rgb(0, ${Math.floor(180 + 75 * ratio)}, 0)`;
  ctx.shadowColor = '#0f0';
  ctx.shadowBlur = i === 0 ? 8 : 0;
  const pad = i === 0 ? 1 : 2;
  ctx.fillRect(seg.x * GRID + pad, seg.y * GRID + pad, GRID - pad * 2, GRID - pad * 2);
});
```

蛇的绘制有几个细节：

1. **渐变色**：蛇头最亮（绿色值 255），蛇尾最暗（绿色值 180）。`ratio` 从 1（头）递减到接近 0（尾），绿色值从 255 递减到 180。这让蛇看起来有立体感和方向感。

2. **蛇头发光**：`i === 0`（第一节，即蛇头）时，`shadowBlur = 8`，有发光效果。其他身体节不发光。

3. **蛇头更大**：蛇头的内边距 `pad = 1`（只缩小 1 像素），身体的 `pad = 2`（缩小 2 像素）。所以蛇头看起来比身体略大，帮助玩家识别方向。

4. **每节都是方块**：用 `fillRect` 画矩形，不是圆形。这是经典贪吃蛇的风格。

---

## 8. 前台接待部（input.js）—— 倾听客户指令的人

### 员工档案

| 属性 | 内容 |
|---|---|
| 姓名 | 小听（input.js） |
| 职位 | 首席接待官 |
| 职责 | 监听玩家键盘操作，翻译成公司内部指令 |
| 口头禅 | "客户按了什么？让我翻译一下。" |

### 小听的工具：按键翻译表

```javascript
const KEY_MAP = {
  ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
  ArrowDown: [0, 1],  s: [0, 1],  S: [0, 1],
  ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
  ArrowRight: [1, 0], d: [1, 0],  D: [1, 0],
};
```

这张表就是小听的**翻译手册**：

| 客户按的键 | 翻译成内部方向 | 含义 |
|---|---|---|
| ↑ 或 W | `[0, -1]` | x 不变，y 减 1 = 向上 |
| ↓ 或 S | `[0, 1]` | x 不变，y 加 1 = 向下 |
| ← 或 A | `[-1, 0]` | x 减 1，y 不变 = 向左 |
| → 或 D | `[1, 0]` | x 加 1，y 不变 = 向右 |

**为什么 y 向上是 -1？** 因为在计算机屏幕的坐标系中，**y 轴是朝下的**——左上角是 (0,0)，往下 y 增大。这和数学课上的坐标系相反。

**为什么同时支持方向键和 WASD？** WASD 是游戏界的通用操作习惯（源自 FPS 射击游戏），支持它可以让更多玩家上手即用。

### 📋 SOP 6：`bindInput(game, callbacks)` —— 绑定键盘监听

```
触发时机：公司开业时，由总经理调用一次
```

```javascript
export function bindInput(game, callbacks) {
  document.addEventListener('keydown', (e) => {
    const mapping = KEY_MAP[e.key];
    if (mapping) {
      game.setDirection(mapping[0], mapping[1]);
      return;
    }
    if (e.key === ' ') {
      e.preventDefault();
      if (!game.running) {
        callbacks.onStart();
      } else {
        game.paused = !game.paused;
      }
    }
  });
}
```

小听的完整工作流程：

1. **有人按键了**（`keydown` 事件触发）
2. **查翻译手册**：按的键在 `KEY_MAP` 里吗？
   - **在**：翻译成方向，转交给 Game 先生的 `setDirection()`
   - **不在**：继续检查是否是空格键
3. **空格键的特殊处理**：
   - 先 `e.preventDefault()`——阻止浏览器的默认行为（空格键默认会让页面滚动，我们不要这个）
   - 如果游戏没在运行（`!game.running`）：调用 `callbacks.onStart()`，通知总经理"客户要开始游戏"
   - 如果游戏正在运行：切换暂停状态（`game.paused = !game.paused`）。`!` 是取反——如果原来是 `false` 就变 `true`，反之亦然

### `callbacks` 是什么？

`callbacks` 是总经理交给小听的一个"电话簿"。里面写着：

```javascript
{ onStart: startGame }
```

意思是："如果客户要开始游戏，你打这个电话（调用 `startGame` 函数）。"

为什么不让小听直接调用 `startGame`？因为 `startGame` 是总经理办公室的内部函数，小听不知道也不该知道。通过 callbacks，总经理可以灵活地告诉小听"遇到这种情况该找谁"，而不需要小听了解公司内部的所有细节。这在编程中叫**"控制反转"**——小听不控制流程，只负责通知，让上级决定怎么处理。

---

## 9. 总经理办公室（main.js）—— 统筹一切的大管家

### 员工档案

| 属性 | 内容 |
|---|---|
| 姓名 | 大总（main.js） |
| 职位 | 总经理 |
| 职责 | 招募所有部门、串联所有流程、处理 UI 状态 |
| 口头禅 | "所有人各就各位，我来协调！" |

### 大总的开业准备

大总是公司第一个上班的人（因为 `index.html` 里引用的是 `main.js`）。他上班后做以下事情：

#### 第一步：招募各部门

```javascript
import { COLS, ROWS, BASE_SPEED } from './constants.js';
import { Game } from './game.js';
import { Renderer } from './renderer.js';
import { bindInput } from './input.js';
```

大总分别把政策法规部（老规）、核心业务部（Game 先生）、宣传展示部（Renderer 女士）、前台接待部（小听）全部叫来上班。

#### 第二步：认领办公大楼里的各个区域

```javascript
const canvas = document.getElementById('board');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const overlay = document.getElementById('overlay');
const overlayMsg = document.getElementById('overlayMsg');
const startBtn = document.getElementById('startBtn');
```

大总拿着大楼的平面图，标记好每个区域：
- `canvas`：主作业白板
- `scoreEl`：显示屏上的"当前得分"数字
- `bestEl`：显示屏上的"最高分"数字
- `overlay`：公告板
- `overlayMsg`：公告板上的文字
- `startBtn`：公告板上的"开始"按钮

`document.getElementById('xxx')` 就是"在大楼里找到名叫 xxx 的区域"。

#### 第三步：聘用 Game 先生和 Renderer 女士

```javascript
const game = new Game();
const renderer = new Renderer(canvas);
```

`new Game()` 就是按照 Game 这个模板，创建一个真实的 Game 先生实例。
`new Renderer(canvas)` 就是聘用 Renderer 女士，并把白板交给她。

#### 第四步：安排前台小听上岗

```javascript
bindInput(game, { onStart: startGame });
startBtn.addEventListener('click', startGame);
```

大总做了两件事：
1. 让小听开始监听键盘，遇到"开始"相关的操作就调用 `startGame`
2. 给"开始"按钮也绑定了 `startGame`——这样客户点按钮也能开始游戏

#### 第五步：布置初始展示画面

```javascript
game.snake = [{ x: Math.floor(COLS / 2), y: Math.floor(ROWS / 2) }];
game.food = { x: Math.floor(COLS / 2) + 5, y: Math.floor(ROWS / 2) };
renderer.draw(game);
```

在客户点"开始"之前，白板不能是空白的。大总手动把蛇放在中间、食物放在蛇右边 5 格的位置，让 Renderer 女士画一帧静态画面。这是**橱窗展示**——让客户知道"这里有个游戏可以玩"。

### 📋 SOP 7：`startGame()` —— 开始一局新游戏

```
触发时机：玩家点击"开始"按钮 或 按空格键
```

```javascript
function startGame() {
  game.reset();                        // 1. 让 Game 先生重置所有业务数据
  scoreEl.textContent = 0;             // 2. 显示屏归零
  overlay.classList.add('hidden');      // 3. 隐藏公告板
  clearInterval(timer);                // 4. 清除旧的定时器（如果有的话）
  timer = setInterval(loop, BASE_SPEED); // 5. 启动新的定时器，每 150ms 调用一次 loop
}
```

**`setInterval(loop, 150)` 是什么？**

这相当于大总设了一个**闹钟**，每 150 毫秒响一次。每次闹钟响了，就执行一次 `loop` 函数。这就是游戏的"心跳"——蛇每 0.15 秒走一步。

**`clearInterval(timer)` 是什么？**

关掉之前的闹钟。为什么？如果玩家在游戏结束后点了"再来一局"，旧的闹钟可能还在响。不关掉的话，就会有两个闹钟同时在响，蛇会走得飞快（一个 bug！）。

### 📋 SOP 8：`loop()` —— 每个心跳周期的工作

```
触发时机：每 150 毫秒自动执行
```

```javascript
function loop() {
  const alive = game.tick();            // 1. 让 Game 先生推进一步
  if (!alive) {                         // 2. 如果蛇死了：
    clearInterval(timer);               //    关闭闹钟
    bestEl.textContent = game.best;     //    更新最高分显示
    overlayMsg.textContent = `游戏结束！得分: ${game.score}`;  // 写公告
    startBtn.textContent = '再来一局';   //    按钮文字改成"再来一局"
    overlay.classList.remove('hidden');  //    显示公告板
    return;
  }
  scoreEl.textContent = game.score;     // 3. 如果蛇还活着：更新分数显示
  renderer.draw(game);                  // 4. 让 Renderer 女士画出最新画面
}
```

这是大总最核心的工作——**每个心跳都要做的事**：

1. 先问 Game 先生："走一步，蛇还活着吗？"
2. 如果死了：停止心跳，展示"游戏结束"公告
3. 如果活着：更新得分，让 Renderer 女士重新画一帧

注意大总在这里扮演的是**协调者**角色：他不亲自算蛇怎么走（那是 Game 先生的事），也不亲自画画（那是 Renderer 女士的事），他只负责**在正确的时机调用正确的人**。

---

## 10. 一天的工作流程：从开门到打烊

让我们用一个完整的时间线来描述公司的运作：

### 🕘 开门（页面加载）

```
1. 浏览器读取 index.html，搭建办公大楼
2. 浏览器发现 <link> 标签，请小美（style.css）来装修
3. 浏览器发现 <script> 标签，请大总（main.js）来上班
4. 大总执行 import，依次把老规、Game先生、Renderer女士、小听叫来
5. 大总创建 Game 先生和 Renderer 女士的实例
6. 大总让小听开始值班（绑定键盘监听）
7. 大总布置橱窗展示（画一帧静态画面）
8. 屏幕上显示：蛇在中间，食物在旁边，公告板写着"按开始"
```

### 🕐 营业（游戏进行中）

```
9.  客户按下空格键（或点击"开始"按钮）
10. 小听接收到按键，发现游戏未运行，调用 callbacks.onStart()
11. 大总收到通知，执行 startGame()
12. Game 先生执行 reset()：蛇回到中间，分数归零
13. 大总启动心跳闹钟：每 150ms 执行一次 loop()

--- 第 1 个心跳（150ms 后）---
14. 大总调用 game.tick()
15. Game 先生检查暂停？ → 没有
16. Game 先生应用方向（向右），计算新蛇头位置 (11, 10)
17. Game 先生检测碰撞 → 没撞
18. Game 先生在蛇头部插入 (11, 10)
19. Game 先生检查是否吃到食物 → 假设没有 → 去掉尾巴
20. Game 先生返回 true（活着）
21. 大总更新分数显示
22. 大总调用 renderer.draw(game)
23. Renderer 女士按顺序画：背景 → 网格 → 食物 → 蛇
24. 客户看到蛇向右移动了一格

--- 第 2 个心跳（300ms 后）---
25. 重复 14~24...

--- 某个心跳中，客户按了 ↑ 键 ---
26. 小听接收到 ArrowUp，查翻译表得到 [0, -1]
27. 小听调用 game.setDirection(0, -1)
28. Game 先生检查：不是掉头 → 接受，记录到 nextDir
29. 下一次 tick() 时，方向变为向上

--- 某个心跳中，蛇头碰到食物 ---
30. Game 先生发现蛇头和食物重合
31. 分数 +1
32. 调用 placeFood() 投放新食物
33. 不去掉尾巴 → 蛇长了一节！
```

### 🕔 打烊（游戏结束）

```
34. 某次 tick() 中，蛇头撞墙或撞到自己
35. Game 先生返回 false
36. 大总关闭心跳闹钟
37. 大总更新公告板："游戏结束！得分: XX"
38. 大总把按钮文字改成"再来一局"
39. 大总显示公告板
40. 客户看到游戏结束画面

--- 如果客户点"再来一局" ---
41. 回到第 11 步，重新开始
```

---

## 11. 常见场景剧本

### 场景 A：蛇吃到食物后，新食物恰好生成在蛇尾巴上

**不会发生！** 因为 `placeFood()` 使用 `do...while` 循环反复随机，直到找到一个不和蛇任何部位重叠的位置。就算蛇占了 399 个格子（只剩最后 1 个空位），它也能找到。

### 场景 B：玩家疯狂按键，1 秒内按了 10 次方向

没问题。每次按键都会更新 `nextDir`，但只有在下一次 `tick()` 时才会被应用。所以 150ms 内按再多次，也只有**最后一次**生效。这天然防止了"按太快导致蛇掉头"的 bug。

### 场景 C：蛇长到占满整个白板

理论上可以，但极难。白板有 400 个格子，蛇每次吃到食物长 1 节，起始长度 1。所以要吃 399 个食物才能占满。占满后 `placeFood()` 会陷入无限循环（找不到空位）——这是一个已知的边界情况，实际中几乎不可能发生。

### 场景 D：玩家在游戏结束后按方向键

小听会调用 `game.setDirection()`，但 Game 先生会检查 `!this.running` → 直接拒绝。安全。

---

## 12. 附录：术语对照表

| 编程术语 | 公司比喻 | 通俗解释 |
|---|---|---|
| `class` | 员工模板/岗位说明书 | 描述"这种员工应该有什么能力"，但还不是真人 |
| `new Class()` | 按模板招一个真人来上班 | 创建一个具体的实例 |
| `constructor()` | 入职第一天的准备工作 | 初始化属性 |
| `this` | "我自己" | 在类的方法中指代当前这个实例 |
| `export` | 把文件公示在公告栏 | 允许其他文件引用 |
| `import` | 去公告栏取文件 | 从其他文件引入功能 |
| `const` | 铁律/不可更改的规定 | 声明后不能重新赋值 |
| `let` | 可以修改的备忘录 | 可以重新赋值 |
| `setInterval` | 定时闹钟 | 每隔固定时间执行一次函数 |
| `clearInterval` | 关掉闹钟 | 停止定时执行 |
| `addEventListener` | 安排一个人值班 | 监听某种事件，发生时调用回调函数 |
| `callback` | 电话簿/联络方式 | 把函数作为参数传递，让别人在合适时机调用 |
| `array.unshift()` | 在队伍最前面插一个人 | 在数组头部添加元素 |
| `array.pop()` | 队伍最后一个人离开 | 移除数组尾部元素 |
| `array.some()` | 挨个问"你是不是？" | 检查数组中是否有至少一个元素满足条件 |
| `Math.floor()` | 去掉小数点后面 | 向下取整 |
| `Math.random()` | 掷骰子 | 生成 0~1 之间的随机数 |
| `classList.add('hidden')` | 贴上"休息中"的牌子 | 给 HTML 元素添加 CSS 类 |
| `classList.remove('hidden')` | 撕掉"休息中"的牌子 | 移除 CSS 类 |
| `ctx`（Canvas Context） | 画笔 | Canvas 的绘图上下文对象 |
| `fillRect()` | 画一个实心矩形 | Canvas API |
| `arc()` | 画一段弧线/圆 | Canvas API |
| `{ ...obj }` | 复印一份文件 | 展开运算符，浅拷贝对象 |
| `模块（module）` | 独立部门 | 每个 .js 文件就是一个模块，有自己的作用域 |
| `DOM` | 办公大楼的平面图 | Document Object Model，HTML 的编程接口 |
| `事件（Event）` | 客户的动作 | 用户的键盘、鼠标等操作会产生事件 |

---

> **后记：为什么要这样拆分公司？**
>
> 你可能会想：把所有代码写在一个文件里不也能跑吗？当然能！就像一个人的小摊位也能卖东西。
>
> 但当公司做大了（代码变多了），你会发现：
> - **找东西找不到**：所有逻辑混在一起，改个颜色要在几百行里大海捞针
> - **改一个坏一片**：因为所有东西纠缠在一起，动了 A 可能 B 就坏了
> - **无法分工**：两个人不能同时改同一个文件而不冲突
>
> 所以我们把公司拆成部门（模块化），每个部门有自己的职责（单一职责原则），部门之间通过明确的接口（`import`/`export`）沟通。这就是软件工程中**"关注点分离"**的核心思想。
>
> 祝你在「贪吃蛇股份有限公司」工作愉快！🐍
