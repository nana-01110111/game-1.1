import { Xiangqi, xiangqiColor } from '../engines/xiangqi.js';
import { XiangqiAI } from '../engines/xiangqi-ai.js';
import { AI_LEVELS } from '../games-meta.js';
import { esc } from '../util.js';
import { setupCanvas, roundRect, clearCanvas, pointerPoint } from '../canvas.js';

const NAMES = {
  K: '帅', A: '仕', B: '相', N: '马', R: '车', C: '炮', P: '兵',
  k: '将', a: '士', b: '象', n: '馬', r: '車', c: '砲', p: '卒'
};
const REASONS = {
  checkmate: '将杀',
  stalemate: '困毙',
  fifty: '六十回合规则',
};

export function mount(root, ctx) {
  let game = new Xiangqi();
  game.over = false;
  let mode = 'ai';
  let aiLevel = 2;
  let aiTimer = null;
  let busy = false;
  let selected = -1;
  let legal = [];
  let hover = -1;
  let flipped = false;
  let canvas = null;
  let gfx = null;
  let geom = null;
  let disposed = false;

  root.innerHTML =
    '<div class="game-page" data-game="xiangqi">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">XIANGQI</span>' +
            '<h1>中国象棋</h1>' +
            '<p class="sub">楚河汉界，马腿象眼。红方先行，将死或困毙对方即胜。可人机对战，也可本地双人。</p>' +
          '</div>' +
          '<div class="mode-tabs" id="xiangqi-modes">' +
            '<button type="button" data-mode="ai" class="active">人机对战</button>' +
            '<button type="button" data-mode="local">本地双人</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">回合 <strong id="xq-count">0</strong></span>' +
            '<span class="hud-item">轮到 <strong id="xq-turn">红方</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="xq-mode-label">人机对战</span>' +
          '</div>' +
          '<div class="board-holder" style="max-width:560px"><canvas id="xq-canvas" class="pointer" aria-label="中国象棋棋盘"></canvas></div>' +
          '<div class="overlay hidden" id="xq-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">XIANGQI</div>' +
              '<h2 id="xq-result">红方胜</h2>' +
              '<p id="xq-result-sub"></p>' +
              '<div id="xq-extra"></div>' +
              '<div class="overlay-actions" id="xq-overlay-actions"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>对局</h3>' +
            '<div class="players" id="xq-players"></div>' +
            '<p class="status-line" id="xq-status">轮到你走棋。</p>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>操作</h3>' +
            '<div id="xq-controls"></div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>棋谱</h3>' +
            '<div class="move-list single-col" id="xq-moves"></div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#xq-canvas');
  const countEl = root.querySelector('#xq-count');
  const turnEl = root.querySelector('#xq-turn');
  const modeLabel = root.querySelector('#xq-mode-label');
  const playersEl = root.querySelector('#xq-players');
  const statusEl = root.querySelector('#xq-status');
  const controlsEl = root.querySelector('#xq-controls');
  const movesEl = root.querySelector('#xq-moves');
  const overlay = root.querySelector('#xq-overlay');
  const resultTitle = root.querySelector('#xq-result');
  const resultSub = root.querySelector('#xq-result-sub');
  const extraEl = root.querySelector('#xq-extra');
  const overlayActions = root.querySelector('#xq-overlay-actions');

  function sideName(color) {
    return color === 'r' ? '红方' : '黑方';
  }

  function canPlay() {
    if (game.over) return false;
    if (mode === 'ai') return !busy && game.turn === 'r';
    return true;
  }

  function playerRow(options) {
    return '<div class="player-row' + (options.active ? ' active' : '') + '">' +
      '<span class="player-dot ' + options.dot + '"></span>' +
      '<div class="player-main"><span class="player-name">' + options.name + '</span>' +
      '<span class="player-meta">' + options.meta + '</span></div>' +
      (options.tag ? '<span class="turn-indicator">' + esc(options.tag) + '</span>' : '') +
      '</div>';
  }

  function renderPlayers() {
    const active = !game.over;
    playersEl.innerHTML =
      playerRow({
        name: mode === 'ai' ? '你 <span class="muted" style="font-weight:400">红方</span>' : '红方',
        meta: mode === 'ai' ? '执红先行' : '先手',
        dot: 'red',
        active: active && game.turn === 'r',
        tag: active && game.turn === 'r' ? '走子' : ''
      }) +
      playerRow({
        name: mode === 'ai' ? '电脑 <span class="muted" style="font-weight:400">黑方</span>' : '黑方',
        meta: mode === 'ai' ? '等级 · ' + AI_LEVELS[aiLevel - 1].name : '后手',
        dot: 'black',
        active: active && game.turn === 'b',
        tag: active && game.turn === 'b' ? '走子' : ''
      });
  }

  function renderStatus() {
    if (game.over) {
      const status = game.status();
      statusEl.textContent = status.winner ? sideName(status.winner) + '获胜 · ' + (REASONS[status.reason] || '') : '和棋 · ' + (REASONS[status.reason] || '');
    } else if (busy) {
      statusEl.innerHTML = '电脑正在思考…';
    } else {
      const check = game.inCheck(game.turn);
      statusEl.innerHTML = (mode === 'ai' && game.turn === 'b' ? '电脑走棋。' : (mode === 'ai' ? '<strong>轮到你走棋。</strong>' : sideName(game.turn) + '走棋。')) +
        (check ? ' <strong>将军！</strong>' : '');
    }
  }

  function renderHud() {
    countEl.textContent = String(game.moveLog.length);
    modeLabel.textContent = mode === 'ai' ? '人机对战' : '本地双人';
    turnEl.textContent = game.over ? '—' : sideName(game.turn);
  }

  function renderMoves() {
    if (!game.moveLog.length) {
      movesEl.innerHTML = '<div class="moves-empty">还没有走子。</div>';
      return;
    }
    const list = game.moveLog.slice(-40);
    const offset = game.moveLog.length - list.length;
    movesEl.innerHTML = list.map(function (item, index) {
      return '<div class="move-item"><span class="move-no">' + (offset + index + 1) + '</span><span class="move-san">' + esc(item) + '</span></div>';
    }).join('');
    movesEl.scrollTop = movesEl.scrollHeight;
  }

  function renderControls() {
    if (mode === 'ai') {
      controlsEl.innerHTML =
        '<div class="field-inline"><span>电脑难度</span><span></span></div>' +
        '<div class="segmented">' + AI_LEVELS.map(function (item) {
          return '<button type="button" data-level="' + item.level + '" class="' + (item.level === aiLevel ? 'active' : '') + '">' + esc(item.name) + '</button>';
        }).join('') + '</div>' +
        '<div class="game-actions"><button type="button" class="btn primary full" data-restart>重新开始</button></div>' +
        '<p class="hint">你执红先行。' + esc(AI_LEVELS[aiLevel - 1].note) + '。</p>';
      return;
    }
    controlsEl.innerHTML =
      '<div class="game-actions"><button type="button" class="btn primary full" data-restart>重新开始</button></div>' +
      '<p class="hint">两位棋手共用这一块棋盘，红方先行。</p>';
  }

  function renderAll() {
    renderPlayers();
    renderStatus();
    renderHud();
    renderMoves();
    renderControls();
    draw();
  }

  function newGame() {
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
    busy = false;
    selected = -1;
    legal = [];
    hover = -1;
    game = new Xiangqi();
    game.over = false;
    flipped = false;
    overlay.classList.add('hidden');
    renderAll();
  }

  function reasonText(status) {
    return status ? (REASONS[status.reason] || status.reason || '') : '';
  }

  function finishLocal(status) {
    game.over = true;
    let title = '和棋';
    if (status.winner) {
      if (mode === 'ai') title = status.winner === 'r' ? '你赢了' : '电脑赢了';
      else title = sideName(status.winner) + '胜';
    }
    resultTitle.textContent = title;
    resultTitle.className = !status.winner ? '' : (mode === 'ai' && status.winner === 'b') ? 'loss' : 'win';
    resultSub.textContent = (status.winner ? sideName(status.winner) + '获胜' : '和棋') + ' · ' + reasonText(status) + ' · 共 ' + game.moveLog.length + ' 手';
    extraEl.innerHTML = '';
    overlayActions.innerHTML = '<button type="button" class="btn primary" data-restart>再来一局</button><a class="btn ghost" href="#/">返回大厅</a>';
    overlay.classList.remove('hidden');
    renderAll();
  }

  function playLocal(from, to) {
    const move = game.move(from, to);
    if (!move) return;
    selected = -1;
    legal = [];
    const status = game.status();
    game.over = status.over;
    renderAll();
    if (status.over) {
      finishLocal(status);
      return;
    }
    if (mode === 'ai' && game.turn === 'b') {
      busy = true;
      renderPlayers();
      renderStatus();
      if (aiTimer) clearTimeout(aiTimer);
      aiTimer = setTimeout(function () {
        aiTimer = null;
        if (disposed || mode !== 'ai' || game.over || game.turn !== 'b') {
          busy = false;
          return;
        }
        const ai = new XiangqiAI(aiLevel);
        const move2 = ai.chooseMove(game);
        busy = false;
        if (!move2) {
          renderAll();
          return;
        }
        game.move(move2.from, move2.to);
        const status2 = game.status();
        game.over = status2.over;
        renderAll();
        if (status2.over) finishLocal(status2);
      }, 260);
    }
  }

  function attemptMove(from, to) {
    const candidates = game.movesFrom(from).filter(function (move) { return move.to === to; });
    if (!candidates.length) return;
    playLocal(from, to);
  }

  function onSquare(index) {
    if (!canPlay()) return;
    if (selected >= 0) {
      const isLegal = legal.some(function (move) { return move.to === index; });
      if (isLegal) {
        attemptMove(selected, index);
        return;
      }
    }
    const piece = game.board[index];
    if (piece && xiangqiColor(piece) === game.turn) {
      selected = index;
      legal = game.movesFrom(index);
      draw();
    } else {
      selected = -1;
      legal = [];
      draw();
    }
  }

  function displayOf(index) {
    const row = Math.floor(index / 9);
    const col = index % 9;
    return { row: flipped ? 9 - row : row, col: flipped ? 8 - col : col };
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    clearCanvas(ctx2, width, height);
    const wood = ctx2.createLinearGradient(0, 0, width, height);
    wood.addColorStop(0, '#f0dcb8');
    wood.addColorStop(0.55, '#e8cfa4');
    wood.addColorStop(1, '#dfc190');
    ctx2.fillStyle = wood;
    roundRect(ctx2, 0, 0, width, height, 10);
    ctx2.fill();

    const marginX = width * 0.082;
    const step = (width - marginX * 2) / 8;
    const marginY = (height - step * 9) / 2;
    geom = { marginX: marginX, marginY: marginY, step: step, width: width, height: height };
    const x0 = marginX;
    const y0 = marginY;
    const x8 = x0 + step * 8;
    const y9 = y0 + step * 9;

    ctx2.strokeStyle = 'rgba(120,88,49,0.9)';
    ctx2.lineWidth = Math.max(1, width * 0.0022);
    for (let row = 0; row < 10; row++) {
      ctx2.beginPath();
      ctx2.moveTo(x0, y0 + row * step);
      ctx2.lineTo(x8, y0 + row * step);
      ctx2.stroke();
    }
    for (let col = 0; col < 9; col++) {
      if (col === 0 || col === 8) {
        ctx2.beginPath();
        ctx2.moveTo(x0 + col * step, y0);
        ctx2.lineTo(x0 + col * step, y9);
        ctx2.stroke();
      } else {
        ctx2.beginPath();
        ctx2.moveTo(x0 + col * step, y0);
        ctx2.lineTo(x0 + col * step, y0 + step * 4);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(x0 + col * step, y0 + step * 5);
        ctx2.lineTo(x0 + col * step, y9);
        ctx2.stroke();
      }
    }

    ctx2.strokeStyle = 'rgba(112,80,44,0.65)';
    ctx2.lineWidth = Math.max(1, width * 0.0018);
    ctx2.strokeRect(x0 - width * 0.012, y0 - width * 0.012, x8 - x0 + width * 0.024, y9 - y0 + width * 0.024);

    ctx2.beginPath();
    ctx2.moveTo(x0 + step * 3, y0);
    ctx2.lineTo(x0 + step * 5, y0 + step * 2);
    ctx2.moveTo(x0 + step * 5, y0);
    ctx2.lineTo(x0 + step * 3, y0 + step * 2);
    ctx2.moveTo(x0 + step * 3, y0 + step * 7);
    ctx2.lineTo(x0 + step * 5, y9);
    ctx2.moveTo(x0 + step * 5, y0 + step * 7);
    ctx2.lineTo(x0 + step * 3, y9);
    ctx2.stroke();

    ctx2.fillStyle = 'rgba(116,84,47,0.72)';
    ctx2.font = '500 ' + Math.max(14, step * 0.42) + 'px Georgia, "Songti SC", "STSong", "SimSun", serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText('楚  河', x0 + step * 1.9, y0 + step * 4.5);
    ctx2.fillText('漢  界', x0 + step * 6.1, y0 + step * 4.5);

    if (game.lastMove && game.lastMove.from !== undefined) {
      ctx2.fillStyle = 'rgba(201,164,74,0.3)';
      for (const square of [game.lastMove.from, game.lastMove.to]) {
        const display = displayOf(square);
        ctx2.fillRect(x0 + display.col * step - step * 0.42, y0 + display.row * step - step * 0.42, step * 0.84, step * 0.84);
      }
    }

    if (game.inCheck(game.turn)) {
      const king = game.kingIndex(game.turn);
      if (king >= 0) {
        const display = displayOf(king);
        ctx2.strokeStyle = 'rgba(176,60,38,0.9)';
        ctx2.lineWidth = Math.max(2, step * 0.06);
        ctx2.beginPath();
        ctx2.arc(x0 + display.col * step, y0 + display.row * step, step * 0.48, 0, Math.PI * 2);
        ctx2.stroke();
      }
    }

    if (selected >= 0) {
      const display = displayOf(selected);
      ctx2.strokeStyle = '#b4862f';
      ctx2.lineWidth = Math.max(2, step * 0.06);
      ctx2.beginPath();
      ctx2.arc(x0 + display.col * step, y0 + display.row * step, step * 0.47, 0, Math.PI * 2);
      ctx2.stroke();
    }

    for (const move of legal) {
      const display = displayOf(move.to);
      const cx = x0 + display.col * step;
      const cy = y0 + display.row * step;
      if (game.board[move.to]) {
        ctx2.strokeStyle = 'rgba(45,106,79,0.75)';
        ctx2.lineWidth = Math.max(2, step * 0.05);
        ctx2.beginPath();
        ctx2.arc(cx, cy, step * 0.44, 0, Math.PI * 2);
        ctx2.stroke();
      } else {
        ctx2.fillStyle = 'rgba(45,106,79,0.32)';
        ctx2.beginPath();
        ctx2.arc(cx, cy, Math.max(2, step * 0.11), 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    for (let index = 0; index < 90; index++) {
      const piece = game.board[index];
      if (!piece) continue;
      drawPiece(ctx2, index, piece, step);
    }

    if (hover >= 0 && canPlay() && !game.board[hover]) {
      const display = displayOf(hover);
      ctx2.fillStyle = 'rgba(255,255,255,0.18)';
      ctx2.beginPath();
      ctx2.arc(x0 + display.col * step, y0 + display.row * step, step * 0.45, 0, Math.PI * 2);
      ctx2.fill();
    }
  }

  function drawPiece(ctx2, index, piece, step) {
    const display = displayOf(index);
    const x = geom.marginX + display.col * step;
    const y = geom.marginY + display.row * step;
    const red = piece === piece.toUpperCase();
    const radius = step * 0.43;
    const fill = red ? '#f8ead6' : '#f2e7d2';
    const color = red ? '#b23a2f' : '#2f3336';

    ctx2.save();
    ctx2.shadowColor = 'rgba(80,55,25,0.32)';
    ctx2.shadowBlur = step * 0.16;
    ctx2.shadowOffsetY = step * 0.05;
    const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.15, x, y, radius * 1.1);
    gradient.addColorStop(0, '#fffaf0');
    gradient.addColorStop(0.72, fill);
    gradient.addColorStop(1, red ? '#e5cfb0' : '#dfcfb3');
    ctx2.fillStyle = gradient;
    ctx2.beginPath();
    ctx2.arc(x, y, radius, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.restore();

    ctx2.strokeStyle = color;
    ctx2.lineWidth = Math.max(1.2, step * 0.028);
    ctx2.beginPath();
    ctx2.arc(x, y, radius, 0, Math.PI * 2);
    ctx2.stroke();
    ctx2.beginPath();
    ctx2.arc(x, y, radius * 0.8, 0, Math.PI * 2);
    ctx2.stroke();

    ctx2.fillStyle = color;
    ctx2.font = '700 ' + Math.floor(step * 0.5) + 'px "Songti SC", "STSong", "SimSun", "Microsoft YaHei", serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    ctx2.fillText(NAMES[piece] || '', x, y + step * 0.02);
  }

  function indexAt(event) {
    if (!geom) return -1;
    const point = pointerPoint(canvas, event);
    const col = Math.round((point.x - geom.marginX) / geom.step);
    const row = Math.round((point.y - geom.marginY) / geom.step);
    if (col < 0 || col > 8 || row < 0 || row > 9) return -1;
    const cx = geom.marginX + col * geom.step;
    const cy = geom.marginY + row * geom.step;
    if (Math.abs(point.x - cx) > geom.step * 0.5 || Math.abs(point.y - cy) > geom.step * 0.5) return -1;
    const engineRow = flipped ? 9 - row : row;
    const engineCol = flipped ? 8 - col : col;
    return engineRow * 9 + engineCol;
  }

  function onCanvasClick(event) {
    const index = indexAt(event);
    if (index >= 0) onSquare(index);
  }

  function onPointerMove(event) {
    const index = indexAt(event);
    if (index !== hover) {
      hover = index;
      draw();
    }
  }

  function onPointerLeave() {
    hover = -1;
    draw();
  }

  function updateModeTabs() {
    for (const button of root.querySelectorAll('[data-mode]')) {
      button.classList.toggle('active', button.dataset.mode === mode);
    }
  }

  function switchMode(next) {
    if (next === mode) return;
    if (next !== 'ai' && next !== 'local') return;
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
    mode = next;
    busy = false;
    newGame();
    updateModeTabs();
  }

  function onClick(event) {
    const modeButton = event.target.closest('[data-mode]');
    if (modeButton) {
      switchMode(modeButton.dataset.mode);
      return;
    }
    if (event.target.closest('[data-restart]')) {
      newGame();
      return;
    }
    const levelButton = event.target.closest('[data-level]');
    if (levelButton) {
      aiLevel = Number(levelButton.dataset.level);
      renderControls();
      renderPlayers();
    }
  }

  function resize() {
    const holder = root.querySelector('.board-holder');
    if (!holder) return;
    const maxByHeight = Math.max(320, window.innerHeight - 300);
    const width = Math.floor(Math.max(270, Math.min(holder.clientWidth, 540, maxByHeight * 0.88)));
    const height = Math.round(width * 10 / 9);
    gfx = setupCanvas(canvas, width, height);
    draw();
  }

  root.addEventListener('click', onClick);
  canvas.addEventListener('click', onCanvasClick);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('resize', resize);
  resize();
  newGame();

  return function () {
    disposed = true;
    if (aiTimer) clearTimeout(aiTimer);
    root.removeEventListener('click', onClick);
    canvas.removeEventListener('click', onCanvasClick);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('resize', resize);
  };
}
