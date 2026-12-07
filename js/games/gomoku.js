import { Gomoku, cellName, BLACK, WHITE } from '../engines/gomoku.js';
import { GomokuAI } from '../engines/gomoku-ai.js';
import { AI_LEVELS } from '../games-meta.js';
import { esc } from '../util.js';
import { setupCanvas, roundRect, clearCanvas, pointerPoint } from '../canvas.js';

export function mount(root, ctx) {
  let game = new Gomoku();
  let mode = 'ai';
  let aiLevel = 2;
  let aiTimer = null;
  let busy = false;
  let hover = -1;
  let canvas = null;
  let gfx = null;
  let geom = null;
  let disposed = false;

  root.innerHTML =
    '<div class="game-page" data-game="gomoku">' +
      '<div class="game-head">' +
        '<a class="back-link" href="#/">← 返回大厅</a>' +
        '<div class="game-title-row">' +
          '<div>' +
            '<span class="eyebrow">GOMOKU</span>' +
            '<h1>五子棋</h1>' +
            '<p class="sub">黑先白后，率先连成五子者胜。可人机对战，也可在同一台电脑上轮流落子。</p>' +
          '</div>' +
          '<div class="mode-tabs" id="gomoku-modes">' +
            '<button type="button" data-mode="ai" class="active">人机对战</button>' +
            '<button type="button" data-mode="local">本地双人</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="game-layout">' +
        '<div class="board-card">' +
          '<div class="game-hud">' +
            '<span class="hud-item">手数 <strong id="gomoku-count">0</strong></span>' +
            '<span class="hud-item">轮到 <strong id="gomoku-turn">黑方</strong></span>' +
            '<span class="spacer"></span>' +
            '<span class="hud-item" id="gomoku-mode-label">人机对战</span>' +
          '</div>' +
          '<div class="board-holder"><canvas id="gomoku-canvas" class="pointer" aria-label="五子棋棋盘"></canvas></div>' +
          '<div class="overlay hidden" id="gomoku-overlay">' +
            '<div class="overlay-card">' +
              '<div class="result-eyebrow">GOMOKU</div>' +
              '<h2 id="gomoku-result">黑方胜</h2>' +
              '<p id="gomoku-result-sub"></p>' +
              '<div id="gomoku-extra"></div>' +
              '<div class="overlay-actions" id="gomoku-overlay-actions"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<aside class="game-side">' +
          '<div class="side-card">' +
            '<h3>对局</h3>' +
            '<div class="players" id="gomoku-players"></div>' +
            '<p class="status-line" id="gomoku-status">轮到你落子。</p>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>操作</h3>' +
            '<div id="gomoku-controls"></div>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>棋谱</h3>' +
            '<div class="move-list single-col" id="gomoku-moves"></div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>';

  canvas = root.querySelector('#gomoku-canvas');
  const countEl = root.querySelector('#gomoku-count');
  const turnEl = root.querySelector('#gomoku-turn');
  const modeLabel = root.querySelector('#gomoku-mode-label');
  const playersEl = root.querySelector('#gomoku-players');
  const statusEl = root.querySelector('#gomoku-status');
  const controlsEl = root.querySelector('#gomoku-controls');
  const movesEl = root.querySelector('#gomoku-moves');
  const overlay = root.querySelector('#gomoku-overlay');
  const resultTitle = root.querySelector('#gomoku-result');
  const resultSub = root.querySelector('#gomoku-result-sub');
  const extraEl = root.querySelector('#gomoku-extra');
  const overlayActions = root.querySelector('#gomoku-overlay-actions');

  function modeName() {
    return mode === 'ai' ? '人机对战' : '本地双人';
  }

  function isMyTurn() {
    if (game.over) return false;
    if (mode === 'ai') return !busy && game.turn === BLACK;
    return true;
  }

  function activeColor() {
    return game.turn;
  }

  function playerRow(options) {
    const active = options.active ? ' active' : '';
    const tag = options.tag ? '<span class="turn-indicator">' + esc(options.tag) + '</span>' : '';
    return '<div class="player-row' + active + '">' +
      '<span class="player-dot ' + options.dot + '"></span>' +
      '<div class="player-main"><span class="player-name">' + options.nameHtml + '</span>' +
      '<span class="player-meta">' + options.meta + '</span></div>' +
      tag +
      '</div>';
  }

  function renderPlayers() {
    const active = activeColor();
    playersEl.innerHTML =
      playerRow({
        nameHtml: mode === 'ai' ? '你 <span class="muted" style="font-weight:400">黑方</span>' : '黑方',
        meta: mode === 'ai' ? '执黑先行' : '先手',
        dot: 'black',
        active: active === BLACK,
        tag: active === BLACK ? '落子' : ''
      }) +
      playerRow({
        nameHtml: mode === 'ai' ? '电脑 <span class="muted" style="font-weight:400">白方</span>' : '白方',
        meta: mode === 'ai' ? '等级 · ' + AI_LEVELS[aiLevel - 1].name : '后手',
        dot: 'white',
        active: active === WHITE,
        tag: active === WHITE ? '落子' : ''
      });
  }

  function renderStatus() {
    if (game.over) {
      const winner = game.winner;
      statusEl.textContent = winner === BLACK ? '黑方五子连珠，获胜。' : winner === WHITE ? '白方五子连珠，获胜。' : '棋盘已满，和棋。';
    } else if (busy) {
      statusEl.innerHTML = '电脑正在思考…';
    } else if (game.turn === BLACK) {
      statusEl.textContent = mode === 'ai' ? '轮到你落子（黑）。' : '黑方落子。';
    } else {
      statusEl.textContent = mode === 'ai' ? '电脑落子。' : '白方落子。';
    }
  }

  function renderHud() {
    countEl.textContent = String(game.moveLog.length);
    modeLabel.textContent = modeName();
    turnEl.textContent = game.over ? '—' : (game.turn === BLACK ? '黑方' : '白方');
  }

  function renderMoves() {
    if (!game.moveLog.length) {
      movesEl.innerHTML = '<div class="moves-empty">还没有落子。</div>';
      return;
    }
    const list = game.moveLog.slice(-30);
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
        '<div class="segmented">' +
          AI_LEVELS.map(function (item) {
            return '<button type="button" data-level="' + item.level + '" class="' + (item.level === aiLevel ? 'active' : '') + '">' + esc(item.name) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="game-actions"><button type="button" class="btn primary full" data-restart>重新开始</button></div>' +
        '<p class="hint">你执黑先行，电脑执白。' + esc(AI_LEVELS[aiLevel - 1].note) + '。</p>';
      return;
    }
    controlsEl.innerHTML =
      '<div class="game-actions"><button type="button" class="btn primary full" data-restart>重新开始</button></div>' +
      '<p class="hint">两位棋手共用这一块棋盘，黑方先行。</p>';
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
    game.reset();
    overlay.classList.add('hidden');
    hover = -1;
    renderAll();
  }

  function finishLocal(status) {
    const winner = status.winner;
    let title = '和棋';
    let sub = '棋盘已满，双方平分秋色。';
    if (winner) {
      if (mode === 'ai') {
        title = winner === BLACK ? '你赢了' : '电脑赢了';
        sub = (winner === BLACK ? '执黑' : '执白') + '五子连珠，共 ' + game.moveLog.length + ' 手。';
      } else {
        title = winner === BLACK ? '黑方胜' : '白方胜';
        sub = '五子连珠，共 ' + game.moveLog.length + ' 手。';
      }
    }
    resultTitle.textContent = title;
    resultTitle.className = winner ? (mode === 'ai' && winner === WHITE ? 'loss' : 'win') : '';
    resultSub.textContent = sub;
    extraEl.innerHTML = '';
    overlayActions.innerHTML = '<button type="button" class="btn primary" data-restart>再来一局</button><a class="btn ghost" href="#/">返回大厅</a>';
    overlay.classList.remove('hidden');
    renderAll();
  }

  function placeLocal(index) {
    if (!isMyTurn()) return;
    if (!game.place(index, game.turn)) return;
    renderAll();
    const status = game.status();
    if (status.over) {
      finishLocal(status);
      return;
    }
    if (mode === 'ai' && game.turn === WHITE) {
      busy = true;
      renderPlayers();
      renderStatus();
      if (aiTimer) clearTimeout(aiTimer);
      aiTimer = setTimeout(function () {
        aiTimer = null;
        if (disposed || mode !== 'ai' || game.over || game.turn !== WHITE) {
          busy = false;
          return;
        }
        const ai = new GomokuAI(aiLevel);
        const move = ai.chooseMove(game);
        busy = false;
        if (move === null || move < 0) {
          renderAll();
          return;
        }
        game.place(move, WHITE);
        renderAll();
        if (game.status().over) finishLocal(game.status());
      }, 280);
    }
  }

  function canClick() {
    return isMyTurn();
  }

  function draw() {
    if (!gfx) return;
    const ctx2 = gfx.ctx;
    const width = gfx.width;
    const height = gfx.height;
    clearCanvas(ctx2, width, height);
    const bg = ctx2.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#f1e2c4');
    bg.addColorStop(1, '#e7d1a8');
    ctx2.fillStyle = bg;
    roundRect(ctx2, 0, 0, width, height, 10);
    ctx2.fill();

    const pad = Math.max(20, width * 0.052);
    const step = (width - pad * 2) / 14;
    geom = { pad: pad, step: step };
    const end = pad + step * 14;
    const radius = Math.max(1.2, step * 0.43);

    ctx2.strokeStyle = 'rgba(125,93,55,0.65)';
    ctx2.lineWidth = 1;
    for (let i = 0; i < 15; i++) {
      const at = pad + step * i;
      ctx2.beginPath();
      ctx2.moveTo(pad, at);
      ctx2.lineTo(end, at);
      ctx2.stroke();
      ctx2.beginPath();
      ctx2.moveTo(at, pad);
      ctx2.lineTo(at, end);
      ctx2.stroke();
    }

    ctx2.fillStyle = 'rgba(112,82,47,0.72)';
    const stars = [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]];
    for (const star of stars) {
      ctx2.beginPath();
      ctx2.arc(pad + step * star[0], pad + step * star[1], Math.max(1.6, step * 0.08), 0, Math.PI * 2);
      ctx2.fill();
    }

    ctx2.fillStyle = 'rgba(108,82,52,0.6)';
    ctx2.font = Math.max(8, Math.min(11, step * 0.34)) + 'px "Segoe UI", sans-serif';
    ctx2.textAlign = 'center';
    ctx2.textBaseline = 'middle';
    for (let i = 0; i < 15; i++) {
      ctx2.fillText(String.fromCharCode(65 + i), pad + step * i, height - pad * 0.34);
      ctx2.fillText(String(15 - i), pad * 0.34, pad + step * i);
    }

    if (hover >= 0 && !game.over && canClick() && game.board[hover] === 0) {
      const row = Math.floor(hover / 15);
      const col = hover % 15;
      ctx2.globalAlpha = 0.32;
      drawStone(ctx2, pad + col * step, pad + row * step, radius, game.turn);
      ctx2.globalAlpha = 1;
    }

    for (let i = 0; i < game.board.length; i++) {
      const value = game.board[i];
      if (!value) continue;
      const row = Math.floor(i / 15);
      const col = i % 15;
      drawStone(ctx2, pad + col * step, pad + row * step, radius, value);
      if (game.lastMove === i) {
        ctx2.fillStyle = value === BLACK ? '#e9d8b6' : '#b05430';
        ctx2.beginPath();
        ctx2.arc(pad + col * step, pad + row * step, Math.max(2, step * 0.075), 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    if (game.winLine && game.winLine.length >= 5) {
      ctx2.strokeStyle = '#b4862f';
      ctx2.lineWidth = Math.max(2, step * 0.08);
      for (const index of game.winLine) {
        const row = Math.floor(index / 15);
        const col = index % 15;
        ctx2.beginPath();
        ctx2.arc(pad + col * step, pad + row * step, radius + Math.max(2, step * 0.09), 0, Math.PI * 2);
        ctx2.stroke();
      }
    }
  }

  function drawStone(ctx2, x, y, radius, color) {
    ctx2.save();
    ctx2.shadowColor = 'rgba(74,55,30,0.28)';
    ctx2.shadowBlur = radius * 0.55;
    ctx2.shadowOffsetY = radius * 0.22;
    const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.15, x, y, radius * 1.1);
    if (color === BLACK) {
      gradient.addColorStop(0, '#5a554b');
      gradient.addColorStop(0.6, '#302d27');
      gradient.addColorStop(1, '#1e1c18');
      ctx2.fillStyle = gradient;
    } else {
      gradient.addColorStop(0, '#fffdf6');
      gradient.addColorStop(0.7, '#f2ead8');
      gradient.addColorStop(1, '#d9cfba');
      ctx2.fillStyle = gradient;
    }
    ctx2.beginPath();
    ctx2.arc(x, y, radius, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.restore();
    if (color === WHITE) {
      ctx2.strokeStyle = 'rgba(150,132,104,0.5)';
      ctx2.lineWidth = 1;
      ctx2.beginPath();
      ctx2.arc(x, y, radius - 0.5, 0, Math.PI * 2);
      ctx2.stroke();
    }
    ctx2.fillStyle = 'rgba(255,255,255,0.18)';
    ctx2.beginPath();
    ctx2.arc(x - radius * 0.32, y - radius * 0.36, radius * 0.26, 0, Math.PI * 2);
    ctx2.fill();
  }

  function indexFromEvent(event) {
    if (!geom) return -1;
    const point = pointerPoint(canvas, event);
    const col = Math.round((point.x - geom.pad) / geom.step);
    const row = Math.round((point.y - geom.pad) / geom.step);
    if (col < 0 || col > 14 || row < 0 || row > 14) return -1;
    const cx = geom.pad + col * geom.step;
    const cy = geom.pad + row * geom.step;
    if (Math.abs(point.x - cx) > geom.step * 0.55 || Math.abs(point.y - cy) > geom.step * 0.55) return -1;
    return row * 15 + col;
  }

  function onPointerMove(event) {
    const index = indexFromEvent(event);
    if (index !== hover) {
      hover = index;
      draw();
    }
  }

  function onPointerLeave() {
    hover = -1;
    draw();
  }

  function onCanvasClick(event) {
    if (!canClick()) return;
    const index = indexFromEvent(event);
    if (index < 0 || game.board[index] !== 0) return;
    placeLocal(index);
  }

  function updateModeTabs() {
    for (const button of root.querySelectorAll('[data-mode]')) {
      button.classList.toggle('active', button.dataset.mode === mode);
    }
  }

  function switchMode(next) {
    if (next === mode) return;
    if (next !== 'ai' && next !== 'local') return;
    mode = next;
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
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
    const width = Math.floor(Math.max(280, Math.min(holder.clientWidth, 540, maxByHeight)));
    gfx = setupCanvas(canvas, width, width);
    draw();
  }

  root.addEventListener('click', onClick);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('click', onCanvasClick);
  window.addEventListener('resize', resize);
  resize();
  newGame();

  return function () {
    disposed = true;
    if (aiTimer) clearTimeout(aiTimer);
    root.removeEventListener('click', onClick);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('click', onCanvasClick);
    window.removeEventListener('resize', resize);
  };
}
