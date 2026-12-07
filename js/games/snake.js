import { fmtDuration } from '../util.js';
import { setupCanvas, roundRect } from '../canvas.js';

const SIZE = 24;
const START_SPEED = 150;
const MIN_SPEED = 65;

export function mount(root, ctx) {
  let canvas = null;
  let gfx = null;
  let cell = 20;
  let snake = [];
  let direction = { x: 1, y: 0 };
  let nextDirection = { x: 1, y: 0 };
  let food = { x: 16, y: 12 };
  let score = 0;
  let apples = 0;
  let started = false;
  let paused = false;
  let over = false;
  let timer = null;
  let startTime = 0;
  let pausedTotal = 0;
  let pauseAt = 0;
  let endedMs = 0;
  let lastTickAt = 0;

  root.innerHTML =
    '<div class="game-page" data-game="snake">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">SNAKE</span>' +
            '<h1>贪吃蛇</h1>' +
            '<p class="sub">吃下果实，身体会变长，速度也会变快。撞墙或咬到自己，本局就结束了。</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">得分 <strong id="sn-score">0</strong></span>' +
            '<span class="hud-item">长度 <strong id="sn-length">3</strong></span>' +
            '<span class="hud-item">速度 <strong id="sn-speed">1</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="sn-status">等待开始</span>' +
            '<button type="button" class="btn primary sm hud-start" data-sn-start>开始游戏</button>' +
          '</div>' +
          '<div class="board-holder"><canvas id="sn-canvas" aria-label="贪吃蛇棋盘"></canvas></div>' +
          '<div class="overlay" id="sn-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">SNAKE</div>' +
              '<h2 id="sn-result">准备好了吗</h2>' +
              '<p id="sn-result-sub">方向键 / WASD 控制转向，空格暂停。吃到一个果实得 10 分。</p>' +
                            '<div class="overlay-actions">' +
                '<button type="button" class="btn primary" data-sn-start>开始游戏</button>' +
                '<a class="btn ghost" href="#/">返回大厅</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>本局</h3>' +
            '<div class="score-display"><span id="sn-score-big">0</span><small>分</small></div>' +
            '<div class="game-actions" style="margin-top:12px">' +
              '<button type="button" class="btn primary full" data-sn-start>开始 / 重开</button>' +
              '<button type="button" class="btn ghost full" data-sn-pause>暂停</button>' +
            '</div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>操作</h3>' +
            '<p class="hint" style="margin-top:0">方向键或 <b>W A S D</b> 转向，<b>空格</b> 暂停 / 继续。手机端可使用下方方向键。</p>' +
            '<div class="touch-pad snake-pad">' +
              '<button type="button" data-dir="up" aria-label="向上">↑</button>' +
              '<button type="button" data-dir="left" aria-label="向左">←</button>' +
              '<button type="button" data-dir="down" aria-label="向下">↓</button>' +
              '<button type="button" data-dir="right" aria-label="向右">→</button>' +
            '</div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#sn-canvas');
  const overlay = root.querySelector('#sn-overlay');
  const resultTitle = root.querySelector('#sn-result');
  const resultSub = root.querySelector('#sn-result-sub');
  const scoreEl = root.querySelector('#sn-score');
  const scoreBig = root.querySelector('#sn-score-big');
  const lengthEl = root.querySelector('#sn-length');
  const speedEl = root.querySelector('#sn-speed');
  const statusEl = root.querySelector('#sn-status');
  const pauseButton = root.querySelector('[data-sn-pause]');
  const hudStart = root.querySelector('.hud-start');

  function speedLevel() {
    return 1 + Math.floor(apples / 4);
  }

  function interval() {
    return Math.max(MIN_SPEED, START_SPEED - apples * 3);
  }

  function elapsed() {
    if (!started) return 0;
    if (over) return endedMs;
    let value = Date.now() - startTime - pausedTotal;
    if (paused) value -= Date.now() - pauseAt;
    return Math.max(0, value);
  }

  function paintHud() {
    scoreEl.textContent = String(score);
    scoreBig.textContent = String(score);
    lengthEl.textContent = String(snake.length);
    speedEl.textContent = String(speedLevel());
    statusEl.textContent = over ? '已结束' : paused ? '已暂停' : started ? '进行中' : '等待开始';
    if (pauseButton) pauseButton.textContent = paused ? '继续' : '暂停';
    if (hudStart) hudStart.textContent = over ? '再来一局' : paused ? '继续' : started ? '重新开始' : '开始游戏';
  }

  function resetGame() {
    if (timer) clearInterval(timer);
    timer = null;
    snake = [{ x: 10, y: 12 }, { x: 9, y: 12 }, { x: 8, y: 12 }];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    apples = 0;
    started = false;
    paused = false;
    over = false;
    startTime = 0;
    pausedTotal = 0;
    endedMs = 0;
    placeFood();
    paintHud();
    statusEl.textContent = '等待开始';
    resultTitle.textContent = '准备好了吗';
    resultTitle.className = '';
    resultSub.textContent = '方向键 / WASD 控制转向，空格暂停。吃到一个果实得 10 分。';
    overlay.classList.add('hidden');
    startButtonState(true);
    draw();
  }

  function startButtonState(showStart) {
    const actions = overlay.querySelectorAll('.overlay-actions .btn');
    if (actions.length) actions[0].textContent = showStart ? '开始游戏' : '再来一局';
  }

  function placeFood() {
    const occupied = new Set(snake.map(function (part) { return part.x + ',' + part.y; }));
    let attempts = 0;
    do {
      food = {
        x: Math.floor(Math.random() * SIZE),
        y: Math.floor(Math.random() * SIZE)
      };
      attempts += 1;
    } while (occupied.has(food.x + ',' + food.y) && attempts < 800);
  }

  function startGame() {
    if (over) {
      resetGame();
    }
    if (started && !paused) return;
    if (!started) {
      started = true;
      startTime = Date.now();
      pausedTotal = 0;
    }
    if (paused) {
      pausedTotal += Date.now() - pauseAt;
      paused = false;
    }
    overlay.classList.add('hidden');
    paintHud();
    schedule();
    draw();
  }

  function schedule() {
    if (timer) clearInterval(timer);
    timer = setInterval(tick, interval());
    lastTickAt = Date.now();
  }

  function tick() {
    if (!started || paused || over) return;
    if (nextDirection.x !== -direction.x || nextDirection.y !== -direction.y) {
      direction = nextDirection;
    }
    const head = snake[0];
    const next = { x: head.x + direction.x, y: head.y + direction.y };

    if (next.x < 0 || next.x >= SIZE || next.y < 0 || next.y >= SIZE) {
      gameOver('撞到墙了');
      return;
    }
    for (let i = 1; i < snake.length; i++) {
      if (snake[i].x === next.x && snake[i].y === next.y) {
        gameOver('咬到自己了');
        return;
      }
    }

    snake.unshift(next);
    if (next.x === food.x && next.y === food.y) {
      score += 10;
      apples += 1;
      placeFood();
      schedule();
    } else {
      snake.pop();
    }
    paintHud();
    draw();
    if (score >= 0 && apples > 0 && apples % 4 === 0) {
      // speed level changes are handled in schedule and HUD
    }
  }

  function gameOver(reason) {
    if (over) return;
    const finalMs = elapsed();
    over = true;
    endedMs = finalMs;
    if (timer) clearInterval(timer);
    timer = null;
    paintHud();
    draw();
    resultTitle.textContent = '游戏结束';
    resultTitle.className = 'loss';
    resultSub.textContent = reason + ' · 得分 ' + score + ' · 长度 ' + snake.length + ' · 用时 ' + fmtDuration(endedMs);
    startButtonState(false);
    overlay.classList.remove('hidden');
  }

  function togglePause() {
    if (!started || over) return;
    if (paused) {
      pausedTotal += Date.now() - pauseAt;
      paused = false;
      schedule();
      paintHud();
      draw();
    } else {
      paused = true;
      pauseAt = Date.now();
      if (timer) clearInterval(timer);
      timer = null;
      paintHud();
      draw();
    }
  }

  function setDirection(name) {
    const map = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };
    const next = map[name];
    if (!next) return;
    if (!started) startGame();
    if (next.x === -direction.x && next.y === -direction.y) return;
    if (next.x === direction.x && next.y === direction.y) return;
    nextDirection = next;
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    cell = width / SIZE;
    ctx2.clearRect(0, 0, width, height);
    const bg = ctx2.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#fbf6ea');
    bg.addColorStop(1, '#f3ecdd');
    ctx2.fillStyle = bg;
    roundRect(ctx2, 0, 0, width, height, 10);
    ctx2.fill();

    ctx2.fillStyle = 'rgba(154,133,98,0.16)';
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        ctx2.beginPath();
        ctx2.arc(x * cell + cell / 2, y * cell + cell / 2, Math.max(0.7, cell * 0.035), 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    ctx2.fillStyle = '#b05430';
    ctx2.beginPath();
    ctx2.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell * 0.34, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.fillStyle = '#7a3a25';
    ctx2.beginPath();
    ctx2.arc(food.x * cell + cell * 0.42, food.y * cell + cell * 0.42, cell * 0.07, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.strokeStyle = '#2d6a4f';
    ctx2.lineWidth = Math.max(1.5, cell * 0.07);
    ctx2.beginPath();
    ctx2.moveTo(food.x * cell + cell * 0.55, food.y * cell + cell * 0.18);
    ctx2.quadraticCurveTo(food.x * cell + cell * 0.7, food.y * cell + cell * 0.02, food.x * cell + cell * 0.82, food.y * cell + cell * 0.12);
    ctx2.stroke();

    for (let i = snake.length - 1; i >= 0; i--) {
      const part = snake[i];
      const x = part.x * cell;
      const y = part.y * cell;
      const pad = cell * 0.09;
      const radius = cell * 0.25;
      const gradient = ctx2.createLinearGradient(x, y, x + cell, y + cell);
      if (i === 0) {
        gradient.addColorStop(0, '#377a5d');
        gradient.addColorStop(1, '#235640');
      } else {
        gradient.addColorStop(0, '#49876a');
        gradient.addColorStop(1, '#2c6048');
      }
      ctx2.fillStyle = gradient;
      roundRect(ctx2, x + pad, y + pad, cell - pad * 2, cell - pad * 2, radius);
      ctx2.fill();
    }

    const head = snake[0];
    if (head) {
      const hx = head.x * cell + cell / 2;
      const hy = head.y * cell + cell / 2;
      const eyeOffset = cell * 0.18;
      const perp = { x: -direction.y, y: direction.x };
      const forward = { x: direction.x, y: direction.y };
      for (const sign of [-1, 1]) {
        const ex = hx + forward.x * cell * 0.16 + perp.x * eyeOffset * sign;
        const ey = hy + forward.y * cell * 0.16 + perp.y * eyeOffset * sign;
        ctx2.fillStyle = '#f8f2e4';
        ctx2.beginPath();
        ctx2.arc(ex, ey, cell * 0.1, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.fillStyle = '#22201c';
        ctx2.beginPath();
        ctx2.arc(ex + forward.x * cell * 0.03, ey + forward.y * cell * 0.03, cell * 0.045, 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    if (paused) {
      ctx2.fillStyle = 'rgba(245,242,234,0.75)';
      roundRect(ctx2, 0, 0, width, height, 10);
      ctx2.fill();
      ctx2.fillStyle = '#24211c';
      ctx2.font = '500 ' + Math.max(18, width * 0.045) + 'px Georgia, "Songti SC", serif';
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      ctx2.fillText('已暂停', width / 2, height / 2);
    }
  }

  function onKey(event) {
    const key = event.key.toLowerCase();
    if (key === ' ' || key === 'spacebar') {
      event.preventDefault();
      if (!started || over) {
        resetGame();
        startGame();
      } else {
        togglePause();
      }
      return;
    }
    const dirs = {
      arrowup: 'up', w: 'up',
      arrowdown: 'down', s: 'down',
      arrowleft: 'left', a: 'left',
      arrowright: 'right', d: 'right'
    };
    if (dirs[key]) {
      event.preventDefault();
      if (!started && !over) startGame();
      setDirection(dirs[key]);
    }
  }

  function onClick(event) {
    if (event.target.closest('[data-sn-start]')) {
      if (over || (started && !paused)) resetGame();
      startGame();
      return;
    }
    if (event.target.closest('[data-sn-pause]')) {
      togglePause();
      return;
    }
    const dirButton = event.target.closest('[data-dir]');
    if (dirButton) {
      if (!started && !over) startGame();
      setDirection(dirButton.dataset.dir);
    }
  }

  function resize() {
    const holder = root.querySelector('.board-holder');
    if (!holder) return;
    const maxByHeight = Math.max(300, window.innerHeight - 300);
    const width = Math.floor(Math.max(260, Math.min(holder.clientWidth, 520, maxByHeight)));
    const setup = setupCanvas(canvas, width, width);
    gfx = setup;
    cell = width / SIZE;
    draw();
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', resize);
  resize();
  resetGame();

  return function () {
    if (timer) clearInterval(timer);
    root.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', resize);
  };
}
