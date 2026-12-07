import { fmtDuration } from '../util.js';
import { setupCanvas, roundRect } from '../canvas.js';

const COLS = 10;
const ROWS = 20;
const PIECES = {
  I: { color: '#4d8ea6', matrix: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]] },
  O: { color: '#b58a34', matrix: [[1, 1], [1, 1]] },
  T: { color: '#7d5a9e', matrix: [[0, 1, 0], [1, 1, 1], [0, 0, 0]] },
  S: { color: '#4f8a63', matrix: [[0, 1, 1], [1, 1, 0], [0, 0, 0]] },
  Z: { color: '#b25a45', matrix: [[1, 1, 0], [0, 1, 1], [0, 0, 0]] },
  J: { color: '#466d9c', matrix: [[1, 0, 0], [1, 1, 1], [0, 0, 0]] },
  L: { color: '#b27a3c', matrix: [[0, 0, 1], [1, 1, 1], [0, 0, 0]] }
};
const TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
const LINE_SCORES = [0, 100, 300, 500, 800];

function rotateMatrix(matrix, clockwise) {
  const size = matrix.length;
  const out = [];
  for (let y = 0; y < size; y++) {
    out.push([]);
    for (let x = 0; x < size; x++) {
      if (clockwise) out[y].push(matrix[size - 1 - x][y]);
      else out[y].push(matrix[x][size - 1 - y]);
    }
  }
  return out;
}

export function mount(root, ctx) {
  let canvas = null;
  let nextCanvas = null;
  let holdCanvas = null;
  let gfx = null;
  let nextGfx = null;
  let holdGfx = null;
  let cell = 24;
  let board = [];
  function emptyBoard() { const rows = []; for (let y = 0; y < ROWS; y++) rows.push(new Array(COLS).fill(null)); return rows; }
  let current = null;
  let queue = [];
  let bag = [];
  let held = null;
  let canHold = true;
  let score = 0;
  let lines = 0;
  let level = 1;
  let combo = 0;
  let started = false;
  let paused = false;
  let over = false;
  let timer = null;
  let startTime = 0;
  let pauseAt = 0;
  let pausedTotal = 0;
  let endedMs = 0;

  root.innerHTML =
    '<div class="game-page" data-game="tetris">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">TETRIS</span>' +
            '<h1>俄罗斯方块</h1>' +
            '<p class="sub">堆叠方块并消行。每消 10 行提升一个等级，下落速度也会变快。</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">得分 <strong id="tt-score">0</strong></span>' +
            '<span class="hud-item">消行 <strong id="tt-lines">0</strong></span>' +
            '<span class="hud-item">等级 <strong id="tt-level">1</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="tt-status">等待开始</span>' +
            '<button type="button" class="btn primary sm hud-start" data-tt-start>开始游戏</button>' +
          '</div>' +
          '<div class="board-holder" style="max-width:380px"><canvas id="tt-canvas" aria-label="俄罗斯方块棋盘"></canvas></div>' +
          '<div class="overlay" id="tt-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">TETRIS</div>' +
              '<h2 id="tt-result">准备好了吗</h2>' +
              '<p id="tt-result-sub">方向键移动，空格直接落下，C 暂存方块。消行得分，连击有额外奖励。</p>' +
                            '<div class="overlay-actions">' +
                '<button type="button" class="btn primary" data-tt-start>开始游戏</button>' +
                '<a class="btn ghost" href="#/">返回大厅</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>本局</h3>' +
            '<div class="score-display"><span id="tt-score-big">0</span><small>分</small></div>' +
            '<div class="game-actions" style="margin-top:12px">' +
              '<button type="button" class="btn primary full" data-tt-start>开始 / 重开</button>' +
              '<button type="button" class="btn ghost full" data-tt-pause>暂停</button>' +
            '</div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>出块</h3>' +
            '<div class="next-box" style="flex-direction:column;align-items:stretch;gap:8px;border:0;background:transparent;padding:0">' +
              '<div class="next-box"><canvas id="tt-next" aria-label="接下来的方块"></canvas><div class="next-meta"><b>接下来</b>三个方块</div></div>' +
              '<div class="next-box"><canvas id="tt-hold" aria-label="暂存方块"></canvas><div class="next-meta"><b>暂存</b>按 C 交换</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>操作</h3>' +
            '<p class="hint" style="margin-top:0"><b>← →</b> 移动 · <b>↓</b> 加速 · <b>↑ / X</b> 旋转 · <b>Z</b> 反向旋转 · <b>空格</b> 直落 · <b>C</b> 暂存 · <b>P</b> 暂停</p>' +
            '<div class="touch-pad tetris-pad">' +
              '<button type="button" data-tt-action="left" aria-label="左移">←</button>' +
              '<button type="button" data-tt-action="right" aria-label="右移">→</button>' +
              '<button type="button" data-tt-action="down" aria-label="下移">↓</button>' +
              '<button type="button" data-tt-action="rotate" aria-label="旋转">↻</button>' +
              '<button type="button" data-tt-action="drop" aria-label="直落">⤓</button>' +
              '<button type="button" data-tt-action="hold" aria-label="暂存">C</button>' +
            '</div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#tt-canvas');
  nextCanvas = root.querySelector('#tt-next');
  holdCanvas = root.querySelector('#tt-hold');
  const overlay = root.querySelector('#tt-overlay');
  const resultTitle = root.querySelector('#tt-result');
  const resultSub = root.querySelector('#tt-result-sub');
  const scoreEl = root.querySelector('#tt-score');
  const scoreBig = root.querySelector('#tt-score-big');
  const linesEl = root.querySelector('#tt-lines');
  const levelEl = root.querySelector('#tt-level');
  const statusEl = root.querySelector('#tt-status');
  const pauseButton = root.querySelector('[data-tt-pause]');
  const hudStart = root.querySelector('.hud-start');

  function speedMs() {
    return Math.max(90, 820 - (level - 1) * 72);
  }

  function elapsed() {
    if (!started) return 0;
    if (over) return endedMs;
    let value = Date.now() - startTime - pausedTotal;
    if (paused) value -= Date.now() - pauseAt;
    return Math.max(0, value);
  }

  function refillBag() {
    bag = TYPES.slice();
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = bag[i];
      bag[i] = bag[j];
      bag[j] = tmp;
    }
  }

  function nextType() {
    if (!bag.length) refillBag();
    return bag.pop();
  }

  function makePiece(type) {
    const definition = PIECES[type];
    const matrix = definition.matrix.map(function (row) { return row.slice(); });
    return {
      type: type,
      color: definition.color,
      matrix: matrix,
      x: Math.floor((COLS - matrix[0].length) / 2),
      y: 0
    };
  }

  function collides(matrix, x, y) {
    for (let row = 0; row < matrix.length; row++) {
      for (let col = 0; col < matrix[row].length; col++) {
        if (!matrix[row][col]) continue;
        const bx = x + col;
        const by = y + row;
        if (bx < 0 || bx >= COLS || by >= ROWS) return true;
        if (by >= 0 && board[by][bx]) return true;
      }
    }
    return false;
  }

  function spawn() {
    while (queue.length < 3) queue.push(nextType());
    const type = queue.shift();
    queue.push(nextType());
    current = makePiece(type);
    if (collides(current.matrix, current.x, current.y)) {
      gameOver('方块堆到了顶');
      return false;
    }
    drawNext();
    return true;
  }

  function resetGame() {
    if (timer) clearInterval(timer);
    timer = null;
    board = emptyBoard();
    queue = [];
    bag = [];
    held = null;
    canHold = true;
    score = 0;
    lines = 0;
    level = 1;
    combo = 0;
    started = false;
    paused = false;
    over = false;
    startTime = 0;
    pausedTotal = 0;
    endedMs = 0;
    current = null;
    paintHud();
    draw();
    drawNext();
    drawHold();
    overlay.classList.add('hidden');
    resultTitle.textContent = '准备好了吗';
    resultTitle.className = '';
    resultSub.textContent = '方向键移动，空格直接落下，C 暂存方块。消行得分，连击有额外奖励。';
    const startBtn = overlay.querySelector('.overlay-actions .btn');
    if (startBtn) startBtn.textContent = '开始游戏';
  }

  function startGame() {
    if (over) resetGame();
    if (started && !paused) return;
    if (paused) {
      pausedTotal += Date.now() - pauseAt;
      paused = false;
      pausedTotal = Math.max(0, pausedTotal);
      overlay.classList.add('hidden');
      paintHud();
      schedule();
      draw();
      return;
    }
    started = true;
    startTime = Date.now();
    pausedTotal = 0;
    startTime = Date.now();
    overlay.classList.add('hidden');
    spawn();
    paintHud();
    schedule();
    draw();
    drawNext();
  }

  function schedule() {
    if (timer) clearInterval(timer);
    timer = setInterval(step, speedMs());
  }

  function step() {
    if (!started || paused || over || !current) return;
    if (!collides(current.matrix, current.x, current.y + 1)) {
      current.y += 1;
      draw();
    } else {
      lock();
    }
  }

  function move(dx) {
    if (!started || paused || over || !current) return;
    if (!collides(current.matrix, current.x + dx, current.y)) {
      current.x += dx;
      draw();
    }
  }

  function rotate(clockwise) {
    if (!started || paused || over || !current) return;
    const rotated = rotateMatrix(current.matrix, clockwise);
    const kicks = [0, -1, 1, -2, 2];
    for (const kick of kicks) {
      if (!collides(rotated, current.x + kick, current.y)) {
        current.matrix = rotated;
        current.x += kick;
        draw();
        return;
      }
    }
  }

  function softDrop() {
    if (!started || paused || over || !current) return;
    if (!collides(current.matrix, current.x, current.y + 1)) {
      current.y += 1;
      score += 1;
      paintHud();
      draw();
    } else {
      lock();
    }
  }

  function hardDrop() {
    if (!started || paused || over || !current) return;
    let distance = 0;
    while (!collides(current.matrix, current.x, current.y + 1)) {
      current.y += 1;
      distance += 1;
    }
    score += distance * 2;
    paintHud();
    draw();
    lock();
  }

  function ghostY() {
    if (!current) return 0;
    let y = current.y;
    while (!collides(current.matrix, current.x, y + 1)) y += 1;
    return y;
  }

  function lock() {
    if (!current) return;
    for (let row = 0; row < current.matrix.length; row++) {
      for (let col = 0; col < current.matrix[row].length; col++) {
        if (!current.matrix[row][col]) continue;
        const by = current.y + row;
        const bx = current.x + col;
        if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) board[by][bx] = current.color;
      }
    }
    clearLines();
    canHold = true;
    current = null;
    if (!over) {
      spawn();
      paintHud();
      draw();
      drawNext();
      drawHold();
    }
  }

  function clearLines() {
    let cleared = 0;
    for (let y = ROWS - 1; y >= 0; y--) {
      let full = true;
      for (let x = 0; x < COLS; x++) {
        if (!board[y][x]) {
          full = false;
          break;
        }
      }
      if (full) {
        board.splice(y, 1);
        board.unshift(new Array(COLS).fill(null));
        cleared += 1;
        y += 1;
      }
    }
    if (cleared > 0) {
      const base = LINE_SCORES[cleared] || 800;
      score += base * level;
      if (combo > 0) score += 50 * combo * level;
      combo += 1;
      lines += cleared;
      const newLevel = 1 + Math.floor(lines / 10);
      if (newLevel !== level) {
        level = newLevel;
        if (timer) schedule();
      }
    } else {
      combo = 0;
    }
    paintHud();
  }

  function holdPiece() {
    if (!started || paused || over || !current || !canHold) return;
    const currentType = current.type;
    if (held) {
      const nextTypeValue = held;
      held = currentType;
      current = makePiece(nextTypeValue);
    } else {
      held = currentType;
      while (queue.length < 3) queue.push(nextType());
      const type = queue.shift();
      queue.push(nextType());
      current = makePiece(type);
    }
    canHold = false;
    if (collides(current.matrix, current.x, current.y)) {
      gameOver('方块堆到了顶');
      return;
    }
    paintHud();
    draw();
    drawNext();
    drawHold();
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
    resultTitle.textContent = '本局结束';
    resultTitle.className = 'loss';
    resultSub.textContent = '得分 ' + score.toLocaleString('zh-CN') + ' · 消行 ' + lines + ' · 等级 ' + level + ' · 用时 ' + fmtDuration(endedMs) + (reason ? ' · ' + reason : '');
    const startBtn = overlay.querySelector('.overlay-actions .btn');
    if (startBtn) startBtn.textContent = '再来一局';
    overlay.classList.remove('hidden');
  }

  function togglePause() {
    if (!started || over) return;
    if (paused) {
      pausedTotal += Date.now() - pauseAt;
      paused = false;
      paintHud();
      schedule();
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

  function paintHud() {
    scoreEl.textContent = score.toLocaleString('zh-CN');
    scoreBig.textContent = score.toLocaleString('zh-CN');
    linesEl.textContent = String(lines);
    levelEl.textContent = String(level);
    statusEl.textContent = over ? '已结束' : paused ? '已暂停' : started ? '进行中' : '等待开始';
    if (pauseButton) pauseButton.textContent = paused ? '继续' : '暂停';
    if (hudStart) hudStart.textContent = over ? '再来一局' : paused ? '继续' : started ? '重新开始' : '开始游戏';
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    cell = width / COLS;
    ctx2.clearRect(0, 0, width, height);
    const bg = ctx2.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#fbf6eb');
    bg.addColorStop(1, '#f3ebdb');
    ctx2.fillStyle = bg;
    roundRect(ctx2, 0, 0, width, height, 8);
    ctx2.fill();

    ctx2.strokeStyle = 'rgba(160,140,105,0.14)';
    ctx2.lineWidth = 1;
    for (let x = 1; x < COLS; x++) {
      ctx2.beginPath();
      ctx2.moveTo(x * cell, 0);
      ctx2.lineTo(x * cell, height);
      ctx2.stroke();
    }
    for (let y = 1; y < ROWS; y++) {
      ctx2.beginPath();
      ctx2.moveTo(0, y * cell);
      ctx2.lineTo(width, y * cell);
      ctx2.stroke();
    }

    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (!board[y][x]) continue;
        drawBlock(ctx2, x, y, board[y][x], 1);
      }
    }

    if (current) {
      const gy = ghostY();
      if (gy !== current.y) {
        for (let row = 0; row < current.matrix.length; row++) {
          for (let col = 0; col < current.matrix[row].length; col++) {
            if (!current.matrix[row][col]) continue;
            const bx = current.x + col;
            const by = gy + row;
            if (by < 0) continue;
            ctx2.strokeStyle = current.color;
            ctx2.globalAlpha = 0.35;
            ctx2.lineWidth = 1.5;
            roundRect(ctx2, bx * cell + 2, by * cell + 2, cell - 4, cell - 4, Math.max(2, cell * 0.12));
            ctx2.stroke();
            ctx2.globalAlpha = 1;
          }
        }
      }
      for (let row = 0; row < current.matrix.length; row++) {
        for (let col = 0; col < current.matrix[row].length; col++) {
          if (!current.matrix[row][col]) continue;
          drawBlock(ctx2, current.x + col, current.y + row, current.color, 1);
        }
      }
    }

    if (paused) {
      ctx2.fillStyle = 'rgba(245,242,234,0.78)';
      roundRect(ctx2, 0, 0, width, height, 8);
      ctx2.fill();
      ctx2.fillStyle = '#24211c';
      ctx2.font = '500 22px Georgia, "Songti SC", serif';
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      ctx2.fillText('已暂停', width / 2, height / 2);
    }
  }

  function drawBlock(ctx2, x, y, color, alpha) {
    if (y < 0) return;
    const pad = Math.max(1, cell * 0.06);
    ctx2.globalAlpha = alpha === undefined ? 1 : alpha;
    ctx2.fillStyle = color;
    roundRect(ctx2, x * cell + pad, y * cell + pad, cell - pad * 2, cell - pad * 2, Math.max(2, cell * 0.14));
    ctx2.fill();
    ctx2.fillStyle = 'rgba(255,255,255,0.28)';
    roundRect(ctx2, x * cell + pad + 2, y * cell + pad + 2, cell * 0.32, Math.max(1.5, cell * 0.08), 2);
    ctx2.fill();
    ctx2.globalAlpha = 1;
  }

  function drawMini(canvasEl, pieces) {
    const width = 92;
    const height = pieces.length > 2 ? 188 : 62;
    const setup = setupCanvas(canvasEl, width, height);
    const ctx2 = setup.ctx;
    ctx2.clearRect(0, 0, width, height);
    const slot = height / Math.max(1, pieces.length);
    for (let i = 0; i < pieces.length; i++) {
      const type = pieces[i];
      if (!type) continue;
      const matrix = PIECES[type].matrix;
      const color = PIECES[type].color;
      let minX = 99;
      let maxX = -1;
      let minY = 99;
      let maxY = -1;
      for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
          if (!matrix[y][x]) continue;
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
      if (maxX < 0) continue;
      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      const size = Math.min(14, (width * 0.55) / Math.max(bw, 1), (slot - 12) / Math.max(bh, 1));
      const ox = (width - bw * size) / 2;
      const oy = i * slot + (slot - bh * size) / 2;
      for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
          if (!matrix[y][x]) continue;
          const px = ox + (x - minX) * size;
          const py = oy + (y - minY) * size;
          ctx2.fillStyle = color;
          roundRect(ctx2, px + 1, py + 1, size - 2, size - 2, 2.5);
          ctx2.fill();
          ctx2.fillStyle = 'rgba(255,255,255,0.25)';
          roundRect(ctx2, px + 2, py + 2, size * 0.35, 2, 1);
          ctx2.fill();
        }
      }
    }
  }

  function drawNext() {
    drawMini(nextCanvas, queue.slice(0, 3));
  }

  function drawHold() {
    drawMini(holdCanvas, held ? [held] : []);
  }

  function resize() {
    const holder = root.querySelector('.board-holder');
    if (!holder) return;
    const maxByHeight = Math.max(300, window.innerHeight - 300);
    const width = Math.floor(Math.max(220, Math.min(holder.clientWidth, 300, maxByHeight / 2)));
    gfx = setupCanvas(canvas, width, width * 2);
    cell = width / COLS;
    draw();
    drawNext();
    drawHold();
  }

  function handleKey(event) {
    const key = event.key;
    const lower = key.toLowerCase();
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].indexOf(lower) >= 0) event.preventDefault();
    if (!started || over) {
      if (lower === ' ' && !over) startGame();
      return;
    }
    if (lower === 'p') {
      togglePause();
      return;
    }
    if (paused) return;
    if (key === 'ArrowLeft' || lower === 'a') move(-1);
    else if (key === 'ArrowRight' || lower === 'd') move(1);
    else if (key === 'ArrowDown' || lower === 's') softDrop();
    else if (key === 'ArrowUp' || lower === 'x') rotate(true);
    else if (lower === 'z') rotate(false);
    else if (lower === ' ') hardDrop();
    else if (lower === 'c') holdPiece();
  }

  function onClick(event) {
    if (event.target.closest('[data-tt-start]')) {
      if (over || (started && !paused)) resetGame();
      startGame();
      return;
    }
    if (event.target.closest('[data-tt-pause]')) {
      togglePause();
      return;
    }
    const action = event.target.closest('[data-tt-action]');
    if (!action) return;
    const value = action.dataset.ttAction;
    if (value === 'left') move(-1);
    else if (value === 'right') move(1);
    else if (value === 'down') softDrop();
    else if (value === 'rotate') rotate(true);
    else if (value === 'drop') hardDrop();
    else if (value === 'hold') holdPiece();
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', handleKey);
  window.addEventListener('resize', resize);
  resetGame();
  resize();

  return function () {
    if (timer) clearInterval(timer);
    root.removeEventListener('click', onClick);
    document.removeEventListener('keydown', handleKey);
    window.removeEventListener('resize', resize);
  };
}
