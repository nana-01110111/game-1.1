import { fmtDuration } from '../util.js';
import { setupCanvas, pointerPoint, roundRect } from '../canvas.js';

const DIFFICULTIES = {
  easy: { name: '初级', cols: 9, rows: 9, mines: 10 },
  medium: { name: '中级', cols: 16, rows: 16, mines: 40 },
  hard: { name: '高级', cols: 30, rows: 16, mines: 99 }
};

const NUMBER_COLORS = ['', '#3b6ea8', '#2d6a4f', '#b05430', '#6a4c93', '#8a5a2b', '#2b7a78', '#2b2a26', '#766d5e'];

export function mount(root, ctx) {
  let difficulty = 'easy';
  let cols = 9;
  let rows = 9;
  let mineCount = 10;
  let board = [];
  let started = false;
  let over = false;
  let won = false;
  let startedAt = 0;
  let endedAt = 0;
  let timerId = null;
  let canvas = null;
  let gfx = null;
  let cellSize = 30;
  let hoverIndex = -1;
  let longPressTimer = null;
  let longPressFired = false;
  let suppressContextMenu = false;
  let pointerStart = null;
  let disposed = false;

  root.innerHTML =
    '<div class="game-page" data-game="minesweeper">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">MINESWEEPER</span>' +
            '<h1>扫雷</h1>' +
            '<p class="sub">翻开所有安全方格。第一次点击永远安全，数字代表周围的地雷数量。</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">剩余地雷 <strong id="ms-mines">10</strong></span>' +
            '<span class="hud-item">用时 <strong id="ms-time">00:00</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="ms-status">等待开始</span>' +
          '</div>' +
          '<div class="board-holder"><canvas id="ms-canvas" class="pointer" aria-label="扫雷棋盘"></canvas></div>' +
          '<div class="overlay hidden" id="ms-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">MINESWEEPER</div>' +
              '<h2 id="ms-result">清场成功</h2>' +
              '<p id="ms-result-sub"></p>' +
                            '<div class="overlay-actions">' +
                '<button type="button" class="btn primary" data-ms-restart>再来一局</button>' +
                '<a class="btn ghost" href="#/">返回大厅</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>难度</h3>' +
            '<div class="segmented" id="ms-difficulty">' +
              '<button type="button" data-diff="easy" class="active">初级 9×9</button>' +
              '<button type="button" data-diff="medium">中级 16×16</button>' +
              '<button type="button" data-diff="hard">高级 30×16</button>' +
            '</div>' +
            '<div class="game-actions"><button type="button" class="btn primary full" data-ms-restart>重新开始</button></div>' +
            '<p class="hint"><b>左键</b> 翻开方格，<b>右键</b> 插旗；触屏可<b>长按</b>插旗。第一次点击的 3×3 区域不会出现地雷。</p>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>本局成绩</h3>' +
            '<div class="score-display"><span id="ms-score">0</span><small>分</small></div>' +
            '<p class="hint" style="margin-top:10px">得分 = 格子数 × 地雷数 × 100 ÷ 用时（秒）。清场越快，分数越高，只有完成整盘才会结算。</p>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#ms-canvas');
  const overlay = root.querySelector('#ms-overlay');
  const statusEl = root.querySelector('#ms-status');
  const timeEl = root.querySelector('#ms-time');
  const minesEl = root.querySelector('#ms-mines');
  const scoreEl = root.querySelector('#ms-score');

  function config() {
    return DIFFICULTIES[difficulty];
  }

  function elapsed() {
    if (!started) return 0;
    if (over) return endedAt - startedAt;
    return Date.now() - startedAt;
  }

  function liveScore() {
    const cfg = config();
    const seconds = Math.max(1, elapsed() / 1000);
    if (!started) return 0;
    return Math.round((cfg.cols * cfg.rows * cfg.mines * 100) / seconds);
  }

  function paintHud() {
    const ms = elapsed();
    timeEl.textContent = fmtDuration(ms);
    scoreEl.textContent = started ? liveScore().toLocaleString('zh-CN') : '0';
    minesEl.textContent = String(Math.max(0, mineCount - countFlags()));
    if (over) {
      statusEl.textContent = won ? '已清场' : '触雷了';
    } else if (started) {
      statusEl.textContent = '进行中';
    } else {
      statusEl.textContent = '等待开始';
    }
  }

  function countFlags() {
    let count = 0;
    for (const cell of board) if (cell.flagged) count += 1;
    return count;
  }

  function neighbors(index) {
    const row = Math.floor(index / cols);
    const col = index % cols;
    const out = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const r = row + dr;
        const c = col + dc;
        if (r >= 0 && r < rows && c >= 0 && c < cols) out.push(r * cols + c);
      }
    }
    return out;
  }

  function resetBoard() {
    const cfg = config();
    cols = cfg.cols;
    rows = cfg.rows;
    mineCount = cfg.mines;
    board = [];
    for (let i = 0; i < cols * rows; i++) {
      board.push({ mine: false, revealed: false, flagged: false, adjacent: 0 });
    }
    started = false;
    over = false;
    won = false;
    startedAt = 0;
    endedAt = 0;
    hoverIndex = -1;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    overlay.classList.add('hidden');
    statusEl.textContent = '等待开始';
    timeEl.textContent = '00:00';
    minesEl.textContent = String(mineCount);
    scoreEl.textContent = '0';
    paintHud();
    resizeCanvas();
  }

  function generateMines(safeIndex) {
    const excluded = new Set([safeIndex].concat(neighbors(safeIndex)));
    const spots = [];
    for (let i = 0; i < cols * rows; i++) if (!excluded.has(i)) spots.push(i);
    for (let i = spots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = spots[i];
      spots[i] = spots[j];
      spots[j] = tmp;
    }
    const chosen = spots.slice(0, mineCount);
    for (const index of chosen) board[index].mine = true;
    for (let i = 0; i < board.length; i++) {
      if (board[i].mine) continue;
      let count = 0;
      for (const n of neighbors(i)) if (board[n].mine) count += 1;
      board[i].adjacent = count;
    }
  }

  function startClock() {
    started = true;
    startedAt = Date.now();
    paintHud();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (over) return;
      paintHud();
      draw();
    }, 250);
  }

  function reveal(index) {
    if (over || !board[index] || board[index].flagged || board[index].revealed) return;
    if (!started) {
      generateMines(index);
      startClock();
    }
    const stack = [index];
    while (stack.length) {
      const at = stack.pop();
      const cell = board[at];
      if (!cell || cell.revealed || cell.flagged) continue;
      cell.revealed = true;
      if (cell.mine) {
        lose();
        return;
      }
      if (cell.adjacent === 0) {
        for (const n of neighbors(at)) {
          if (!board[n].revealed && !board[n].flagged && !board[n].mine) stack.push(n);
        }
      }
    }
    draw();
    checkWin();
  }

  function toggleFlag(index) {
    if (over || !board[index] || board[index].revealed) return;
    board[index].flagged = !board[index].flagged;
    paintHud();
    draw();
  }

  function lose() {
    over = true;
    won = false;
    endedAt = Date.now();
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    for (const cell of board) {
      if (cell.mine) cell.revealed = true;
    }
    paintHud();
    draw();
    showResult(false, endedAt - startedAt);
  }

  function checkWin() {
    let revealedSafe = 0;
    for (const cell of board) if (cell.revealed && !cell.mine) revealedSafe += 1;
    if (revealedSafe === cols * rows - mineCount) {
      over = true;
      won = true;
      endedAt = Date.now();
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      for (const cell of board) if (cell.mine) cell.flagged = true;
      paintHud();
      draw();
      showResult(true, endedAt - startedAt);
    }
  }

  function showResult(didWin, timeMs) {
    const score = liveScore();
    const resultTitle = root.querySelector('#ms-result');
    const resultSub = root.querySelector('#ms-result-sub');
    resultTitle.textContent = didWin ? '清场成功' : '踩到地雷了';
    resultTitle.className = didWin ? 'win' : 'loss';
    resultSub.textContent = didWin
      ? '用时 ' + fmtDuration(timeMs) + '，本次得分 ' + score.toLocaleString('zh-CN')
      : '差一点就清场了。下一局，先记住数字和旗子的位置。';
    overlay.classList.remove('hidden');
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    cellSize = width / cols;
    ctx2.clearRect(0, 0, width, height);
    ctx2.fillStyle = '#ded5c6';
    roundRect(ctx2, 0, 0, width, height, 8);
    ctx2.fill();

    for (let index = 0; index < board.length; index++) {
      const cell = board[index];
      const row = Math.floor(index / cols);
      const col = index % cols;
      const x = col * cellSize;
      const y = row * cellSize;
      const pad = Math.max(1, cellSize * 0.045);
      const size = cellSize - pad * 2;

      if (!cell.revealed) {
        const isHover = hoverIndex === index;
        ctx2.fillStyle = cell.flagged ? '#d8cdbb' : isHover ? '#dcd3c4' : '#cec5b4';
        roundRect(ctx2, x + pad, y + pad, size, size, Math.max(2, cellSize * 0.1));
        ctx2.fill();
        ctx2.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        ctx2.moveTo(x + pad + 2, y + pad + size - 2);
        ctx2.lineTo(x + pad + 2, y + pad + 2);
        ctx2.lineTo(x + pad + size - 2, y + pad + 2);
        ctx2.stroke();
        if (cell.flagged) drawFlag(ctx2, x, y, cellSize);
      } else {
        ctx2.fillStyle = cell.mine ? '#c98d78' : '#f4eee2';
        ctx2.fillRect(x + pad, y + pad, size, size);
        if (cell.mine) {
          drawMine(ctx2, x, y, cellSize);
        } else if (cell.adjacent > 0) {
          ctx2.fillStyle = NUMBER_COLORS[cell.adjacent] || '#4d473d';
          ctx2.font = '700 ' + Math.floor(cellSize * 0.52) + 'px "Segoe UI", "Microsoft YaHei", sans-serif';
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'middle';
          ctx2.fillText(String(cell.adjacent), x + cellSize / 2, y + cellSize / 2 + 1);
        }
      }
    }
  }

  function drawFlag(ctx2, x, y, size) {
    const cx = x + size * 0.5;
    const cy = y + size * 0.54;
    ctx2.strokeStyle = '#4a4033';
    ctx2.lineWidth = Math.max(1.4, size * 0.06);
    ctx2.beginPath();
    ctx2.moveTo(cx + size * 0.05, y + size * 0.24);
    ctx2.lineTo(cx + size * 0.05, y + size * 0.76);
    ctx2.stroke();
    ctx2.fillStyle = '#b05430';
    ctx2.beginPath();
    ctx2.moveTo(cx + size * 0.05, y + size * 0.26);
    ctx2.lineTo(cx - size * 0.28, y + size * 0.38);
    ctx2.lineTo(cx + size * 0.05, y + size * 0.5);
    ctx2.closePath();
    ctx2.fill();
    ctx2.strokeStyle = '#4a4033';
    ctx2.beginPath();
    ctx2.moveTo(cx - size * 0.2, y + size * 0.78);
    ctx2.lineTo(cx + size * 0.24, y + size * 0.78);
    ctx2.stroke();
  }

  function drawMine(ctx2, x, y, size) {
    const cx = x + size / 2;
    const cy = y + size / 2;
    const r = size * 0.24;
    ctx2.strokeStyle = '#3a332b';
    ctx2.lineWidth = Math.max(1, size * 0.045);
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI / 4) * i;
      ctx2.beginPath();
      ctx2.moveTo(cx + Math.cos(angle) * r * 0.7, cy + Math.sin(angle) * r * 0.7);
      ctx2.lineTo(cx + Math.cos(angle) * r * 1.65, cy + Math.sin(angle) * r * 1.65);
      ctx2.stroke();
    }
    ctx2.fillStyle = '#39332b';
    ctx2.beginPath();
    ctx2.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.fillStyle = 'rgba(255,255,255,0.5)';
    ctx2.beginPath();
    ctx2.arc(cx - r * 0.32, cy - r * 0.34, r * 0.22, 0, Math.PI * 2);
    ctx2.fill();
  }

  function resizeCanvas() {
    const holder = root.querySelector('.board-holder');
    if (!holder) return;
    const maxHeight = Math.max(260, window.innerHeight - 300);
    const aspectWidth = Math.floor(maxHeight * cols / rows);
    const maxSize = difficulty === 'hard' ? 700 : 540;
    const available = Math.max(240, Math.min(holder.clientWidth, maxSize, aspectWidth));
    const width = Math.floor(available);
    const cell = width / cols;
    const height = Math.round(cell * rows);
    const setup = setupCanvas(canvas, width, height);
    gfx = setup;
    cellSize = cell;
    draw();
  }

  function indexFromEvent(event) {
    if (!gfx) return -1;
    const point = pointerPoint(canvas, event);
    const col = Math.floor(point.x / cellSize);
    const row = Math.floor(point.y / cellSize);
    if (col < 0 || col >= cols || row < 0 || row >= rows) return -1;
    return row * cols + col;
  }

  function onPointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return;
    const index = indexFromEvent(event);
    if (index < 0) return;
    pointerStart = { x: event.clientX, y: event.clientY, index: index };
    longPressFired = false;
    suppressContextMenu = false;
    if (longPressTimer) clearTimeout(longPressTimer);
    longPressTimer = setTimeout(function () {
      longPressTimer = null;
      if (!pointerStart) return;
      longPressFired = true;
      suppressContextMenu = true;
      toggleFlag(pointerStart.index);
      if (navigator.vibrate) navigator.vibrate(20);
    }, 460);
  }

  function onPointerMove(event) {
    const index = indexFromEvent(event);
    if (index !== hoverIndex) {
      hoverIndex = index;
      draw();
    }
    if (pointerStart) {
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      if (Math.abs(dx) + Math.abs(dy) > 14 && longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    }
  }

  function onPointerUp(event) {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
    if (!pointerStart) return;
    const wasLong = longPressFired;
    pointerStart = null;
    longPressFired = false;
    if (wasLong) return;
    const index = indexFromEvent(event);
    if (index >= 0) reveal(index);
  }

  function onContextMenu(event) {
    event.preventDefault();
    if (suppressContextMenu) {
      suppressContextMenu = false;
      return;
    }
    const index = indexFromEvent(event);
    if (index >= 0) toggleFlag(index);
  }

  function onPointerLeave() {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
    pointerStart = null;
    hoverIndex = -1;
    draw();
  }

  function onClick(event) {
    const diffButton = event.target.closest('[data-diff]');
    if (diffButton) {
      if (diffButton.dataset.diff === difficulty) return;
      difficulty = diffButton.dataset.diff;
      for (const button of root.querySelectorAll('[data-diff]')) {
        button.classList.toggle('active', button.dataset.diff === difficulty);
      }
      resetBoard();
      return;
    }
    if (event.target.closest('[data-ms-restart]')) {
      resetBoard();
      return;
    }
  }

  root.addEventListener('click', onClick);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('resize', resizeCanvas);

  resetBoard();

  return function () {
    disposed = true;
    if (timerId) clearInterval(timerId);
    if (longPressTimer) clearTimeout(longPressTimer);
    root.removeEventListener('click', onClick);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('contextmenu', onContextMenu);
    window.removeEventListener('resize', resizeCanvas);
  };
}
