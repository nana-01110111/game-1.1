import { Chess, colorOf } from '../engines/chess.js';
import { ChessAI } from '../engines/chess-ai.js';
import { AI_LEVELS } from '../games-meta.js';
import { esc } from '../util.js';
import { setupCanvas, roundRect, clearCanvas, pointerPoint } from '../canvas.js';

const GLYPHS = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const REASONS = {
  checkmate: '将杀',
  stalemate: '逼和',
  fifty: '五十回合规则',
  material: '子力不足',
};

export function mount(root, ctx) {
  let game = new Chess();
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
  let pendingPromo = null;

  root.innerHTML =
    '<div class="game-page" data-game="chess">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">CHESS</span>' +
            '<h1>国际象棋</h1>' +
            '<p class="sub">王车易位、吃过路兵、兵升变，完整规则。可人机对战，也可在同一台电脑上轮流走棋。</p>' +
          '</div>' +
          '<div class="mode-tabs" id="chess-modes">' +
            '<button type="button" data-mode="ai" class="active">人机对战</button>' +
            '<button type="button" data-mode="local">本地双人</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">回合 <strong id="chess-count">0</strong></span>' +
            '<span class="hud-item">轮到 <strong id="chess-turn">白方</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="chess-mode-label">人机对战</span>' +
          '</div>' +
          '<div class="board-holder"><canvas id="chess-canvas" class="pointer" aria-label="国际象棋棋盘"></canvas></div>' +
          '<div class="overlay hidden" id="chess-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">CHESS</div>' +
              '<h2 id="chess-result">白方胜</h2>' +
              '<p id="chess-result-sub"></p>' +
              '<div id="chess-extra"></div>' +
              '<div class="overlay-actions" id="chess-overlay-actions"></div>' +
            '</div>' +
          '</div>' +
          '<div class="overlay hidden" id="chess-promotion">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">PROMOTION</div>' +
              '<h2>选择升变棋子</h2>' +
              '<p>兵已经到达底线，选择它变成哪一种棋子。</p>' +
              '<div class="promotion-grid">' +
                '<button type="button" data-promo="q" aria-label="升变为后">♛</button>' +
                '<button type="button" data-promo="r" aria-label="升变为车">♜</button>' +
                '<button type="button" data-promo="b" aria-label="升变为象">♝</button>' +
                '<button type="button" data-promo="n" aria-label="升变为马">♞</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>对局</h3>' +
            '<div class="players" id="chess-players"></div>' +
            '<p class="status-line" id="chess-status">轮到你走棋。</p>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>操作</h3>' +
            '<div id="chess-controls"></div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>棋谱</h3>' +
            '<div class="move-list" id="chess-moves"></div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#chess-canvas');
  const countEl = root.querySelector('#chess-count');
  const turnEl = root.querySelector('#chess-turn');
  const modeLabel = root.querySelector('#chess-mode-label');
  const playersEl = root.querySelector('#chess-players');
  const statusEl = root.querySelector('#chess-status');
  const controlsEl = root.querySelector('#chess-controls');
  const movesEl = root.querySelector('#chess-moves');
  const overlay = root.querySelector('#chess-overlay');
  const promotionOverlay = root.querySelector('#chess-promotion');
  const resultTitle = root.querySelector('#chess-result');
  const resultSub = root.querySelector('#chess-result-sub');
  const extraEl = root.querySelector('#chess-extra');
  const overlayActions = root.querySelector('#chess-overlay-actions');

  function sideName(color) {
    return color === 'w' ? '白方' : '黑方';
  }

  function canPlay() {
    if (game.over) return false;
    if (mode === 'ai') return !busy && game.turn === 'w';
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
        name: mode === 'ai' ? '你 <span class="muted" style="font-weight:400">白方</span>' : '白方',
        meta: mode === 'ai' ? '执白先行' : '先手',
        dot: 'white',
        active: active && game.turn === 'w',
        tag: active && game.turn === 'w' ? '落子' : ''
      }) +
      playerRow({
        name: mode === 'ai' ? '电脑 <span class="muted" style="font-weight:400">黑方</span>' : '黑方',
        meta: mode === 'ai' ? '等级 · ' + AI_LEVELS[aiLevel - 1].name : '后手',
        dot: 'black',
        active: active && game.turn === 'b',
        tag: active && game.turn === 'b' ? '落子' : ''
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
      const absolute = offset + index;
      const label = Math.floor(absolute / 2) + 1 + (absolute % 2 === 0 ? '.' : '…');
      return '<div class="move-item"><span class="move-no">' + label + '</span><span class="move-san">' + esc(item) + '</span></div>';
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
        '<p class="hint">你执白先行。' + esc(AI_LEVELS[aiLevel - 1].note) + '。</p>';
      return;
    }
    controlsEl.innerHTML =
      '<div class="game-actions"><button type="button" class="btn primary full" data-restart>重新开始</button></div>' +
      '<p class="hint">两位棋手共用这一块棋盘，白方先行。</p>';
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
    pendingPromo = null;
    hover = -1;
    game = new Chess();
    game.over = false;
    flipped = false;
    overlay.classList.add('hidden');
    promotionOverlay.classList.add('hidden');
    renderAll();
  }

  function reasonText(status) {
    if (!status) return '';
    return REASONS[status.reason] || status.reason || '';
  }

  function finishLocal(status) {
    game.over = true;
    let title = '和棋';
    if (status.winner) {
      if (mode === 'ai') title = status.winner === 'w' ? '你赢了' : '电脑赢了';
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

  function playLocal(from, to, promotion) {
    const move = game.move(from, to, promotion || '');
    if (!move) return;
    selected = -1;
    legal = [];
    pendingPromo = null;
    promotionOverlay.classList.add('hidden');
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
        const ai = new ChessAI(aiLevel);
        const move2 = ai.chooseMove(game);
        busy = false;
        if (!move2) {
          renderAll();
          return;
        }
        game.move(move2.from, move2.to, move2.promotion);
        const status2 = game.status();
        game.over = status2.over;
        renderAll();
        if (status2.over) finishLocal(status2);
      }, 260);
    }
  }

  function showPromotion(from, to) {
    pendingPromo = { from: from, to: to };
    promotionOverlay.classList.remove('hidden');
  }

  function attemptMove(from, to) {
    const candidates = game.movesFrom(from).filter(function (move) { return move.to === to; });
    if (!candidates.length) return;
    const needsPromotion = candidates.some(function (move) { return Boolean(move.promotion); });
    if (needsPromotion) {
      showPromotion(from, to);
      return;
    }
    playLocal(from, to, '');
  }

  function completePromotion(piece) {
    if (!pendingPromo) return;
    const from = pendingPromo.from;
    const to = pendingPromo.to;
    playLocal(from, to, piece);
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
    if (piece && colorOf(piece) === game.turn) {
      selected = index;
      legal = game.movesFrom(index);
      draw();
    } else {
      selected = -1;
      legal = [];
      draw();
    }
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    clearCanvas(ctx2, width, height);
    ctx2.fillStyle = '#f7f0e2';
    roundRect(ctx2, 0, 0, width, height, 10);
    ctx2.fill();

    const margin = Math.max(20, width * 0.045);
    const size = width - margin * 2;
    const step = size / 8;
    geom = { margin: margin, step: step, size: size };
    const ox = margin;
    const oy = margin;

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        ctx2.fillStyle = (row + col) % 2 === 0 ? '#ede2cd' : '#718169';
        ctx2.fillRect(ox + col * step, oy + row * step, step, step);
      }
    }

    if (game.lastMove && game.lastMove.from !== undefined) {
      ctx2.fillStyle = 'rgba(201,164,74,0.35)';
      for (const square of [game.lastMove.from, game.lastMove.to]) {
        const display = displayOf(square);
        ctx2.fillRect(ox + display.col * step, oy + display.row * step, step, step);
      }
    }

    if (selected >= 0) {
      const display = displayOf(selected);
      ctx2.strokeStyle = '#b4862f';
      ctx2.lineWidth = Math.max(2, step * 0.055);
      ctx2.strokeRect(ox + display.col * step + 2, oy + display.row * step + 2, step - 4, step - 4);
    }

    if (game.inCheck(game.turn)) {
      const king = game.kingSquare(game.turn);
      if (king >= 0) {
        const display = displayOf(king);
        ctx2.strokeStyle = 'rgba(176,84,48,0.9)';
        ctx2.lineWidth = Math.max(2, step * 0.06);
        ctx2.beginPath();
        ctx2.arc(ox + display.col * step + step / 2, oy + display.row * step + step / 2, step * 0.46, 0, Math.PI * 2);
        ctx2.stroke();
      }
    }

    for (const move of legal) {
      const display = displayOf(move.to);
      const cx = ox + display.col * step + step / 2;
      const cy = oy + display.row * step + step / 2;
      if (game.board[move.to]) {
        ctx2.strokeStyle = 'rgba(45,106,79,0.75)';
        ctx2.lineWidth = Math.max(2, step * 0.05);
        ctx2.beginPath();
        ctx2.arc(cx, cy, step * 0.42, 0, Math.PI * 2);
        ctx2.stroke();
      } else {
        ctx2.fillStyle = 'rgba(45,106,79,0.3)';
        ctx2.beginPath();
        ctx2.arc(cx, cy, step * 0.13, 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    ctx2.fillStyle = 'rgba(120,96,64,0.7)';
    ctx2.font = Math.max(9, Math.min(12, step * 0.28)) + 'px "Segoe UI", sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) {
      const file = flipped ? String.fromCharCode(104 - i) : String.fromCharCode(97 + i);
      const rank = flipped ? String(i + 1) : String(8 - i);
      ctx2.fillText(file, ox + i * step + step / 2, oy + size + margin * 0.45);
      ctx2.fillText(rank, ox - margin * 0.5, oy + i * step + step / 2);
    }

    for (let index = 0; index < 64; index++) {
      const piece = game.board[index];
      if (!piece) continue;
      const display = displayOf(index);
      const x = ox + display.col * step + step / 2;
      const y = oy + display.row * step + step / 2;
      const radius = step * 0.38;
      const white = piece === piece.toUpperCase();
      ctx2.save();
      ctx2.shadowColor = 'rgba(50,40,25,0.28)';
      ctx2.shadowBlur = step * 0.16;
      ctx2.shadowOffsetY = step * 0.05;
      const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.1, x, y, radius * 1.15);
      if (white) {
        gradient.addColorStop(0, '#fffdf7');
        gradient.addColorStop(0.7, '#f2e8d4');
        gradient.addColorStop(1, '#d8cbb2');
      } else {
        gradient.addColorStop(0, '#5a5448');
        gradient.addColorStop(0.7, '#34302a');
        gradient.addColorStop(1, '#201d19');
      }
      ctx2.fillStyle = gradient;
      ctx2.beginPath();
      ctx2.arc(x, y, radius, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.restore();
      ctx2.strokeStyle = white ? 'rgba(170,152,120,0.7)' : 'rgba(20,18,15,0.7)';
      ctx2.lineWidth = 1;
      ctx2.beginPath();
      ctx2.arc(x, y, radius - 0.5, 0, Math.PI * 2);
      ctx2.stroke();

      ctx2.fillStyle = white ? '#2d2a24' : '#f7efdd';
      ctx2.font = Math.floor(step * 0.58) + 'px "Segoe UI Symbol", "DejaVu Sans", "Arial Unicode MS", serif';
      ctx2.textAlign = 'center';
      ctx2.textBaseline = 'middle';
      ctx2.fillText(GLYPHS[piece.toLowerCase()], x, y + step * 0.025);
    }

    if (hover >= 0 && canPlay() && !game.board[hover]) {
      const display = displayOf(hover);
      ctx2.fillStyle = 'rgba(255,255,255,0.16)';
      ctx2.fillRect(ox + display.col * step, oy + display.row * step, step, step);
    }
  }

  function displayOf(index) {
    const row = Math.floor(index / 8);
    const col = index % 8;
    return {
      row: flipped ? 7 - row : row,
      col: flipped ? 7 - col : col
    };
  }

  function indexAt(event) {
    if (!geom) return -1;
    const point = pointerPoint(canvas, event);
    const col = Math.floor((point.x - geom.margin) / geom.step);
    const row = Math.floor((point.y - geom.margin) / geom.step);
    if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
    const engineRow = flipped ? 7 - row : row;
    const engineCol = flipped ? 7 - col : col;
    return engineRow * 8 + engineCol;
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
      return;
    }
    const promoButton = event.target.closest('[data-promo]');
    if (promoButton) {
      completePromotion(promoButton.dataset.promo);
    }
  }

  function resize() {
    const holder = root.querySelector('.board-holder');
    if (!holder) return;
    const maxByHeight = Math.max(320, window.innerHeight - 300);
    const width = Math.floor(Math.max(280, Math.min(holder.clientWidth, 540, maxByHeight)));
    gfx = setupCanvas(canvas, width, width);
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
