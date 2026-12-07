(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // js/games-meta.js
  var GAMES, GAME_MAP, SINGLE_GAMES, BOARD_GAMES, AI_LEVELS, GAME_ICONS;
  var init_games_meta = __esm({
    "js/games-meta.js"() {
      GAMES = [
        {
          key: "minesweeper",
          name: "\u626B\u96F7",
          en: "MINESWEEPER",
          type: "single",
          blurb: "\u7FFB\u5F00\u65B9\u683C\uFF0C\u907F\u5F00\u5730\u96F7\u3002\u7528\u6700\u77ED\u7684\u65F6\u95F4\u6E05\u9664\u6574\u7247\u96F7\u533A\u3002",
          tags: ["\u5355\u4EBA\u6311\u6218", "\u8BA1\u65F6", "\u4E09\u7EA7\u96BE\u5EA6"],
          levels: [
            { key: "easy", name: "\u521D\u7EA7 \xB7 9\xD79", short: "\u521D\u7EA7" },
            { key: "medium", name: "\u4E2D\u7EA7 \xB7 16\xD716", short: "\u4E2D\u7EA7" },
            { key: "hard", name: "\u9AD8\u7EA7 \xB7 30\xD716", short: "\u9AD8\u7EA7" }
          ],
          foot: "\u5355\u4EBA \xB7 \u8BA1\u65F6\u6311\u6218"
        },
        {
          key: "snake",
          name: "\u8D2A\u5403\u86C7",
          en: "SNAKE",
          type: "single",
          blurb: "\u8F6C\u5411\u3001\u8FDB\u98DF\u3001\u53D8\u957F\u3002\u901F\u5EA6\u4F1A\u968F\u957F\u5EA6\u52A0\u5FEB\uFF0C\u522B\u54AC\u5230\u81EA\u5DF1\u3002",
          tags: ["\u5355\u4EBA\u6311\u6218", "\u8857\u673A", "\u952E\u76D8 / \u89E6\u5C4F"],
          levels: [{ key: "classic", name: "\u7ECF\u5178", short: "\u7ECF\u5178" }],
          foot: "\u5355\u4EBA \xB7 \u8857\u673A"
        },
        {
          key: "tetris",
          name: "\u4FC4\u7F57\u65AF\u65B9\u5757",
          en: "TETRIS",
          type: "single",
          blurb: "\u5806\u53E0\u3001\u6D88\u884C\u3001\u8FDE\u51FB\u3002\u5728\u65B9\u5757\u586B\u6EE1\u4E4B\u524D\uFF0C\u5C3D\u53EF\u80FD\u62FF\u5230\u66F4\u9AD8\u7684\u5206\u6570\u3002",
          tags: ["\u5355\u4EBA\u6311\u6218", "\u8857\u673A", "\u952E\u76D8 / \u89E6\u5C4F"],
          levels: [{ key: "classic", name: "\u7ECF\u5178", short: "\u7ECF\u5178" }],
          foot: "\u5355\u4EBA \xB7 \u8857\u673A"
        },
        {
          key: "gomoku",
          name: "\u4E94\u5B50\u68CB",
          en: "GOMOKU",
          type: "board",
          blurb: "\u5341\u4E94\u8DEF\u68CB\u76D8\uFF0C\u4E94\u5B50\u8FDE\u73E0\u3002\u4E0E\u7535\u8111\u8FC7\u62DB\uFF0C\u6216\u548C\u670B\u53CB\u5728\u540C\u4E00\u5757\u5C4F\u5E55\u4E0A\u8F6E\u6D41\u843D\u5B50\u3002",
          tags: ["\u4EBA\u673A", "\u672C\u5730\u53CC\u4EBA", "\u65E0\u9700\u8054\u7F51"],
          levels: [{ key: "classic", name: "\u6807\u51C6", short: "\u6807\u51C6" }],
          foot: "\u4EBA\u673A \xB7 \u672C\u5730\u53CC\u4EBA"
        },
        {
          key: "chess",
          name: "\u56FD\u9645\u8C61\u68CB",
          en: "CHESS",
          type: "board",
          blurb: "\u5B8C\u6574\u89C4\u5219\u7684\u56FD\u9645\u8C61\u68CB\uFF0C\u652F\u6301\u738B\u8F66\u6613\u4F4D\u3001\u5403\u8FC7\u8DEF\u5175\u4E0E\u5175\u5347\u53D8\uFF1B\u53EF\u4EBA\u673A\uFF0C\u4E5F\u53EF\u672C\u5730\u53CC\u4EBA\u3002",
          tags: ["\u4EBA\u673A", "\u672C\u5730\u53CC\u4EBA", "\u65E0\u9700\u8054\u7F51"],
          levels: [{ key: "classic", name: "\u6807\u51C6", short: "\u6807\u51C6" }],
          foot: "\u4EBA\u673A \xB7 \u672C\u5730\u53CC\u4EBA"
        },
        {
          key: "xiangqi",
          name: "\u4E2D\u56FD\u8C61\u68CB",
          en: "XIANGQI",
          type: "board",
          blurb: "\u695A\u6CB3\u6C49\u754C\uFF0C\u9A6C\u817F\u8C61\u773C\u3002\u7ECF\u5178\u4E2D\u56FD\u8C61\u68CB\u89C4\u5219\uFF0C\u652F\u6301\u4EBA\u673A\u4E0E\u672C\u5730\u53CC\u4EBA\u3002",
          tags: ["\u4EBA\u673A", "\u672C\u5730\u53CC\u4EBA", "\u65E0\u9700\u8054\u7F51"],
          levels: [{ key: "classic", name: "\u6807\u51C6", short: "\u6807\u51C6" }],
          foot: "\u4EBA\u673A \xB7 \u672C\u5730\u53CC\u4EBA"
        }
      ];
      GAME_MAP = {};
      for (const game of GAMES) GAME_MAP[game.key] = game;
      SINGLE_GAMES = GAMES.filter(function(game) {
        return game.type === "single";
      });
      BOARD_GAMES = GAMES.filter(function(game) {
        return game.type === "board";
      });
      AI_LEVELS = [
        { level: 1, name: "\u5165\u95E8", note: "\u8F7B\u677E\u4E00\u5C40\uFF0C\u9002\u5408\u719F\u6089\u89C4\u5219" },
        { level: 2, name: "\u8FDB\u9636", note: "\u4F1A\u8BA1\u7B97\u5F97\u5931\uFF0C\u5076\u5C14\u8BBE\u4E0B\u9677\u9631" },
        { level: 3, name: "\u5927\u5E08", note: "\u8BA4\u771F\u601D\u8003\u6BCF\u4E00\u624B\uFF0C\u843D\u5B50\u4E0D\u9976\u4EBA" }
      ];
      GAME_ICONS = {
        minesweeper: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="3.2" y="3.2" width="25.6" height="25.6" rx="5" stroke="currentColor" stroke-width="1.7"/><path d="M11.8 3.5v25M20.2 3.5v25M3.5 11.8h25M3.5 20.2h25" stroke="currentColor" stroke-width="1.1" opacity=".55"/><circle cx="16" cy="16" r="2.3" fill="currentColor"/><path d="M16 10.4v1.8M16 19.8v1.8M10.4 16h1.8M19.8 16h1.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
        snake: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M8 9.5h6.5v6.5H21v6.5h-5" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="8.5" r="2.4" fill="currentColor"/><circle cx="8" cy="9.5" r="2" fill="currentColor" opacity=".45"/></svg>',
        tetris: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="4" y="8" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="12.5" y="8" width="7" height="7" rx="1.6" fill="currentColor" opacity=".8"/><rect x="21" y="8" width="7" height="7" rx="1.6" fill="currentColor" opacity=".35"/><rect x="12.5" y="16.5" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="12.5" y="25" width="7" height="7" rx="1.6" fill="currentColor" opacity=".55"/></svg>',
        gomoku: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 10h24M4 16h24M4 22h24M10 4v24M16 4v24M22 4v24" stroke="currentColor" stroke-width="1.1" opacity=".55"/><circle cx="16" cy="16" r="4.1" fill="currentColor"/><circle cx="22" cy="10" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="22" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
        chess: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4.5c2.2 0 3.8 1.7 3.8 3.9 0 1.4-.7 2.6-1.8 3.3 2.5 1.3 4.3 4.2 5.1 8.3H8.9c.8-4.1 2.6-7 5.1-8.3-1.1-.7-1.8-1.9-1.8-3.3 0-2.2 1.6-3.9 3.8-3.9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 20h12M7.5 24h17M6.5 27.5h19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
        xiangqi: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 8h24M4 16h24M4 24h24M8 4v24M16 4v24M24 4v24" stroke="currentColor" stroke-width="1.1" opacity=".45"/><circle cx="16" cy="16" r="9" fill="#fffdf8" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><text x="16" y="20.4" text-anchor="middle" font-family="Songti SC, STSong, SimSun, serif" font-size="10.5" font-weight="700" fill="currentColor">\u5C06</text></svg>'
      };
    }
  });

  // js/util.js
  function esc(value) {
    return String(value === void 0 || value === null ? "" : value).replace(/[&<>"']/g, function(ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function pad(value) {
    return String(value).padStart(2, "0");
  }
  function fmtDuration(ms) {
    const total = Math.max(0, Math.floor((Number(ms) || 0) / 1e3));
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return pad(minutes) + ":" + pad(seconds);
  }
  function spinnerHtml(label) {
    return '<div class="loading"><span class="spinner"></span>' + esc(label || "\u52A0\u8F7D\u4E2D") + "</div>";
  }
  var init_util = __esm({
    "js/util.js"() {
    }
  });

  // js/canvas.js
  function setupCanvas(canvas, width, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height, dpr };
  }
  function roundRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }
  function pointerPoint(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }
  function clearCanvas(ctx, width, height, color) {
    ctx.clearRect(0, 0, width, height);
    if (color) {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, width, height);
    }
  }
  var init_canvas = __esm({
    "js/canvas.js"() {
    }
  });

  // js/games/minesweeper.js
  var minesweeper_exports = {};
  __export(minesweeper_exports, {
    mount: () => mount2
  });
  function mount2(root, ctx) {
    let difficulty = "easy";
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
    root.innerHTML = '<div class="game-page" data-game="minesweeper"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">MINESWEEPER</span><h1>\u626B\u96F7</h1><p class="sub">\u7FFB\u5F00\u6240\u6709\u5B89\u5168\u65B9\u683C\u3002\u7B2C\u4E00\u6B21\u70B9\u51FB\u6C38\u8FDC\u5B89\u5168\uFF0C\u6570\u5B57\u4EE3\u8868\u5468\u56F4\u7684\u5730\u96F7\u6570\u91CF\u3002</p></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u5269\u4F59\u5730\u96F7 <strong id="ms-mines">10</strong></span><span class="hud-item">\u7528\u65F6 <strong id="ms-time">00:00</strong></span><span class="spacer"></span><span class="hud-item" id="ms-status">\u7B49\u5F85\u5F00\u59CB</span></div><div class="board-holder"><canvas id="ms-canvas" class="pointer" aria-label="\u626B\u96F7\u68CB\u76D8"></canvas></div><div class="overlay hidden" id="ms-overlay"><div class="overlay-card"><div class="result-eyebrow">MINESWEEPER</div><h2 id="ms-result">\u6E05\u573A\u6210\u529F</h2><p id="ms-result-sub"></p><div class="overlay-actions"><button type="button" class="btn primary" data-ms-restart>\u518D\u6765\u4E00\u5C40</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u96BE\u5EA6</h3><div class="segmented" id="ms-difficulty"><button type="button" data-diff="easy" class="active">\u521D\u7EA7 9\xD79</button><button type="button" data-diff="medium">\u4E2D\u7EA7 16\xD716</button><button type="button" data-diff="hard">\u9AD8\u7EA7 30\xD716</button></div><div class="game-actions"><button type="button" class="btn primary full" data-ms-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint"><b>\u5DE6\u952E</b> \u7FFB\u5F00\u65B9\u683C\uFF0C<b>\u53F3\u952E</b> \u63D2\u65D7\uFF1B\u89E6\u5C4F\u53EF<b>\u957F\u6309</b>\u63D2\u65D7\u3002\u7B2C\u4E00\u6B21\u70B9\u51FB\u7684 3\xD73 \u533A\u57DF\u4E0D\u4F1A\u51FA\u73B0\u5730\u96F7\u3002</p></div><div class="side-card"><h3>\u672C\u5C40\u6210\u7EE9</h3><div class="score-display"><span id="ms-score">0</span><small>\u5206</small></div><p class="hint" style="margin-top:10px">\u5F97\u5206 = \u683C\u5B50\u6570 \xD7 \u5730\u96F7\u6570 \xD7 100 \xF7 \u7528\u65F6\uFF08\u79D2\uFF09\u3002\u6E05\u573A\u8D8A\u5FEB\uFF0C\u5206\u6570\u8D8A\u9AD8\uFF0C\u53EA\u6709\u5B8C\u6210\u6574\u76D8\u624D\u4F1A\u7ED3\u7B97\u3002</p></div></aside></div></div>';
    canvas = root.querySelector("#ms-canvas");
    const overlay = root.querySelector("#ms-overlay");
    const statusEl = root.querySelector("#ms-status");
    const timeEl = root.querySelector("#ms-time");
    const minesEl = root.querySelector("#ms-mines");
    const scoreEl = root.querySelector("#ms-score");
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
      const seconds = Math.max(1, elapsed() / 1e3);
      if (!started) return 0;
      return Math.round(cfg.cols * cfg.rows * cfg.mines * 100 / seconds);
    }
    function paintHud() {
      const ms = elapsed();
      timeEl.textContent = fmtDuration(ms);
      scoreEl.textContent = started ? liveScore().toLocaleString("zh-CN") : "0";
      minesEl.textContent = String(Math.max(0, mineCount - countFlags()));
      if (over) {
        statusEl.textContent = won ? "\u5DF2\u6E05\u573A" : "\u89E6\u96F7\u4E86";
      } else if (started) {
        statusEl.textContent = "\u8FDB\u884C\u4E2D";
      } else {
        statusEl.textContent = "\u7B49\u5F85\u5F00\u59CB";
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
      overlay.classList.add("hidden");
      statusEl.textContent = "\u7B49\u5F85\u5F00\u59CB";
      timeEl.textContent = "00:00";
      minesEl.textContent = String(mineCount);
      scoreEl.textContent = "0";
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
      timerId = setInterval(function() {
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
      const resultTitle = root.querySelector("#ms-result");
      const resultSub = root.querySelector("#ms-result-sub");
      resultTitle.textContent = didWin ? "\u6E05\u573A\u6210\u529F" : "\u8E29\u5230\u5730\u96F7\u4E86";
      resultTitle.className = didWin ? "win" : "loss";
      resultSub.textContent = didWin ? "\u7528\u65F6 " + fmtDuration(timeMs) + "\uFF0C\u672C\u6B21\u5F97\u5206 " + score.toLocaleString("zh-CN") : "\u5DEE\u4E00\u70B9\u5C31\u6E05\u573A\u4E86\u3002\u4E0B\u4E00\u5C40\uFF0C\u5148\u8BB0\u4F4F\u6570\u5B57\u548C\u65D7\u5B50\u7684\u4F4D\u7F6E\u3002";
      overlay.classList.remove("hidden");
    }
    function draw() {
      if (!gfx) return;
      const ctx2 = gfx.ctx;
      const width = gfx.width;
      const height = gfx.height;
      cellSize = width / cols;
      ctx2.clearRect(0, 0, width, height);
      ctx2.fillStyle = "#ded5c6";
      roundRect(ctx2, 0, 0, width, height, 8);
      ctx2.fill();
      for (let index = 0; index < board.length; index++) {
        const cell = board[index];
        const row = Math.floor(index / cols);
        const col = index % cols;
        const x = col * cellSize;
        const y = row * cellSize;
        const pad2 = Math.max(1, cellSize * 0.045);
        const size = cellSize - pad2 * 2;
        if (!cell.revealed) {
          const isHover = hoverIndex === index;
          ctx2.fillStyle = cell.flagged ? "#d8cdbb" : isHover ? "#dcd3c4" : "#cec5b4";
          roundRect(ctx2, x + pad2, y + pad2, size, size, Math.max(2, cellSize * 0.1));
          ctx2.fill();
          ctx2.strokeStyle = "rgba(255,255,255,0.45)";
          ctx2.lineWidth = 1;
          ctx2.beginPath();
          ctx2.moveTo(x + pad2 + 2, y + pad2 + size - 2);
          ctx2.lineTo(x + pad2 + 2, y + pad2 + 2);
          ctx2.lineTo(x + pad2 + size - 2, y + pad2 + 2);
          ctx2.stroke();
          if (cell.flagged) drawFlag(ctx2, x, y, cellSize);
        } else {
          ctx2.fillStyle = cell.mine ? "#c98d78" : "#f4eee2";
          ctx2.fillRect(x + pad2, y + pad2, size, size);
          if (cell.mine) {
            drawMine(ctx2, x, y, cellSize);
          } else if (cell.adjacent > 0) {
            ctx2.fillStyle = NUMBER_COLORS[cell.adjacent] || "#4d473d";
            ctx2.font = "700 " + Math.floor(cellSize * 0.52) + 'px "Segoe UI", "Microsoft YaHei", sans-serif';
            ctx2.textAlign = "center";
            ctx2.textBaseline = "middle";
            ctx2.fillText(String(cell.adjacent), x + cellSize / 2, y + cellSize / 2 + 1);
          }
        }
      }
    }
    function drawFlag(ctx2, x, y, size) {
      const cx = x + size * 0.5;
      const cy = y + size * 0.54;
      ctx2.strokeStyle = "#4a4033";
      ctx2.lineWidth = Math.max(1.4, size * 0.06);
      ctx2.beginPath();
      ctx2.moveTo(cx + size * 0.05, y + size * 0.24);
      ctx2.lineTo(cx + size * 0.05, y + size * 0.76);
      ctx2.stroke();
      ctx2.fillStyle = "#b05430";
      ctx2.beginPath();
      ctx2.moveTo(cx + size * 0.05, y + size * 0.26);
      ctx2.lineTo(cx - size * 0.28, y + size * 0.38);
      ctx2.lineTo(cx + size * 0.05, y + size * 0.5);
      ctx2.closePath();
      ctx2.fill();
      ctx2.strokeStyle = "#4a4033";
      ctx2.beginPath();
      ctx2.moveTo(cx - size * 0.2, y + size * 0.78);
      ctx2.lineTo(cx + size * 0.24, y + size * 0.78);
      ctx2.stroke();
    }
    function drawMine(ctx2, x, y, size) {
      const cx = x + size / 2;
      const cy = y + size / 2;
      const r = size * 0.24;
      ctx2.strokeStyle = "#3a332b";
      ctx2.lineWidth = Math.max(1, size * 0.045);
      for (let i = 0; i < 8; i++) {
        const angle = Math.PI / 4 * i;
        ctx2.beginPath();
        ctx2.moveTo(cx + Math.cos(angle) * r * 0.7, cy + Math.sin(angle) * r * 0.7);
        ctx2.lineTo(cx + Math.cos(angle) * r * 1.65, cy + Math.sin(angle) * r * 1.65);
        ctx2.stroke();
      }
      ctx2.fillStyle = "#39332b";
      ctx2.beginPath();
      ctx2.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = "rgba(255,255,255,0.5)";
      ctx2.beginPath();
      ctx2.arc(cx - r * 0.32, cy - r * 0.34, r * 0.22, 0, Math.PI * 2);
      ctx2.fill();
    }
    function resizeCanvas() {
      const holder = root.querySelector(".board-holder");
      if (!holder) return;
      const maxHeight = Math.max(260, window.innerHeight - 300);
      const aspectWidth = Math.floor(maxHeight * cols / rows);
      const maxSize = difficulty === "hard" ? 700 : 540;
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
      if (event.button !== void 0 && event.button !== 0) return;
      const index = indexFromEvent(event);
      if (index < 0) return;
      pointerStart = { x: event.clientX, y: event.clientY, index };
      longPressFired = false;
      suppressContextMenu = false;
      if (longPressTimer) clearTimeout(longPressTimer);
      longPressTimer = setTimeout(function() {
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
      const diffButton = event.target.closest("[data-diff]");
      if (diffButton) {
        if (diffButton.dataset.diff === difficulty) return;
        difficulty = diffButton.dataset.diff;
        for (const button of root.querySelectorAll("[data-diff]")) {
          button.classList.toggle("active", button.dataset.diff === difficulty);
        }
        resetBoard();
        return;
      }
      if (event.target.closest("[data-ms-restart]")) {
        resetBoard();
        return;
      }
    }
    root.addEventListener("click", onClick);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("resize", resizeCanvas);
    resetBoard();
    return function() {
      disposed = true;
      if (timerId) clearInterval(timerId);
      if (longPressTimer) clearTimeout(longPressTimer);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("resize", resizeCanvas);
    };
  }
  var DIFFICULTIES, NUMBER_COLORS;
  var init_minesweeper = __esm({
    "js/games/minesweeper.js"() {
      init_util();
      init_canvas();
      DIFFICULTIES = {
        easy: { name: "\u521D\u7EA7", cols: 9, rows: 9, mines: 10 },
        medium: { name: "\u4E2D\u7EA7", cols: 16, rows: 16, mines: 40 },
        hard: { name: "\u9AD8\u7EA7", cols: 30, rows: 16, mines: 99 }
      };
      NUMBER_COLORS = ["", "#3b6ea8", "#2d6a4f", "#b05430", "#6a4c93", "#8a5a2b", "#2b7a78", "#2b2a26", "#766d5e"];
    }
  });

  // js/games/snake.js
  var snake_exports = {};
  __export(snake_exports, {
    mount: () => mount3
  });
  function mount3(root, ctx) {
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
    root.innerHTML = '<div class="game-page" data-game="snake"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">SNAKE</span><h1>\u8D2A\u5403\u86C7</h1><p class="sub">\u5403\u4E0B\u679C\u5B9E\uFF0C\u8EAB\u4F53\u4F1A\u53D8\u957F\uFF0C\u901F\u5EA6\u4E5F\u4F1A\u53D8\u5FEB\u3002\u649E\u5899\u6216\u54AC\u5230\u81EA\u5DF1\uFF0C\u672C\u5C40\u5C31\u7ED3\u675F\u4E86\u3002</p></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u5F97\u5206 <strong id="sn-score">0</strong></span><span class="hud-item">\u957F\u5EA6 <strong id="sn-length">3</strong></span><span class="hud-item">\u901F\u5EA6 <strong id="sn-speed">1</strong></span><span class="spacer"></span><span class="hud-item" id="sn-status">\u7B49\u5F85\u5F00\u59CB</span><button type="button" class="btn primary sm hud-start" data-sn-start>\u5F00\u59CB\u6E38\u620F</button></div><div class="board-holder"><canvas id="sn-canvas" aria-label="\u8D2A\u5403\u86C7\u68CB\u76D8"></canvas></div><div class="overlay" id="sn-overlay"><div class="overlay-card"><div class="result-eyebrow">SNAKE</div><h2 id="sn-result">\u51C6\u5907\u597D\u4E86\u5417</h2><p id="sn-result-sub">\u65B9\u5411\u952E / WASD \u63A7\u5236\u8F6C\u5411\uFF0C\u7A7A\u683C\u6682\u505C\u3002\u5403\u5230\u4E00\u4E2A\u679C\u5B9E\u5F97 10 \u5206\u3002</p><div class="overlay-actions"><button type="button" class="btn primary" data-sn-start>\u5F00\u59CB\u6E38\u620F</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u672C\u5C40</h3><div class="score-display"><span id="sn-score-big">0</span><small>\u5206</small></div><div class="game-actions" style="margin-top:12px"><button type="button" class="btn primary full" data-sn-start>\u5F00\u59CB / \u91CD\u5F00</button><button type="button" class="btn ghost full" data-sn-pause>\u6682\u505C</button></div></div><div class="side-card"><h3>\u64CD\u4F5C</h3><p class="hint" style="margin-top:0">\u65B9\u5411\u952E\u6216 <b>W A S D</b> \u8F6C\u5411\uFF0C<b>\u7A7A\u683C</b> \u6682\u505C / \u7EE7\u7EED\u3002\u624B\u673A\u7AEF\u53EF\u4F7F\u7528\u4E0B\u65B9\u65B9\u5411\u952E\u3002</p><div class="touch-pad snake-pad"><button type="button" data-dir="up" aria-label="\u5411\u4E0A">\u2191</button><button type="button" data-dir="left" aria-label="\u5411\u5DE6">\u2190</button><button type="button" data-dir="down" aria-label="\u5411\u4E0B">\u2193</button><button type="button" data-dir="right" aria-label="\u5411\u53F3">\u2192</button></div></div></aside></div></div>';
    canvas = root.querySelector("#sn-canvas");
    const overlay = root.querySelector("#sn-overlay");
    const resultTitle = root.querySelector("#sn-result");
    const resultSub = root.querySelector("#sn-result-sub");
    const scoreEl = root.querySelector("#sn-score");
    const scoreBig = root.querySelector("#sn-score-big");
    const lengthEl = root.querySelector("#sn-length");
    const speedEl = root.querySelector("#sn-speed");
    const statusEl = root.querySelector("#sn-status");
    const pauseButton = root.querySelector("[data-sn-pause]");
    const hudStart = root.querySelector(".hud-start");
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
      statusEl.textContent = over ? "\u5DF2\u7ED3\u675F" : paused ? "\u5DF2\u6682\u505C" : started ? "\u8FDB\u884C\u4E2D" : "\u7B49\u5F85\u5F00\u59CB";
      if (pauseButton) pauseButton.textContent = paused ? "\u7EE7\u7EED" : "\u6682\u505C";
      if (hudStart) hudStart.textContent = over ? "\u518D\u6765\u4E00\u5C40" : paused ? "\u7EE7\u7EED" : started ? "\u91CD\u65B0\u5F00\u59CB" : "\u5F00\u59CB\u6E38\u620F";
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
      statusEl.textContent = "\u7B49\u5F85\u5F00\u59CB";
      resultTitle.textContent = "\u51C6\u5907\u597D\u4E86\u5417";
      resultTitle.className = "";
      resultSub.textContent = "\u65B9\u5411\u952E / WASD \u63A7\u5236\u8F6C\u5411\uFF0C\u7A7A\u683C\u6682\u505C\u3002\u5403\u5230\u4E00\u4E2A\u679C\u5B9E\u5F97 10 \u5206\u3002";
      overlay.classList.add("hidden");
      startButtonState(true);
      draw();
    }
    function startButtonState(showStart) {
      const actions = overlay.querySelectorAll(".overlay-actions .btn");
      if (actions.length) actions[0].textContent = showStart ? "\u5F00\u59CB\u6E38\u620F" : "\u518D\u6765\u4E00\u5C40";
    }
    function placeFood() {
      const occupied = new Set(snake.map(function(part) {
        return part.x + "," + part.y;
      }));
      let attempts = 0;
      do {
        food = {
          x: Math.floor(Math.random() * SIZE),
          y: Math.floor(Math.random() * SIZE)
        };
        attempts += 1;
      } while (occupied.has(food.x + "," + food.y) && attempts < 800);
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
      overlay.classList.add("hidden");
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
        gameOver("\u649E\u5230\u5899\u4E86");
        return;
      }
      for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === next.x && snake[i].y === next.y) {
          gameOver("\u54AC\u5230\u81EA\u5DF1\u4E86");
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
      resultTitle.textContent = "\u6E38\u620F\u7ED3\u675F";
      resultTitle.className = "loss";
      resultSub.textContent = reason + " \xB7 \u5F97\u5206 " + score + " \xB7 \u957F\u5EA6 " + snake.length + " \xB7 \u7528\u65F6 " + fmtDuration(endedMs);
      startButtonState(false);
      overlay.classList.remove("hidden");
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
      bg.addColorStop(0, "#fbf6ea");
      bg.addColorStop(1, "#f3ecdd");
      ctx2.fillStyle = bg;
      roundRect(ctx2, 0, 0, width, height, 10);
      ctx2.fill();
      ctx2.fillStyle = "rgba(154,133,98,0.16)";
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          ctx2.beginPath();
          ctx2.arc(x * cell + cell / 2, y * cell + cell / 2, Math.max(0.7, cell * 0.035), 0, Math.PI * 2);
          ctx2.fill();
        }
      }
      ctx2.fillStyle = "#b05430";
      ctx2.beginPath();
      ctx2.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell * 0.34, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = "#7a3a25";
      ctx2.beginPath();
      ctx2.arc(food.x * cell + cell * 0.42, food.y * cell + cell * 0.42, cell * 0.07, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.strokeStyle = "#2d6a4f";
      ctx2.lineWidth = Math.max(1.5, cell * 0.07);
      ctx2.beginPath();
      ctx2.moveTo(food.x * cell + cell * 0.55, food.y * cell + cell * 0.18);
      ctx2.quadraticCurveTo(food.x * cell + cell * 0.7, food.y * cell + cell * 0.02, food.x * cell + cell * 0.82, food.y * cell + cell * 0.12);
      ctx2.stroke();
      for (let i = snake.length - 1; i >= 0; i--) {
        const part = snake[i];
        const x = part.x * cell;
        const y = part.y * cell;
        const pad2 = cell * 0.09;
        const radius = cell * 0.25;
        const gradient = ctx2.createLinearGradient(x, y, x + cell, y + cell);
        if (i === 0) {
          gradient.addColorStop(0, "#377a5d");
          gradient.addColorStop(1, "#235640");
        } else {
          gradient.addColorStop(0, "#49876a");
          gradient.addColorStop(1, "#2c6048");
        }
        ctx2.fillStyle = gradient;
        roundRect(ctx2, x + pad2, y + pad2, cell - pad2 * 2, cell - pad2 * 2, radius);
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
          ctx2.fillStyle = "#f8f2e4";
          ctx2.beginPath();
          ctx2.arc(ex, ey, cell * 0.1, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.fillStyle = "#22201c";
          ctx2.beginPath();
          ctx2.arc(ex + forward.x * cell * 0.03, ey + forward.y * cell * 0.03, cell * 0.045, 0, Math.PI * 2);
          ctx2.fill();
        }
      }
      if (paused) {
        ctx2.fillStyle = "rgba(245,242,234,0.75)";
        roundRect(ctx2, 0, 0, width, height, 10);
        ctx2.fill();
        ctx2.fillStyle = "#24211c";
        ctx2.font = "500 " + Math.max(18, width * 0.045) + 'px Georgia, "Songti SC", serif';
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText("\u5DF2\u6682\u505C", width / 2, height / 2);
      }
    }
    function onKey(event) {
      const key = event.key.toLowerCase();
      if (key === " " || key === "spacebar") {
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
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right"
      };
      if (dirs[key]) {
        event.preventDefault();
        if (!started && !over) startGame();
        setDirection(dirs[key]);
      }
    }
    function onClick(event) {
      if (event.target.closest("[data-sn-start]")) {
        if (over || started && !paused) resetGame();
        startGame();
        return;
      }
      if (event.target.closest("[data-sn-pause]")) {
        togglePause();
        return;
      }
      const dirButton = event.target.closest("[data-dir]");
      if (dirButton) {
        if (!started && !over) startGame();
        setDirection(dirButton.dataset.dir);
      }
    }
    function resize() {
      const holder = root.querySelector(".board-holder");
      if (!holder) return;
      const maxByHeight = Math.max(300, window.innerHeight - 300);
      const width = Math.floor(Math.max(260, Math.min(holder.clientWidth, 520, maxByHeight)));
      const setup = setupCanvas(canvas, width, width);
      gfx = setup;
      cell = width / SIZE;
      draw();
    }
    root.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", resize);
    resize();
    resetGame();
    return function() {
      if (timer) clearInterval(timer);
      root.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", resize);
    };
  }
  var SIZE, START_SPEED, MIN_SPEED;
  var init_snake = __esm({
    "js/games/snake.js"() {
      init_util();
      init_canvas();
      SIZE = 24;
      START_SPEED = 150;
      MIN_SPEED = 65;
    }
  });

  // js/games/tetris.js
  var tetris_exports = {};
  __export(tetris_exports, {
    mount: () => mount4
  });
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
  function mount4(root, ctx) {
    let canvas = null;
    let nextCanvas = null;
    let holdCanvas = null;
    let gfx = null;
    let nextGfx = null;
    let holdGfx = null;
    let cell = 24;
    let board = [];
    function emptyBoard() {
      const rows = [];
      for (let y = 0; y < ROWS; y++) rows.push(new Array(COLS).fill(null));
      return rows;
    }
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
    root.innerHTML = '<div class="game-page" data-game="tetris"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">TETRIS</span><h1>\u4FC4\u7F57\u65AF\u65B9\u5757</h1><p class="sub">\u5806\u53E0\u65B9\u5757\u5E76\u6D88\u884C\u3002\u6BCF\u6D88 10 \u884C\u63D0\u5347\u4E00\u4E2A\u7B49\u7EA7\uFF0C\u4E0B\u843D\u901F\u5EA6\u4E5F\u4F1A\u53D8\u5FEB\u3002</p></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u5F97\u5206 <strong id="tt-score">0</strong></span><span class="hud-item">\u6D88\u884C <strong id="tt-lines">0</strong></span><span class="hud-item">\u7B49\u7EA7 <strong id="tt-level">1</strong></span><span class="spacer"></span><span class="hud-item" id="tt-status">\u7B49\u5F85\u5F00\u59CB</span><button type="button" class="btn primary sm hud-start" data-tt-start>\u5F00\u59CB\u6E38\u620F</button></div><div class="board-holder" style="max-width:380px"><canvas id="tt-canvas" aria-label="\u4FC4\u7F57\u65AF\u65B9\u5757\u68CB\u76D8"></canvas></div><div class="overlay" id="tt-overlay"><div class="overlay-card"><div class="result-eyebrow">TETRIS</div><h2 id="tt-result">\u51C6\u5907\u597D\u4E86\u5417</h2><p id="tt-result-sub">\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u76F4\u63A5\u843D\u4E0B\uFF0CC \u6682\u5B58\u65B9\u5757\u3002\u6D88\u884C\u5F97\u5206\uFF0C\u8FDE\u51FB\u6709\u989D\u5916\u5956\u52B1\u3002</p><div class="overlay-actions"><button type="button" class="btn primary" data-tt-start>\u5F00\u59CB\u6E38\u620F</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u672C\u5C40</h3><div class="score-display"><span id="tt-score-big">0</span><small>\u5206</small></div><div class="game-actions" style="margin-top:12px"><button type="button" class="btn primary full" data-tt-start>\u5F00\u59CB / \u91CD\u5F00</button><button type="button" class="btn ghost full" data-tt-pause>\u6682\u505C</button></div></div><div class="side-card"><h3>\u51FA\u5757</h3><div class="next-box" style="flex-direction:column;align-items:stretch;gap:8px;border:0;background:transparent;padding:0"><div class="next-box"><canvas id="tt-next" aria-label="\u63A5\u4E0B\u6765\u7684\u65B9\u5757"></canvas><div class="next-meta"><b>\u63A5\u4E0B\u6765</b>\u4E09\u4E2A\u65B9\u5757</div></div><div class="next-box"><canvas id="tt-hold" aria-label="\u6682\u5B58\u65B9\u5757"></canvas><div class="next-meta"><b>\u6682\u5B58</b>\u6309 C \u4EA4\u6362</div></div></div></div><div class="side-card"><h3>\u64CD\u4F5C</h3><p class="hint" style="margin-top:0"><b>\u2190 \u2192</b> \u79FB\u52A8 \xB7 <b>\u2193</b> \u52A0\u901F \xB7 <b>\u2191 / X</b> \u65CB\u8F6C \xB7 <b>Z</b> \u53CD\u5411\u65CB\u8F6C \xB7 <b>\u7A7A\u683C</b> \u76F4\u843D \xB7 <b>C</b> \u6682\u5B58 \xB7 <b>P</b> \u6682\u505C</p><div class="touch-pad tetris-pad"><button type="button" data-tt-action="left" aria-label="\u5DE6\u79FB">\u2190</button><button type="button" data-tt-action="right" aria-label="\u53F3\u79FB">\u2192</button><button type="button" data-tt-action="down" aria-label="\u4E0B\u79FB">\u2193</button><button type="button" data-tt-action="rotate" aria-label="\u65CB\u8F6C">\u21BB</button><button type="button" data-tt-action="drop" aria-label="\u76F4\u843D">\u2913</button><button type="button" data-tt-action="hold" aria-label="\u6682\u5B58">C</button></div></div></aside></div></div>';
    canvas = root.querySelector("#tt-canvas");
    nextCanvas = root.querySelector("#tt-next");
    holdCanvas = root.querySelector("#tt-hold");
    const overlay = root.querySelector("#tt-overlay");
    const resultTitle = root.querySelector("#tt-result");
    const resultSub = root.querySelector("#tt-result-sub");
    const scoreEl = root.querySelector("#tt-score");
    const scoreBig = root.querySelector("#tt-score-big");
    const linesEl = root.querySelector("#tt-lines");
    const levelEl = root.querySelector("#tt-level");
    const statusEl = root.querySelector("#tt-status");
    const pauseButton = root.querySelector("[data-tt-pause]");
    const hudStart = root.querySelector(".hud-start");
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
      const matrix = definition.matrix.map(function(row) {
        return row.slice();
      });
      return {
        type,
        color: definition.color,
        matrix,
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
        gameOver("\u65B9\u5757\u5806\u5230\u4E86\u9876");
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
      overlay.classList.add("hidden");
      resultTitle.textContent = "\u51C6\u5907\u597D\u4E86\u5417";
      resultTitle.className = "";
      resultSub.textContent = "\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u7A7A\u683C\u76F4\u63A5\u843D\u4E0B\uFF0CC \u6682\u5B58\u65B9\u5757\u3002\u6D88\u884C\u5F97\u5206\uFF0C\u8FDE\u51FB\u6709\u989D\u5916\u5956\u52B1\u3002";
      const startBtn = overlay.querySelector(".overlay-actions .btn");
      if (startBtn) startBtn.textContent = "\u5F00\u59CB\u6E38\u620F";
    }
    function startGame() {
      if (over) resetGame();
      if (started && !paused) return;
      if (paused) {
        pausedTotal += Date.now() - pauseAt;
        paused = false;
        pausedTotal = Math.max(0, pausedTotal);
        overlay.classList.add("hidden");
        paintHud();
        schedule();
        draw();
        return;
      }
      started = true;
      startTime = Date.now();
      pausedTotal = 0;
      startTime = Date.now();
      overlay.classList.add("hidden");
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
        gameOver("\u65B9\u5757\u5806\u5230\u4E86\u9876");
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
      resultTitle.textContent = "\u672C\u5C40\u7ED3\u675F";
      resultTitle.className = "loss";
      resultSub.textContent = "\u5F97\u5206 " + score.toLocaleString("zh-CN") + " \xB7 \u6D88\u884C " + lines + " \xB7 \u7B49\u7EA7 " + level + " \xB7 \u7528\u65F6 " + fmtDuration(endedMs) + (reason ? " \xB7 " + reason : "");
      const startBtn = overlay.querySelector(".overlay-actions .btn");
      if (startBtn) startBtn.textContent = "\u518D\u6765\u4E00\u5C40";
      overlay.classList.remove("hidden");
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
      scoreEl.textContent = score.toLocaleString("zh-CN");
      scoreBig.textContent = score.toLocaleString("zh-CN");
      linesEl.textContent = String(lines);
      levelEl.textContent = String(level);
      statusEl.textContent = over ? "\u5DF2\u7ED3\u675F" : paused ? "\u5DF2\u6682\u505C" : started ? "\u8FDB\u884C\u4E2D" : "\u7B49\u5F85\u5F00\u59CB";
      if (pauseButton) pauseButton.textContent = paused ? "\u7EE7\u7EED" : "\u6682\u505C";
      if (hudStart) hudStart.textContent = over ? "\u518D\u6765\u4E00\u5C40" : paused ? "\u7EE7\u7EED" : started ? "\u91CD\u65B0\u5F00\u59CB" : "\u5F00\u59CB\u6E38\u620F";
    }
    function draw() {
      if (!gfx) return;
      const ctx2 = gfx.ctx;
      const width = gfx.width;
      const height = gfx.height;
      cell = width / COLS;
      ctx2.clearRect(0, 0, width, height);
      const bg = ctx2.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#fbf6eb");
      bg.addColorStop(1, "#f3ebdb");
      ctx2.fillStyle = bg;
      roundRect(ctx2, 0, 0, width, height, 8);
      ctx2.fill();
      ctx2.strokeStyle = "rgba(160,140,105,0.14)";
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
        ctx2.fillStyle = "rgba(245,242,234,0.78)";
        roundRect(ctx2, 0, 0, width, height, 8);
        ctx2.fill();
        ctx2.fillStyle = "#24211c";
        ctx2.font = '500 22px Georgia, "Songti SC", serif';
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText("\u5DF2\u6682\u505C", width / 2, height / 2);
      }
    }
    function drawBlock(ctx2, x, y, color, alpha) {
      if (y < 0) return;
      const pad2 = Math.max(1, cell * 0.06);
      ctx2.globalAlpha = alpha === void 0 ? 1 : alpha;
      ctx2.fillStyle = color;
      roundRect(ctx2, x * cell + pad2, y * cell + pad2, cell - pad2 * 2, cell - pad2 * 2, Math.max(2, cell * 0.14));
      ctx2.fill();
      ctx2.fillStyle = "rgba(255,255,255,0.28)";
      roundRect(ctx2, x * cell + pad2 + 2, y * cell + pad2 + 2, cell * 0.32, Math.max(1.5, cell * 0.08), 2);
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
        const size = Math.min(14, width * 0.55 / Math.max(bw, 1), (slot - 12) / Math.max(bh, 1));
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
            ctx2.fillStyle = "rgba(255,255,255,0.25)";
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
      const holder = root.querySelector(".board-holder");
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
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].indexOf(lower) >= 0) event.preventDefault();
      if (!started || over) {
        if (lower === " " && !over) startGame();
        return;
      }
      if (lower === "p") {
        togglePause();
        return;
      }
      if (paused) return;
      if (key === "ArrowLeft" || lower === "a") move(-1);
      else if (key === "ArrowRight" || lower === "d") move(1);
      else if (key === "ArrowDown" || lower === "s") softDrop();
      else if (key === "ArrowUp" || lower === "x") rotate(true);
      else if (lower === "z") rotate(false);
      else if (lower === " ") hardDrop();
      else if (lower === "c") holdPiece();
    }
    function onClick(event) {
      if (event.target.closest("[data-tt-start]")) {
        if (over || started && !paused) resetGame();
        startGame();
        return;
      }
      if (event.target.closest("[data-tt-pause]")) {
        togglePause();
        return;
      }
      const action = event.target.closest("[data-tt-action]");
      if (!action) return;
      const value = action.dataset.ttAction;
      if (value === "left") move(-1);
      else if (value === "right") move(1);
      else if (value === "down") softDrop();
      else if (value === "rotate") rotate(true);
      else if (value === "drop") hardDrop();
      else if (value === "hold") holdPiece();
    }
    root.addEventListener("click", onClick);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("resize", resize);
    resetGame();
    resize();
    return function() {
      if (timer) clearInterval(timer);
      root.removeEventListener("click", onClick);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", resize);
    };
  }
  var COLS, ROWS, PIECES, TYPES, LINE_SCORES;
  var init_tetris = __esm({
    "js/games/tetris.js"() {
      init_util();
      init_canvas();
      COLS = 10;
      ROWS = 20;
      PIECES = {
        I: { color: "#4d8ea6", matrix: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]] },
        O: { color: "#b58a34", matrix: [[1, 1], [1, 1]] },
        T: { color: "#7d5a9e", matrix: [[0, 1, 0], [1, 1, 1], [0, 0, 0]] },
        S: { color: "#4f8a63", matrix: [[0, 1, 1], [1, 1, 0], [0, 0, 0]] },
        Z: { color: "#b25a45", matrix: [[1, 1, 0], [0, 1, 1], [0, 0, 0]] },
        J: { color: "#466d9c", matrix: [[1, 0, 0], [1, 1, 1], [0, 0, 0]] },
        L: { color: "#b27a3c", matrix: [[0, 0, 1], [1, 1, 1], [0, 0, 0]] }
      };
      TYPES = ["I", "O", "T", "S", "Z", "J", "L"];
      LINE_SCORES = [0, 100, 300, 500, 800];
    }
  });

  // js/engines/gomoku.js
  function cellName(index) {
    const row = Math.floor(index / BOARD_SIZE);
    const col = index % BOARD_SIZE;
    return String.fromCharCode(65 + col) + String(BOARD_SIZE - row);
  }
  function winningLine(board, index, color) {
    if (index < 0 || index >= BOARD_SIZE * BOARD_SIZE || board[index] !== color) return null;
    const row = Math.floor(index / BOARD_SIZE);
    const col = index % BOARD_SIZE;
    for (const dir of DIRECTIONS) {
      const line = [index];
      for (const sign of [-1, 1]) {
        let r = row + dir[0] * sign;
        let c = col + dir[1] * sign;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) {
          const at = r * BOARD_SIZE + c;
          if (board[at] !== color) break;
          line.push(at);
          r += dir[0] * sign;
          c += dir[1] * sign;
        }
      }
      if (line.length >= 5) {
        line.sort(function(a, b) {
          return a - b;
        });
        return line;
      }
    }
    return null;
  }
  var BOARD_SIZE, EMPTY, BLACK, WHITE, DIRECTIONS, Gomoku;
  var init_gomoku = __esm({
    "js/engines/gomoku.js"() {
      BOARD_SIZE = 15;
      EMPTY = 0;
      BLACK = 1;
      WHITE = 2;
      DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1]];
      Gomoku = class _Gomoku {
        constructor() {
          this.reset();
        }
        reset() {
          this.board = new Array(BOARD_SIZE * BOARD_SIZE).fill(EMPTY);
          this.turn = BLACK;
          this.lastMove = null;
          this.winner = 0;
          this.over = false;
          this.winLine = null;
          this.moveLog = [];
          return this;
        }
        clone() {
          const copy = Object.create(_Gomoku.prototype);
          copy.board = this.board.slice();
          copy.turn = this.turn;
          copy.lastMove = this.lastMove;
          copy.winner = this.winner;
          copy.over = this.over;
          copy.winLine = this.winLine ? this.winLine.slice() : null;
          copy.moveLog = this.moveLog.slice();
          return copy;
        }
        place(index, color) {
          const stone = color || this.turn;
          if (this.over) return false;
          if (!Number.isInteger(index) || index < 0 || index >= this.board.length) return false;
          if (this.board[index] !== EMPTY) return false;
          if (stone !== this.turn) return false;
          this.board[index] = stone;
          this.lastMove = index;
          this.moveLog.push((stone === BLACK ? "\u9ED1 " : "\u767D ") + cellName(index));
          const line = winningLine(this.board, index, stone);
          if (line) {
            this.over = true;
            this.winner = stone;
            this.winLine = line;
            return true;
          }
          if (this.board.every(function(cell) {
            return cell !== EMPTY;
          })) {
            this.over = true;
            this.winner = 0;
            return true;
          }
          this.turn = stone === BLACK ? WHITE : BLACK;
          return true;
        }
        status() {
          return {
            over: this.over,
            winner: this.winner,
            reason: this.over ? this.winner ? "five" : "full" : "",
            winLine: this.winLine ? this.winLine.slice() : null
          };
        }
        serialize() {
          return {
            board: this.board.slice(),
            turn: this.turn,
            lastMove: this.lastMove,
            moveLog: this.moveLog.slice(),
            status: this.status()
          };
        }
        loadState(state) {
          this.board = Array.isArray(state.board) ? state.board.slice() : this.board;
          this.turn = state.turn || BLACK;
          this.lastMove = state.lastMove === void 0 ? null : state.lastMove;
          this.moveLog = Array.isArray(state.moveLog) ? state.moveLog.slice() : [];
          const status = state.status || {};
          this.over = Boolean(status.over);
          this.winner = status.winner || 0;
          this.winLine = Array.isArray(status.winLine) ? status.winLine.slice() : null;
          return this;
        }
      };
    }
  });

  // js/engines/gomoku-ai.js
  function inBounds(row, col) {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }
  function patternScore(board, index, color) {
    const row = Math.floor(index / BOARD_SIZE);
    const col = index % BOARD_SIZE;
    let total = 0;
    for (const dir of DIRECTIONS2) {
      for (let start = -4; start <= 0; start++) {
        let own = 0;
        let blocked = false;
        for (let k = 0; k < 5; k++) {
          const r = row + dir[0] * (start + k);
          const c = col + dir[1] * (start + k);
          if (!inBounds(r, c)) {
            blocked = true;
            break;
          }
          const value = board[r * BOARD_SIZE + c];
          if (value === 0) continue;
          if (value !== color) {
            blocked = true;
            break;
          }
          own += 1;
        }
        if (!blocked) total += WINDOW_WEIGHTS[own];
      }
    }
    return total;
  }
  function candidateCells(board) {
    const cells = [];
    let stones = 0;
    for (let i = 0; i < board.length; i++) if (board[i]) stones += 1;
    if (stones === 0) return [Math.floor(board.length / 2)];
    const seen = /* @__PURE__ */ new Set();
    for (let i = 0; i < board.length; i++) {
      if (!board[i]) continue;
      const row = Math.floor(i / BOARD_SIZE);
      const col = i % BOARD_SIZE;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const r = row + dr;
          const c = col + dc;
          if (!inBounds(r, c)) continue;
          const at = r * BOARD_SIZE + c;
          if (board[at] || seen.has(at)) continue;
          seen.add(at);
          cells.push(at);
        }
      }
    }
    return cells;
  }
  function findWinningCell(board, color, cells) {
    for (const cell of cells) {
      board[cell] = color;
      const line = winningLine(board, cell, color);
      board[cell] = 0;
      if (line) return cell;
    }
    return -1;
  }
  function scoreCandidates(board, color, opponent, cells, defensiveWeight) {
    const scored = [];
    for (const cell of cells) {
      const attack = patternScore(board, cell, color);
      const defense = patternScore(board, cell, opponent);
      const row = Math.floor(cell / BOARD_SIZE);
      const col = cell % BOARD_SIZE;
      const center = 7 - Math.abs(row - 7) + (7 - Math.abs(col - 7));
      const value = attack + defense * defensiveWeight + center * 2 + Math.random() * 3;
      scored.push({ cell, value, attack, defense });
    }
    scored.sort(function(a, b) {
      return b.value - a.value;
    });
    return scored;
  }
  var DIRECTIONS2, WINDOW_WEIGHTS, GomokuAI;
  var init_gomoku_ai = __esm({
    "js/engines/gomoku-ai.js"() {
      init_gomoku();
      DIRECTIONS2 = [[0, 1], [1, 0], [1, 1], [1, -1]];
      WINDOW_WEIGHTS = [0, 1, 12, 120, 1200, 1e5];
      GomokuAI = class {
        constructor(level) {
          this.level = Math.max(1, Math.min(3, Number(level) || 2));
        }
        chooseMove(game) {
          const board = game.board;
          const aiColor = game.turn;
          const humanColor = aiColor === BLACK ? WHITE : BLACK;
          let cells = candidateCells(board);
          if (!cells.length) return null;
          const winNow = findWinningCell(board, aiColor, cells);
          if (winNow >= 0) return winNow;
          const blockNow = findWinningCell(board, humanColor, cells);
          if (blockNow >= 0) return blockNow;
          if (this.level === 1) {
            const scored2 = scoreCandidates(board, aiColor, humanColor, cells, 0.55);
            const pool = scored2.slice(0, Math.min(6, scored2.length));
            return pool[Math.floor(Math.random() * pool.length)].cell;
          }
          let scored = scoreCandidates(board, aiColor, humanColor, cells, 0.95);
          if (this.level === 2) {
            return scored[0].cell;
          }
          const top = scored.slice(0, 12);
          let best = top[0].cell;
          let bestValue = -Infinity;
          for (const entry of top) {
            board[entry.cell] = aiColor;
            const opponentWin = winningLine(board, entry.cell, aiColor);
            if (opponentWin) {
              board[entry.cell] = 0;
              return entry.cell;
            }
            const replyCells = candidateCells(board);
            const humanWin = findWinningCell(board, humanColor, replyCells);
            let value;
            if (humanWin >= 0) {
              value = -1e9;
            } else {
              const replies = scoreCandidates(board, humanColor, aiColor, replyCells, 0.9);
              const reply = replies.length ? replies[0] : null;
              value = entry.attack - (reply ? reply.attack : 0) * 0.82 + entry.defense * 0.35;
            }
            board[entry.cell] = 0;
            if (value > bestValue) {
              bestValue = value;
              best = entry.cell;
            }
          }
          return best;
        }
      };
    }
  });

  // js/games/gomoku.js
  var gomoku_exports = {};
  __export(gomoku_exports, {
    mount: () => mount5
  });
  function mount5(root, ctx) {
    let game = new Gomoku();
    let mode = "ai";
    let aiLevel = 2;
    let aiTimer = null;
    let busy = false;
    let hover = -1;
    let canvas = null;
    let gfx = null;
    let geom = null;
    let disposed = false;
    root.innerHTML = '<div class="game-page" data-game="gomoku"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">GOMOKU</span><h1>\u4E94\u5B50\u68CB</h1><p class="sub">\u9ED1\u5148\u767D\u540E\uFF0C\u7387\u5148\u8FDE\u6210\u4E94\u5B50\u8005\u80DC\u3002\u53EF\u4EBA\u673A\u5BF9\u6218\uFF0C\u4E5F\u53EF\u5728\u540C\u4E00\u53F0\u7535\u8111\u4E0A\u8F6E\u6D41\u843D\u5B50\u3002</p></div><div class="mode-tabs" id="gomoku-modes"><button type="button" data-mode="ai" class="active">\u4EBA\u673A\u5BF9\u6218</button><button type="button" data-mode="local">\u672C\u5730\u53CC\u4EBA</button></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u624B\u6570 <strong id="gomoku-count">0</strong></span><span class="hud-item">\u8F6E\u5230 <strong id="gomoku-turn">\u9ED1\u65B9</strong></span><span class="spacer"></span><span class="hud-item" id="gomoku-mode-label">\u4EBA\u673A\u5BF9\u6218</span></div><div class="board-holder"><canvas id="gomoku-canvas" class="pointer" aria-label="\u4E94\u5B50\u68CB\u68CB\u76D8"></canvas></div><div class="overlay hidden" id="gomoku-overlay"><div class="overlay-card"><div class="result-eyebrow">GOMOKU</div><h2 id="gomoku-result">\u9ED1\u65B9\u80DC</h2><p id="gomoku-result-sub"></p><div id="gomoku-extra"></div><div class="overlay-actions" id="gomoku-overlay-actions"></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u5BF9\u5C40</h3><div class="players" id="gomoku-players"></div><p class="status-line" id="gomoku-status">\u8F6E\u5230\u4F60\u843D\u5B50\u3002</p></div><div class="side-card"><h3>\u64CD\u4F5C</h3><div id="gomoku-controls"></div></div><div class="side-card"><h3>\u68CB\u8C31</h3><div class="move-list single-col" id="gomoku-moves"></div></div></aside></div></div>';
    canvas = root.querySelector("#gomoku-canvas");
    const countEl = root.querySelector("#gomoku-count");
    const turnEl = root.querySelector("#gomoku-turn");
    const modeLabel = root.querySelector("#gomoku-mode-label");
    const playersEl = root.querySelector("#gomoku-players");
    const statusEl = root.querySelector("#gomoku-status");
    const controlsEl = root.querySelector("#gomoku-controls");
    const movesEl = root.querySelector("#gomoku-moves");
    const overlay = root.querySelector("#gomoku-overlay");
    const resultTitle = root.querySelector("#gomoku-result");
    const resultSub = root.querySelector("#gomoku-result-sub");
    const extraEl = root.querySelector("#gomoku-extra");
    const overlayActions = root.querySelector("#gomoku-overlay-actions");
    function modeName() {
      return mode === "ai" ? "\u4EBA\u673A\u5BF9\u6218" : "\u672C\u5730\u53CC\u4EBA";
    }
    function isMyTurn() {
      if (game.over) return false;
      if (mode === "ai") return !busy && game.turn === BLACK;
      return true;
    }
    function activeColor() {
      return game.turn;
    }
    function playerRow(options) {
      const active = options.active ? " active" : "";
      const tag = options.tag ? '<span class="turn-indicator">' + esc(options.tag) + "</span>" : "";
      return '<div class="player-row' + active + '"><span class="player-dot ' + options.dot + '"></span><div class="player-main"><span class="player-name">' + options.nameHtml + '</span><span class="player-meta">' + options.meta + "</span></div>" + tag + "</div>";
    }
    function renderPlayers() {
      const active = activeColor();
      playersEl.innerHTML = playerRow({
        nameHtml: mode === "ai" ? '\u4F60 <span class="muted" style="font-weight:400">\u9ED1\u65B9</span>' : "\u9ED1\u65B9",
        meta: mode === "ai" ? "\u6267\u9ED1\u5148\u884C" : "\u5148\u624B",
        dot: "black",
        active: active === BLACK,
        tag: active === BLACK ? "\u843D\u5B50" : ""
      }) + playerRow({
        nameHtml: mode === "ai" ? '\u7535\u8111 <span class="muted" style="font-weight:400">\u767D\u65B9</span>' : "\u767D\u65B9",
        meta: mode === "ai" ? "\u7B49\u7EA7 \xB7 " + AI_LEVELS[aiLevel - 1].name : "\u540E\u624B",
        dot: "white",
        active: active === WHITE,
        tag: active === WHITE ? "\u843D\u5B50" : ""
      });
    }
    function renderStatus() {
      if (game.over) {
        const winner = game.winner;
        statusEl.textContent = winner === BLACK ? "\u9ED1\u65B9\u4E94\u5B50\u8FDE\u73E0\uFF0C\u83B7\u80DC\u3002" : winner === WHITE ? "\u767D\u65B9\u4E94\u5B50\u8FDE\u73E0\uFF0C\u83B7\u80DC\u3002" : "\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u548C\u68CB\u3002";
      } else if (busy) {
        statusEl.innerHTML = "\u7535\u8111\u6B63\u5728\u601D\u8003\u2026";
      } else if (game.turn === BLACK) {
        statusEl.textContent = mode === "ai" ? "\u8F6E\u5230\u4F60\u843D\u5B50\uFF08\u9ED1\uFF09\u3002" : "\u9ED1\u65B9\u843D\u5B50\u3002";
      } else {
        statusEl.textContent = mode === "ai" ? "\u7535\u8111\u843D\u5B50\u3002" : "\u767D\u65B9\u843D\u5B50\u3002";
      }
    }
    function renderHud() {
      countEl.textContent = String(game.moveLog.length);
      modeLabel.textContent = modeName();
      turnEl.textContent = game.over ? "\u2014" : game.turn === BLACK ? "\u9ED1\u65B9" : "\u767D\u65B9";
    }
    function renderMoves() {
      if (!game.moveLog.length) {
        movesEl.innerHTML = '<div class="moves-empty">\u8FD8\u6CA1\u6709\u843D\u5B50\u3002</div>';
        return;
      }
      const list = game.moveLog.slice(-30);
      const offset = game.moveLog.length - list.length;
      movesEl.innerHTML = list.map(function(item, index) {
        return '<div class="move-item"><span class="move-no">' + (offset + index + 1) + '</span><span class="move-san">' + esc(item) + "</span></div>";
      }).join("");
      movesEl.scrollTop = movesEl.scrollHeight;
    }
    function renderControls() {
      if (mode === "ai") {
        controlsEl.innerHTML = '<div class="field-inline"><span>\u7535\u8111\u96BE\u5EA6</span><span></span></div><div class="segmented">' + AI_LEVELS.map(function(item) {
          return '<button type="button" data-level="' + item.level + '" class="' + (item.level === aiLevel ? "active" : "") + '">' + esc(item.name) + "</button>";
        }).join("") + '</div><div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4F60\u6267\u9ED1\u5148\u884C\uFF0C\u7535\u8111\u6267\u767D\u3002' + esc(AI_LEVELS[aiLevel - 1].note) + "\u3002</p>";
        return;
      }
      controlsEl.innerHTML = '<div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4E24\u4F4D\u68CB\u624B\u5171\u7528\u8FD9\u4E00\u5757\u68CB\u76D8\uFF0C\u9ED1\u65B9\u5148\u884C\u3002</p>';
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
      overlay.classList.add("hidden");
      hover = -1;
      renderAll();
    }
    function finishLocal(status) {
      const winner = status.winner;
      let title = "\u548C\u68CB";
      let sub = "\u68CB\u76D8\u5DF2\u6EE1\uFF0C\u53CC\u65B9\u5E73\u5206\u79CB\u8272\u3002";
      if (winner) {
        if (mode === "ai") {
          title = winner === BLACK ? "\u4F60\u8D62\u4E86" : "\u7535\u8111\u8D62\u4E86";
          sub = (winner === BLACK ? "\u6267\u9ED1" : "\u6267\u767D") + "\u4E94\u5B50\u8FDE\u73E0\uFF0C\u5171 " + game.moveLog.length + " \u624B\u3002";
        } else {
          title = winner === BLACK ? "\u9ED1\u65B9\u80DC" : "\u767D\u65B9\u80DC";
          sub = "\u4E94\u5B50\u8FDE\u73E0\uFF0C\u5171 " + game.moveLog.length + " \u624B\u3002";
        }
      }
      resultTitle.textContent = title;
      resultTitle.className = winner ? mode === "ai" && winner === WHITE ? "loss" : "win" : "";
      resultSub.textContent = sub;
      extraEl.innerHTML = "";
      overlayActions.innerHTML = '<button type="button" class="btn primary" data-restart>\u518D\u6765\u4E00\u5C40</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a>';
      overlay.classList.remove("hidden");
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
      if (mode === "ai" && game.turn === WHITE) {
        busy = true;
        renderPlayers();
        renderStatus();
        if (aiTimer) clearTimeout(aiTimer);
        aiTimer = setTimeout(function() {
          aiTimer = null;
          if (disposed || mode !== "ai" || game.over || game.turn !== WHITE) {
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
      bg.addColorStop(0, "#f1e2c4");
      bg.addColorStop(1, "#e7d1a8");
      ctx2.fillStyle = bg;
      roundRect(ctx2, 0, 0, width, height, 10);
      ctx2.fill();
      const pad2 = Math.max(20, width * 0.052);
      const step = (width - pad2 * 2) / 14;
      geom = { pad: pad2, step };
      const end = pad2 + step * 14;
      const radius = Math.max(1.2, step * 0.43);
      ctx2.strokeStyle = "rgba(125,93,55,0.65)";
      ctx2.lineWidth = 1;
      for (let i = 0; i < 15; i++) {
        const at = pad2 + step * i;
        ctx2.beginPath();
        ctx2.moveTo(pad2, at);
        ctx2.lineTo(end, at);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(at, pad2);
        ctx2.lineTo(at, end);
        ctx2.stroke();
      }
      ctx2.fillStyle = "rgba(112,82,47,0.72)";
      const stars = [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]];
      for (const star of stars) {
        ctx2.beginPath();
        ctx2.arc(pad2 + step * star[0], pad2 + step * star[1], Math.max(1.6, step * 0.08), 0, Math.PI * 2);
        ctx2.fill();
      }
      ctx2.fillStyle = "rgba(108,82,52,0.6)";
      ctx2.font = Math.max(8, Math.min(11, step * 0.34)) + 'px "Segoe UI", sans-serif';
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      for (let i = 0; i < 15; i++) {
        ctx2.fillText(String.fromCharCode(65 + i), pad2 + step * i, height - pad2 * 0.34);
        ctx2.fillText(String(15 - i), pad2 * 0.34, pad2 + step * i);
      }
      if (hover >= 0 && !game.over && canClick() && game.board[hover] === 0) {
        const row = Math.floor(hover / 15);
        const col = hover % 15;
        ctx2.globalAlpha = 0.32;
        drawStone(ctx2, pad2 + col * step, pad2 + row * step, radius, game.turn);
        ctx2.globalAlpha = 1;
      }
      for (let i = 0; i < game.board.length; i++) {
        const value = game.board[i];
        if (!value) continue;
        const row = Math.floor(i / 15);
        const col = i % 15;
        drawStone(ctx2, pad2 + col * step, pad2 + row * step, radius, value);
        if (game.lastMove === i) {
          ctx2.fillStyle = value === BLACK ? "#e9d8b6" : "#b05430";
          ctx2.beginPath();
          ctx2.arc(pad2 + col * step, pad2 + row * step, Math.max(2, step * 0.075), 0, Math.PI * 2);
          ctx2.fill();
        }
      }
      if (game.winLine && game.winLine.length >= 5) {
        ctx2.strokeStyle = "#b4862f";
        ctx2.lineWidth = Math.max(2, step * 0.08);
        for (const index of game.winLine) {
          const row = Math.floor(index / 15);
          const col = index % 15;
          ctx2.beginPath();
          ctx2.arc(pad2 + col * step, pad2 + row * step, radius + Math.max(2, step * 0.09), 0, Math.PI * 2);
          ctx2.stroke();
        }
      }
    }
    function drawStone(ctx2, x, y, radius, color) {
      ctx2.save();
      ctx2.shadowColor = "rgba(74,55,30,0.28)";
      ctx2.shadowBlur = radius * 0.55;
      ctx2.shadowOffsetY = radius * 0.22;
      const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.15, x, y, radius * 1.1);
      if (color === BLACK) {
        gradient.addColorStop(0, "#5a554b");
        gradient.addColorStop(0.6, "#302d27");
        gradient.addColorStop(1, "#1e1c18");
        ctx2.fillStyle = gradient;
      } else {
        gradient.addColorStop(0, "#fffdf6");
        gradient.addColorStop(0.7, "#f2ead8");
        gradient.addColorStop(1, "#d9cfba");
        ctx2.fillStyle = gradient;
      }
      ctx2.beginPath();
      ctx2.arc(x, y, radius, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.restore();
      if (color === WHITE) {
        ctx2.strokeStyle = "rgba(150,132,104,0.5)";
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        ctx2.arc(x, y, radius - 0.5, 0, Math.PI * 2);
        ctx2.stroke();
      }
      ctx2.fillStyle = "rgba(255,255,255,0.18)";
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
      for (const button of root.querySelectorAll("[data-mode]")) {
        button.classList.toggle("active", button.dataset.mode === mode);
      }
    }
    function switchMode(next) {
      if (next === mode) return;
      if (next !== "ai" && next !== "local") return;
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
      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        switchMode(modeButton.dataset.mode);
        return;
      }
      if (event.target.closest("[data-restart]")) {
        newGame();
        return;
      }
      const levelButton = event.target.closest("[data-level]");
      if (levelButton) {
        aiLevel = Number(levelButton.dataset.level);
        renderControls();
        renderPlayers();
      }
    }
    function resize() {
      const holder = root.querySelector(".board-holder");
      if (!holder) return;
      const maxByHeight = Math.max(320, window.innerHeight - 300);
      const width = Math.floor(Math.max(280, Math.min(holder.clientWidth, 540, maxByHeight)));
      gfx = setupCanvas(canvas, width, width);
      draw();
    }
    root.addEventListener("click", onClick);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onCanvasClick);
    window.addEventListener("resize", resize);
    resize();
    newGame();
    return function() {
      disposed = true;
      if (aiTimer) clearTimeout(aiTimer);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onCanvasClick);
      window.removeEventListener("resize", resize);
    };
  }
  var init_gomoku2 = __esm({
    "js/games/gomoku.js"() {
      init_gomoku();
      init_gomoku_ai();
      init_games_meta();
      init_util();
      init_canvas();
    }
  });

  // js/engines/chess.js
  function colorOf(piece) {
    return piece === piece.toUpperCase() ? "w" : "b";
  }
  function opposite(color) {
    return color === "w" ? "b" : "w";
  }
  function algToIndex(square) {
    if (typeof square !== "string" || square.length < 2) return -1;
    const file = FILES.indexOf(square[0]);
    const rank = 8 - Number(square[1]);
    if (file < 0 || !Number.isInteger(rank) || rank < 0 || rank > 7) return -1;
    return rank * 8 + file;
  }
  function indexToAlg(index) {
    return FILES[index % 8] + String(8 - Math.floor(index / 8));
  }
  function inBoard(row, col) {
    return row >= 0 && row < 8 && col >= 0 && col < 8;
  }
  var FILES, START_FEN, KNIGHT_OFFSETS, KING_OFFSETS, BISHOP_DIRS, ROOK_DIRS, Chess;
  var init_chess = __esm({
    "js/engines/chess.js"() {
      FILES = "abcdefgh";
      START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
      KNIGHT_OFFSETS = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      KING_OFFSETS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
      BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      Chess = class _Chess {
        constructor(fen) {
          this.load(fen || START_FEN);
        }
        load(fen) {
          const parts = String(fen).trim().split(/\s+/);
          const placement = parts[0] || START_FEN.split(" ")[0];
          this.board = new Array(64).fill("");
          let row = 0;
          let col = 0;
          for (const ch of placement) {
            if (ch === "/") {
              row += 1;
              col = 0;
            } else if (ch >= "1" && ch <= "8") {
              col += Number(ch);
            } else {
              if (row < 8 && col < 8) this.board[row * 8 + col] = ch;
              col += 1;
            }
          }
          this.turn = parts[1] === "b" ? "b" : "w";
          const rights = parts[2] && parts[2] !== "-" ? parts[2] : "";
          this.castling = {
            K: rights.indexOf("K") >= 0,
            Q: rights.indexOf("Q") >= 0,
            k: rights.indexOf("k") >= 0,
            q: rights.indexOf("q") >= 0
          };
          this.ep = parts[3] && parts[3] !== "-" ? algToIndex(parts[3]) : -1;
          this.halfmove = Number(parts[4]) || 0;
          this.fullmove = Number(parts[5]) || 1;
          this.history = [];
          this.moveLog = [];
          this.lastMove = null;
          return this;
        }
        clone() {
          const copy = Object.create(_Chess.prototype);
          copy.board = this.board.slice();
          copy.turn = this.turn;
          copy.castling = { K: this.castling.K, Q: this.castling.Q, k: this.castling.k, q: this.castling.q };
          copy.ep = this.ep;
          copy.halfmove = this.halfmove;
          copy.fullmove = this.fullmove;
          copy.history = [];
          copy.moveLog = [];
          copy.lastMove = this.lastMove;
          return copy;
        }
        kingSquare(color) {
          const target = color === "w" ? "K" : "k";
          for (let i = 0; i < 64; i++) {
            if (this.board[i] === target) return i;
          }
          return -1;
        }
        inCheck(color) {
          const king = this.kingSquare(color);
          if (king < 0) return false;
          return this.isAttacked(king, opposite(color));
        }
        isAttacked(square, byColor) {
          if (square < 0) return false;
          const row = Math.floor(square / 8);
          const col = square % 8;
          const pawn = byColor === "w" ? "P" : "p";
          const pawnRow = byColor === "w" ? row + 1 : row - 1;
          if (inBoard(pawnRow, col - 1) && this.board[pawnRow * 8 + col - 1] === pawn) return true;
          if (inBoard(pawnRow, col + 1) && this.board[pawnRow * 8 + col + 1] === pawn) return true;
          const knight = byColor === "w" ? "N" : "n";
          for (const off of KNIGHT_OFFSETS) {
            if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 8 + col + off[1]] === knight) return true;
          }
          const king = byColor === "w" ? "K" : "k";
          for (const off of KING_OFFSETS) {
            if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 8 + col + off[1]] === king) return true;
          }
          for (const dir of ROOK_DIRS) {
            let r = row + dir[0];
            let c = col + dir[1];
            while (inBoard(r, c)) {
              const p = this.board[r * 8 + c];
              if (p) {
                if (colorOf(p) === byColor && (p === "R" || p === "Q" || p === "r" || p === "q")) return true;
                break;
              }
              r += dir[0];
              c += dir[1];
            }
          }
          for (const dir of BISHOP_DIRS) {
            let r = row + dir[0];
            let c = col + dir[1];
            while (inBoard(r, c)) {
              const p = this.board[r * 8 + c];
              if (p) {
                if (colorOf(p) === byColor && (p === "B" || p === "Q" || p === "b" || p === "q")) return true;
                break;
              }
              r += dir[0];
              c += dir[1];
            }
          }
          return false;
        }
        pseudoMoves(index) {
          const piece = this.board[index];
          if (!piece) return [];
          const color = colorOf(piece);
          const row = Math.floor(index / 8);
          const col = index % 8;
          const moves = [];
          const push = (to, extra) => {
            const target = this.board[to];
            if (target && colorOf(target) === color) return;
            const move = { from: index, to, piece, captured: target || "", promotion: "", flag: "" };
            if (extra) {
              for (const key of Object.keys(extra)) move[key] = extra[key];
            }
            moves.push(move);
          };
          const kind = piece.toLowerCase();
          if (kind === "p") {
            const dir = color === "w" ? -1 : 1;
            const startRow = color === "w" ? 6 : 1;
            const promoRow = color === "w" ? 0 : 7;
            const addPawn = (to, captured, flag) => {
              if (row + dir === promoRow) {
                for (const promo of ["q", "r", "b", "n"]) {
                  moves.push({ from: index, to, piece, captured: captured || "", promotion: promo, flag: flag || "" });
                }
              } else {
                moves.push({ from: index, to, piece, captured: captured || "", promotion: "", flag: flag || "" });
              }
            };
            const oneRow = row + dir;
            if (inBoard(oneRow, col) && !this.board[oneRow * 8 + col]) {
              addPawn(oneRow * 8 + col, "");
              if (row === startRow) {
                const twoRow = row + dir * 2;
                if (!this.board[twoRow * 8 + col]) addPawn(twoRow * 8 + col, "");
              }
            }
            for (const dc of [-1, 1]) {
              const r = row + dir;
              const c = col + dc;
              if (!inBoard(r, c)) continue;
              const target = this.board[r * 8 + c];
              if (target && colorOf(target) !== color) {
                addPawn(r * 8 + c, target);
              } else if (!target && this.ep === r * 8 + c) {
                const capturedIndex = this.ep + (color === "w" ? 8 : -8);
                addPawn(this.ep, this.board[capturedIndex] || "", "ep");
              }
            }
            return moves;
          }
          if (kind === "n") {
            for (const off of KNIGHT_OFFSETS) {
              const r = row + off[0];
              const c = col + off[1];
              if (inBoard(r, c)) push(r * 8 + c);
            }
            return moves;
          }
          if (kind === "b" || kind === "r" || kind === "q") {
            const dirs = kind === "b" ? BISHOP_DIRS : kind === "r" ? ROOK_DIRS : BISHOP_DIRS.concat(ROOK_DIRS);
            for (const dir of dirs) {
              let r = row + dir[0];
              let c = col + dir[1];
              while (inBoard(r, c)) {
                const to = r * 8 + c;
                const target = this.board[to];
                if (!target) {
                  push(to);
                } else {
                  if (colorOf(target) !== color) push(to);
                  break;
                }
                r += dir[0];
                c += dir[1];
              }
            }
            return moves;
          }
          if (kind === "k") {
            for (const off of KING_OFFSETS) {
              const r = row + off[0];
              const c = col + off[1];
              if (inBoard(r, c)) push(r * 8 + c);
            }
            if (color === "w" && index === 60) {
              if (this.castling.K && this.board[63] === "R" && !this.board[61] && !this.board[62] && !this.isAttacked(60, "b") && !this.isAttacked(61, "b") && !this.isAttacked(62, "b")) {
                moves.push({ from: 60, to: 62, piece: "K", captured: "", promotion: "", flag: "castle", castle: "K", rookFrom: 63, rookTo: 61 });
              }
              if (this.castling.Q && this.board[56] === "R" && !this.board[59] && !this.board[58] && !this.board[57] && !this.isAttacked(60, "b") && !this.isAttacked(59, "b") && !this.isAttacked(58, "b")) {
                moves.push({ from: 60, to: 58, piece: "K", captured: "", promotion: "", flag: "castle", castle: "Q", rookFrom: 56, rookTo: 59 });
              }
            }
            if (color === "b" && index === 4) {
              if (this.castling.k && this.board[7] === "r" && !this.board[5] && !this.board[6] && !this.isAttacked(4, "w") && !this.isAttacked(5, "w") && !this.isAttacked(6, "w")) {
                moves.push({ from: 4, to: 6, piece: "k", captured: "", promotion: "", flag: "castle", castle: "K", rookFrom: 7, rookTo: 5 });
              }
              if (this.castling.q && this.board[0] === "r" && !this.board[3] && !this.board[2] && !this.board[1] && !this.isAttacked(4, "w") && !this.isAttacked(3, "w") && !this.isAttacked(2, "w")) {
                moves.push({ from: 4, to: 2, piece: "k", captured: "", promotion: "", flag: "castle", castle: "Q", rookFrom: 0, rookTo: 3 });
              }
            }
            return moves;
          }
          return moves;
        }
        filterLegal(moves, color) {
          const legal = [];
          for (const move of moves) {
            this.apply(move);
            const ok = !this.isAttacked(this.kingSquare(color), opposite(color));
            this.undo();
            if (ok) legal.push(move);
          }
          return legal;
        }
        movesFrom(index) {
          if (index < 0 || index > 63) return [];
          const piece = this.board[index];
          if (!piece) return [];
          if (colorOf(piece) !== this.turn) return [];
          return this.filterLegal(this.pseudoMoves(index), this.turn);
        }
        allMoves(color) {
          const moves = [];
          for (let i = 0; i < 64; i++) {
            const piece = this.board[i];
            if (!piece || colorOf(piece) !== color) continue;
            const legal = this.filterLegal(this.pseudoMoves(i), color);
            for (const move of legal) moves.push(move);
          }
          return moves;
        }
        apply(move) {
          if (!move || move.from === void 0) return;
          const piece = this.board[move.from];
          if (!piece) return;
          const color = colorOf(piece);
          this.history.push({
            board: this.board.slice(),
            turn: this.turn,
            castling: { K: this.castling.K, Q: this.castling.Q, k: this.castling.k, q: this.castling.q },
            ep: this.ep,
            halfmove: this.halfmove,
            fullmove: this.fullmove,
            lastMove: this.lastMove
          });
          this.board[move.from] = "";
          if (move.flag === "ep") {
            const capturedIndex = move.to + (color === "w" ? 8 : -8);
            this.board[capturedIndex] = "";
          }
          if (move.promotion) {
            this.board[move.to] = color === "w" ? move.promotion.toUpperCase() : move.promotion.toLowerCase();
          } else {
            this.board[move.to] = piece;
          }
          if (move.flag === "castle") {
            const rook = this.board[move.rookFrom];
            this.board[move.rookFrom] = "";
            this.board[move.rookTo] = rook;
          }
          if (piece === "K") {
            this.castling.K = false;
            this.castling.Q = false;
          } else if (piece === "k") {
            this.castling.k = false;
            this.castling.q = false;
          }
          if (move.from === 63 || move.to === 63) this.castling.K = false;
          if (move.from === 56 || move.to === 56) this.castling.Q = false;
          if (move.from === 7 || move.to === 7) this.castling.k = false;
          if (move.from === 0 || move.to === 0) this.castling.q = false;
          this.ep = -1;
          if (piece.toLowerCase() === "p" && Math.abs(move.to - move.from) === 16) {
            this.ep = (move.from + move.to) / 2;
          }
          if (piece.toLowerCase() === "p" || move.captured || move.flag === "ep") {
            this.halfmove = 0;
          } else {
            this.halfmove += 1;
          }
          if (color === "b") this.fullmove += 1;
          this.turn = opposite(color);
          this.lastMove = {
            from: move.from,
            to: move.to,
            piece,
            captured: move.captured || "",
            promotion: move.promotion || "",
            castle: move.castle || "",
            flag: move.flag || ""
          };
        }
        undo() {
          const state = this.history.pop();
          if (!state) return;
          this.board = state.board;
          this.turn = state.turn;
          this.castling = state.castling;
          this.ep = state.ep;
          this.halfmove = state.halfmove;
          this.fullmove = state.fullmove;
          this.lastMove = state.lastMove;
        }
        move(from, to, promotion) {
          if (!Number.isInteger(from) || !Number.isInteger(to)) return null;
          const candidates = this.movesFrom(from).filter(function(m) {
            return m.to === to;
          });
          if (!candidates.length) return null;
          let chosen = null;
          if (promotion) {
            chosen = candidates.find(function(m) {
              return m.promotion === promotion;
            }) || null;
          }
          if (!chosen) chosen = candidates.find(function(m) {
            return !m.promotion;
          }) || null;
          if (!chosen) chosen = candidates.find(function(m) {
            return m.promotion === "q";
          }) || candidates[0];
          if (!chosen) return null;
          const san = this.san(chosen);
          this.apply(chosen);
          chosen.san = san;
          this.moveLog.push(san);
          return chosen;
        }
        san(move) {
          let text = "";
          if (move.flag === "castle") {
            text = move.castle === "K" ? "O-O" : "O-O-O";
          } else {
            const kind = move.piece.toUpperCase();
            const isCapture = Boolean(move.captured) || move.flag === "ep";
            if (kind === "P") {
              if (isCapture) text += FILES[move.from % 8] + "x";
              text += indexToAlg(move.to);
              if (move.promotion) text += "=" + move.promotion.toUpperCase();
            } else {
              text += kind;
              const rivals = this.allMoves(colorOf(move.piece)).filter((m) => {
                return m.to === move.to && m.from !== move.from && m.piece === move.piece;
              });
              if (rivals.length) {
                const sameFile = rivals.some((m) => m.from % 8 === move.from % 8);
                const sameRank = rivals.some((m) => Math.floor(m.from / 8) === Math.floor(move.from / 8));
                if (!sameFile) text += FILES[move.from % 8];
                else if (!sameRank) text += String(8 - Math.floor(move.from / 8));
                else text += indexToAlg(move.from);
              }
              if (isCapture) text += "x";
              text += indexToAlg(move.to);
            }
          }
          this.apply(move);
          const enemy = this.turn;
          if (this.inCheck(enemy)) {
            text += this.allMoves(enemy).length === 0 ? "#" : "+";
          }
          this.undo();
          return text;
        }
        insufficientMaterial() {
          const pieces = [];
          for (let i = 0; i < 64; i++) {
            const p = this.board[i];
            if (p && p.toLowerCase() !== "k") pieces.push({ piece: p, light: (Math.floor(i / 8) + i % 8) % 2 === 0 });
          }
          if (pieces.length === 0) return true;
          if (pieces.length === 1 && (pieces[0].piece.toLowerCase() === "b" || pieces[0].piece.toLowerCase() === "n")) return true;
          if (pieces.length === 2 && pieces.every((p) => p.piece.toLowerCase() === "b") && pieces[0].light === pieces[1].light) return true;
          return false;
        }
        status() {
          const moves = this.allMoves(this.turn);
          const check = this.inCheck(this.turn);
          if (!moves.length) {
            if (check) return { over: true, winner: opposite(this.turn), reason: "checkmate", check: true };
            return { over: true, winner: null, reason: "stalemate", check: false };
          }
          if (this.halfmove >= 100) return { over: true, winner: null, reason: "fifty", check };
          if (this.insufficientMaterial()) return { over: true, winner: null, reason: "material", check };
          return { over: false, winner: null, reason: "", check };
        }
        fen() {
          let placement = "";
          for (let row = 0; row < 8; row++) {
            let empty = 0;
            for (let col = 0; col < 8; col++) {
              const p = this.board[row * 8 + col];
              if (!p) {
                empty += 1;
              } else {
                if (empty) placement += String(empty);
                empty = 0;
                placement += p;
              }
            }
            if (empty) placement += String(empty);
            if (row < 7) placement += "/";
          }
          let rights = "";
          if (this.castling.K) rights += "K";
          if (this.castling.Q) rights += "Q";
          if (this.castling.k) rights += "k";
          if (this.castling.q) rights += "q";
          return [
            placement,
            this.turn,
            rights || "-",
            this.ep >= 0 ? indexToAlg(this.ep) : "-",
            String(this.halfmove),
            String(this.fullmove)
          ].join(" ");
        }
        serialize() {
          return {
            fen: this.fen(),
            turn: this.turn,
            lastMove: this.lastMove,
            moveLog: this.moveLog.slice(),
            status: this.status()
          };
        }
        loadState(state) {
          this.load(state.fen);
          this.lastMove = state.lastMove || null;
          this.moveLog = Array.isArray(state.moveLog) ? state.moveLog.slice() : [];
          return this;
        }
      };
    }
  });

  // js/engines/chess-ai.js
  function mirror(index) {
    return (7 - Math.floor(index / 8)) * 8 + index % 8;
  }
  function evaluateChess(game) {
    let score = 0;
    let whiteBishops = 0;
    let blackBishops = 0;
    for (let i = 0; i < 64; i++) {
      const piece = game.board[i];
      if (!piece) continue;
      const kind = piece.toLowerCase();
      const value = PIECE_VALUE[kind] || 0;
      if (kind === "b") {
        if (piece === "B") whiteBishops += 1;
        else blackBishops += 1;
      }
      const table = PST[kind];
      if (piece === piece.toUpperCase()) {
        score += value + (table ? table[i] : 0);
      } else {
        score -= value + (table ? table[mirror(i)] : 0);
      }
    }
    if (whiteBishops >= 2) score += 30;
    if (blackBishops >= 2) score -= 30;
    return score;
  }
  function moveOrderValue(move) {
    let value = 0;
    if (move.captured) value += 1e3 + (PIECE_VALUE[move.captured.toLowerCase()] || 0) - (PIECE_VALUE[move.piece.toLowerCase()] || 0) / 10;
    if (move.promotion) value += 800 + (PIECE_VALUE[move.promotion] || 0);
    if (move.flag === "castle") value += 60;
    return value;
  }
  function orderMoves(moves) {
    return moves.slice().sort(function(a, b) {
      return moveOrderValue(b) - moveOrderValue(a);
    });
  }
  function evaluateForTurn(game) {
    const score = evaluateChess(game);
    return game.turn === "w" ? score : -score;
  }
  function quiesce(game, alpha, beta, ctx, ply, depth) {
    const stand = evaluateForTurn(game);
    if (depth >= 3) return stand;
    if (stand >= beta) return beta;
    if (stand > alpha) alpha = stand;
    const moves = orderMoves(game.allMoves(game.turn).filter(function(m) {
      return m.captured || m.promotion;
    }));
    for (const move of moves) {
      game.apply(move);
      const score = -quiesce(game, -beta, -alpha, ctx, ply + 1, depth + 1);
      game.undo();
      if (ctx.stop) return alpha;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }
  function negamax(game, depth, alpha, beta, ctx, ply) {
    if (ctx.stop) return 0;
    ctx.nodes += 1;
    if ((ctx.nodes & 1023) === 0 && Date.now() > ctx.deadline) {
      ctx.stop = true;
      return 0;
    }
    const moves = game.allMoves(game.turn);
    if (!moves.length) {
      if (game.inCheck(game.turn)) return -MATE + ply;
      return 0;
    }
    if (depth <= 0) return quiesce(game, alpha, beta, ctx, ply, 0);
    const ordered = orderMoves(moves);
    let best = -Infinity;
    for (const move of ordered) {
      game.apply(move);
      const score = -negamax(game, depth - 1, -beta, -alpha, ctx, ply + 1);
      game.undo();
      if (ctx.stop) return 0;
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }
  var MATE, PIECE_VALUE, PST, ChessAI;
  var init_chess_ai = __esm({
    "js/engines/chess-ai.js"() {
      init_chess();
      MATE = 1e6;
      PIECE_VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
      PST = {
        p: [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          50,
          50,
          50,
          50,
          50,
          50,
          50,
          50,
          10,
          10,
          20,
          30,
          30,
          20,
          10,
          10,
          5,
          5,
          10,
          25,
          25,
          10,
          5,
          5,
          0,
          0,
          0,
          20,
          20,
          0,
          0,
          0,
          5,
          -5,
          -10,
          0,
          0,
          -10,
          -5,
          5,
          5,
          10,
          10,
          -20,
          -20,
          10,
          10,
          5,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        n: [
          -50,
          -40,
          -30,
          -30,
          -30,
          -30,
          -40,
          -50,
          -40,
          -20,
          0,
          0,
          0,
          0,
          -20,
          -40,
          -30,
          0,
          10,
          15,
          15,
          10,
          0,
          -30,
          -30,
          5,
          15,
          20,
          20,
          15,
          5,
          -30,
          -30,
          0,
          15,
          20,
          20,
          15,
          0,
          -30,
          -30,
          5,
          10,
          15,
          15,
          10,
          5,
          -30,
          -40,
          -20,
          0,
          5,
          5,
          0,
          -20,
          -40,
          -50,
          -40,
          -30,
          -30,
          -30,
          -30,
          -40,
          -50
        ],
        b: [
          -20,
          -10,
          -10,
          -10,
          -10,
          -10,
          -10,
          -20,
          -10,
          0,
          0,
          0,
          0,
          0,
          0,
          -10,
          -10,
          0,
          5,
          10,
          10,
          5,
          0,
          -10,
          -10,
          5,
          5,
          10,
          10,
          5,
          5,
          -10,
          -10,
          0,
          10,
          10,
          10,
          10,
          0,
          -10,
          -10,
          10,
          10,
          10,
          10,
          10,
          10,
          -10,
          -10,
          5,
          0,
          0,
          0,
          0,
          5,
          -10,
          -20,
          -10,
          -10,
          -10,
          -10,
          -10,
          -10,
          -20
        ],
        r: [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          5,
          10,
          10,
          10,
          10,
          10,
          10,
          5,
          -5,
          0,
          0,
          0,
          0,
          0,
          0,
          -5,
          -5,
          0,
          0,
          0,
          0,
          0,
          0,
          -5,
          -5,
          0,
          0,
          0,
          0,
          0,
          0,
          -5,
          -5,
          0,
          0,
          0,
          0,
          0,
          0,
          -5,
          -5,
          0,
          0,
          0,
          0,
          0,
          0,
          -5,
          0,
          0,
          0,
          5,
          5,
          0,
          0,
          0
        ],
        q: [
          -20,
          -10,
          -10,
          -5,
          -5,
          -10,
          -10,
          -20,
          -10,
          0,
          0,
          0,
          0,
          0,
          0,
          -10,
          -10,
          0,
          5,
          5,
          5,
          5,
          0,
          -10,
          -5,
          0,
          5,
          5,
          5,
          5,
          0,
          -5,
          0,
          0,
          5,
          5,
          5,
          5,
          0,
          -5,
          -10,
          5,
          5,
          5,
          5,
          5,
          0,
          -10,
          -10,
          0,
          5,
          0,
          0,
          0,
          0,
          -10,
          -20,
          -10,
          -10,
          -5,
          -5,
          -10,
          -10,
          -20
        ],
        k: [
          -30,
          -40,
          -40,
          -50,
          -50,
          -40,
          -40,
          -30,
          -30,
          -40,
          -40,
          -50,
          -50,
          -40,
          -40,
          -30,
          -30,
          -40,
          -40,
          -50,
          -50,
          -40,
          -40,
          -30,
          -30,
          -40,
          -40,
          -50,
          -50,
          -40,
          -40,
          -30,
          -20,
          -30,
          -30,
          -40,
          -40,
          -30,
          -30,
          -20,
          -10,
          -20,
          -20,
          -20,
          -20,
          -20,
          -20,
          -10,
          20,
          20,
          0,
          0,
          0,
          0,
          20,
          20,
          20,
          30,
          10,
          0,
          0,
          10,
          30,
          20
        ]
      };
      ChessAI = class {
        constructor(level) {
          this.level = Math.max(1, Math.min(3, Number(level) || 2));
        }
        chooseMove(game) {
          const rootMoves = orderMoves(game.allMoves(game.turn));
          if (!rootMoves.length) return null;
          if (rootMoves.length === 1) return rootMoves[0];
          if (this.level === 1) {
            const scored = [];
            for (const move of rootMoves) {
              game.apply(move);
              const score = -evaluateForTurn(game) + (Math.random() * 90 - 45);
              game.undo();
              scored.push({ move, score });
            }
            scored.sort(function(a, b) {
              return b.score - a.score;
            });
            const pickPool = scored.slice(0, Math.min(4, scored.length));
            return pickPool[Math.floor(Math.random() * pickPool.length)].move;
          }
          const maxDepth = this.level === 2 ? 2 : 3;
          const deadline = Date.now() + (this.level === 2 ? 450 : 1300);
          const ctx = { nodes: 0, deadline, stop: false };
          let best = rootMoves[0];
          let orderedRoot = rootMoves;
          for (let depth = 1; depth <= maxDepth; depth++) {
            let alpha = -Infinity;
            let localBest = null;
            const scores = [];
            for (const move of orderedRoot) {
              game.apply(move);
              const score = -negamax(game, depth - 1, -Infinity, -alpha, ctx, 1);
              game.undo();
              if (ctx.stop) break;
              scores.push({ move, score });
              if (score > alpha) {
                alpha = score;
                localBest = move;
              }
            }
            if (ctx.stop) break;
            if (localBest) {
              best = localBest;
              scores.sort(function(a, b) {
                return b.score - a.score;
              });
              orderedRoot = scores.map(function(item) {
                return item.move;
              });
            }
            if (alpha > MATE - 1e3) break;
          }
          return best;
        }
      };
    }
  });

  // js/games/chess.js
  var chess_exports = {};
  __export(chess_exports, {
    mount: () => mount6
  });
  function mount6(root, ctx) {
    let game = new Chess();
    let mode = "ai";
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
    root.innerHTML = '<div class="game-page" data-game="chess"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">CHESS</span><h1>\u56FD\u9645\u8C61\u68CB</h1><p class="sub">\u738B\u8F66\u6613\u4F4D\u3001\u5403\u8FC7\u8DEF\u5175\u3001\u5175\u5347\u53D8\uFF0C\u5B8C\u6574\u89C4\u5219\u3002\u53EF\u4EBA\u673A\u5BF9\u6218\uFF0C\u4E5F\u53EF\u5728\u540C\u4E00\u53F0\u7535\u8111\u4E0A\u8F6E\u6D41\u8D70\u68CB\u3002</p></div><div class="mode-tabs" id="chess-modes"><button type="button" data-mode="ai" class="active">\u4EBA\u673A\u5BF9\u6218</button><button type="button" data-mode="local">\u672C\u5730\u53CC\u4EBA</button></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u56DE\u5408 <strong id="chess-count">0</strong></span><span class="hud-item">\u8F6E\u5230 <strong id="chess-turn">\u767D\u65B9</strong></span><span class="spacer"></span><span class="hud-item" id="chess-mode-label">\u4EBA\u673A\u5BF9\u6218</span></div><div class="board-holder"><canvas id="chess-canvas" class="pointer" aria-label="\u56FD\u9645\u8C61\u68CB\u68CB\u76D8"></canvas></div><div class="overlay hidden" id="chess-overlay"><div class="overlay-card"><div class="result-eyebrow">CHESS</div><h2 id="chess-result">\u767D\u65B9\u80DC</h2><p id="chess-result-sub"></p><div id="chess-extra"></div><div class="overlay-actions" id="chess-overlay-actions"></div></div></div><div class="overlay hidden" id="chess-promotion"><div class="overlay-card"><div class="result-eyebrow">PROMOTION</div><h2>\u9009\u62E9\u5347\u53D8\u68CB\u5B50</h2><p>\u5175\u5DF2\u7ECF\u5230\u8FBE\u5E95\u7EBF\uFF0C\u9009\u62E9\u5B83\u53D8\u6210\u54EA\u4E00\u79CD\u68CB\u5B50\u3002</p><div class="promotion-grid"><button type="button" data-promo="q" aria-label="\u5347\u53D8\u4E3A\u540E">\u265B</button><button type="button" data-promo="r" aria-label="\u5347\u53D8\u4E3A\u8F66">\u265C</button><button type="button" data-promo="b" aria-label="\u5347\u53D8\u4E3A\u8C61">\u265D</button><button type="button" data-promo="n" aria-label="\u5347\u53D8\u4E3A\u9A6C">\u265E</button></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u5BF9\u5C40</h3><div class="players" id="chess-players"></div><p class="status-line" id="chess-status">\u8F6E\u5230\u4F60\u8D70\u68CB\u3002</p></div><div class="side-card"><h3>\u64CD\u4F5C</h3><div id="chess-controls"></div></div><div class="side-card"><h3>\u68CB\u8C31</h3><div class="move-list" id="chess-moves"></div></div></aside></div></div>';
    canvas = root.querySelector("#chess-canvas");
    const countEl = root.querySelector("#chess-count");
    const turnEl = root.querySelector("#chess-turn");
    const modeLabel = root.querySelector("#chess-mode-label");
    const playersEl = root.querySelector("#chess-players");
    const statusEl = root.querySelector("#chess-status");
    const controlsEl = root.querySelector("#chess-controls");
    const movesEl = root.querySelector("#chess-moves");
    const overlay = root.querySelector("#chess-overlay");
    const promotionOverlay = root.querySelector("#chess-promotion");
    const resultTitle = root.querySelector("#chess-result");
    const resultSub = root.querySelector("#chess-result-sub");
    const extraEl = root.querySelector("#chess-extra");
    const overlayActions = root.querySelector("#chess-overlay-actions");
    function sideName(color) {
      return color === "w" ? "\u767D\u65B9" : "\u9ED1\u65B9";
    }
    function canPlay() {
      if (game.over) return false;
      if (mode === "ai") return !busy && game.turn === "w";
      return true;
    }
    function playerRow(options) {
      return '<div class="player-row' + (options.active ? " active" : "") + '"><span class="player-dot ' + options.dot + '"></span><div class="player-main"><span class="player-name">' + options.name + '</span><span class="player-meta">' + options.meta + "</span></div>" + (options.tag ? '<span class="turn-indicator">' + esc(options.tag) + "</span>" : "") + "</div>";
    }
    function renderPlayers() {
      const active = !game.over;
      playersEl.innerHTML = playerRow({
        name: mode === "ai" ? '\u4F60 <span class="muted" style="font-weight:400">\u767D\u65B9</span>' : "\u767D\u65B9",
        meta: mode === "ai" ? "\u6267\u767D\u5148\u884C" : "\u5148\u624B",
        dot: "white",
        active: active && game.turn === "w",
        tag: active && game.turn === "w" ? "\u843D\u5B50" : ""
      }) + playerRow({
        name: mode === "ai" ? '\u7535\u8111 <span class="muted" style="font-weight:400">\u9ED1\u65B9</span>' : "\u9ED1\u65B9",
        meta: mode === "ai" ? "\u7B49\u7EA7 \xB7 " + AI_LEVELS[aiLevel - 1].name : "\u540E\u624B",
        dot: "black",
        active: active && game.turn === "b",
        tag: active && game.turn === "b" ? "\u843D\u5B50" : ""
      });
    }
    function renderStatus() {
      if (game.over) {
        const status = game.status();
        statusEl.textContent = status.winner ? sideName(status.winner) + "\u83B7\u80DC \xB7 " + (REASONS[status.reason] || "") : "\u548C\u68CB \xB7 " + (REASONS[status.reason] || "");
      } else if (busy) {
        statusEl.innerHTML = "\u7535\u8111\u6B63\u5728\u601D\u8003\u2026";
      } else {
        const check = game.inCheck(game.turn);
        statusEl.innerHTML = (mode === "ai" && game.turn === "b" ? "\u7535\u8111\u8D70\u68CB\u3002" : mode === "ai" ? "<strong>\u8F6E\u5230\u4F60\u8D70\u68CB\u3002</strong>" : sideName(game.turn) + "\u8D70\u68CB\u3002") + (check ? " <strong>\u5C06\u519B\uFF01</strong>" : "");
      }
    }
    function renderHud() {
      countEl.textContent = String(game.moveLog.length);
      modeLabel.textContent = mode === "ai" ? "\u4EBA\u673A\u5BF9\u6218" : "\u672C\u5730\u53CC\u4EBA";
      turnEl.textContent = game.over ? "\u2014" : sideName(game.turn);
    }
    function renderMoves() {
      if (!game.moveLog.length) {
        movesEl.innerHTML = '<div class="moves-empty">\u8FD8\u6CA1\u6709\u8D70\u5B50\u3002</div>';
        return;
      }
      const list = game.moveLog.slice(-40);
      const offset = game.moveLog.length - list.length;
      movesEl.innerHTML = list.map(function(item, index) {
        const absolute = offset + index;
        const label = Math.floor(absolute / 2) + 1 + (absolute % 2 === 0 ? "." : "\u2026");
        return '<div class="move-item"><span class="move-no">' + label + '</span><span class="move-san">' + esc(item) + "</span></div>";
      }).join("");
      movesEl.scrollTop = movesEl.scrollHeight;
    }
    function renderControls() {
      if (mode === "ai") {
        controlsEl.innerHTML = '<div class="field-inline"><span>\u7535\u8111\u96BE\u5EA6</span><span></span></div><div class="segmented">' + AI_LEVELS.map(function(item) {
          return '<button type="button" data-level="' + item.level + '" class="' + (item.level === aiLevel ? "active" : "") + '">' + esc(item.name) + "</button>";
        }).join("") + '</div><div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4F60\u6267\u767D\u5148\u884C\u3002' + esc(AI_LEVELS[aiLevel - 1].note) + "\u3002</p>";
        return;
      }
      controlsEl.innerHTML = '<div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4E24\u4F4D\u68CB\u624B\u5171\u7528\u8FD9\u4E00\u5757\u68CB\u76D8\uFF0C\u767D\u65B9\u5148\u884C\u3002</p>';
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
      overlay.classList.add("hidden");
      promotionOverlay.classList.add("hidden");
      renderAll();
    }
    function reasonText(status) {
      if (!status) return "";
      return REASONS[status.reason] || status.reason || "";
    }
    function finishLocal(status) {
      game.over = true;
      let title = "\u548C\u68CB";
      if (status.winner) {
        if (mode === "ai") title = status.winner === "w" ? "\u4F60\u8D62\u4E86" : "\u7535\u8111\u8D62\u4E86";
        else title = sideName(status.winner) + "\u80DC";
      }
      resultTitle.textContent = title;
      resultTitle.className = !status.winner ? "" : mode === "ai" && status.winner === "b" ? "loss" : "win";
      resultSub.textContent = (status.winner ? sideName(status.winner) + "\u83B7\u80DC" : "\u548C\u68CB") + " \xB7 " + reasonText(status) + " \xB7 \u5171 " + game.moveLog.length + " \u624B";
      extraEl.innerHTML = "";
      overlayActions.innerHTML = '<button type="button" class="btn primary" data-restart>\u518D\u6765\u4E00\u5C40</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a>';
      overlay.classList.remove("hidden");
      renderAll();
    }
    function playLocal(from, to, promotion) {
      const move = game.move(from, to, promotion || "");
      if (!move) return;
      selected = -1;
      legal = [];
      pendingPromo = null;
      promotionOverlay.classList.add("hidden");
      const status = game.status();
      game.over = status.over;
      renderAll();
      if (status.over) {
        finishLocal(status);
        return;
      }
      if (mode === "ai" && game.turn === "b") {
        busy = true;
        renderPlayers();
        renderStatus();
        if (aiTimer) clearTimeout(aiTimer);
        aiTimer = setTimeout(function() {
          aiTimer = null;
          if (disposed || mode !== "ai" || game.over || game.turn !== "b") {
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
      pendingPromo = { from, to };
      promotionOverlay.classList.remove("hidden");
    }
    function attemptMove(from, to) {
      const candidates = game.movesFrom(from).filter(function(move) {
        return move.to === to;
      });
      if (!candidates.length) return;
      const needsPromotion = candidates.some(function(move) {
        return Boolean(move.promotion);
      });
      if (needsPromotion) {
        showPromotion(from, to);
        return;
      }
      playLocal(from, to, "");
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
        const isLegal = legal.some(function(move) {
          return move.to === index;
        });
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
      ctx2.fillStyle = "#f7f0e2";
      roundRect(ctx2, 0, 0, width, height, 10);
      ctx2.fill();
      const margin = Math.max(20, width * 0.045);
      const size = width - margin * 2;
      const step = size / 8;
      geom = { margin, step, size };
      const ox = margin;
      const oy = margin;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          ctx2.fillStyle = (row + col) % 2 === 0 ? "#ede2cd" : "#718169";
          ctx2.fillRect(ox + col * step, oy + row * step, step, step);
        }
      }
      if (game.lastMove && game.lastMove.from !== void 0) {
        ctx2.fillStyle = "rgba(201,164,74,0.35)";
        for (const square of [game.lastMove.from, game.lastMove.to]) {
          const display = displayOf(square);
          ctx2.fillRect(ox + display.col * step, oy + display.row * step, step, step);
        }
      }
      if (selected >= 0) {
        const display = displayOf(selected);
        ctx2.strokeStyle = "#b4862f";
        ctx2.lineWidth = Math.max(2, step * 0.055);
        ctx2.strokeRect(ox + display.col * step + 2, oy + display.row * step + 2, step - 4, step - 4);
      }
      if (game.inCheck(game.turn)) {
        const king = game.kingSquare(game.turn);
        if (king >= 0) {
          const display = displayOf(king);
          ctx2.strokeStyle = "rgba(176,84,48,0.9)";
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
          ctx2.strokeStyle = "rgba(45,106,79,0.75)";
          ctx2.lineWidth = Math.max(2, step * 0.05);
          ctx2.beginPath();
          ctx2.arc(cx, cy, step * 0.42, 0, Math.PI * 2);
          ctx2.stroke();
        } else {
          ctx2.fillStyle = "rgba(45,106,79,0.3)";
          ctx2.beginPath();
          ctx2.arc(cx, cy, step * 0.13, 0, Math.PI * 2);
          ctx2.fill();
        }
      }
      ctx2.fillStyle = "rgba(120,96,64,0.7)";
      ctx2.font = Math.max(9, Math.min(12, step * 0.28)) + 'px "Segoe UI", sans-serif';
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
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
        ctx2.shadowColor = "rgba(50,40,25,0.28)";
        ctx2.shadowBlur = step * 0.16;
        ctx2.shadowOffsetY = step * 0.05;
        const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.1, x, y, radius * 1.15);
        if (white) {
          gradient.addColorStop(0, "#fffdf7");
          gradient.addColorStop(0.7, "#f2e8d4");
          gradient.addColorStop(1, "#d8cbb2");
        } else {
          gradient.addColorStop(0, "#5a5448");
          gradient.addColorStop(0.7, "#34302a");
          gradient.addColorStop(1, "#201d19");
        }
        ctx2.fillStyle = gradient;
        ctx2.beginPath();
        ctx2.arc(x, y, radius, 0, Math.PI * 2);
        ctx2.fill();
        ctx2.restore();
        ctx2.strokeStyle = white ? "rgba(170,152,120,0.7)" : "rgba(20,18,15,0.7)";
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        ctx2.arc(x, y, radius - 0.5, 0, Math.PI * 2);
        ctx2.stroke();
        ctx2.fillStyle = white ? "#2d2a24" : "#f7efdd";
        ctx2.font = Math.floor(step * 0.58) + 'px "Segoe UI Symbol", "DejaVu Sans", "Arial Unicode MS", serif';
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText(GLYPHS[piece.toLowerCase()], x, y + step * 0.025);
      }
      if (hover >= 0 && canPlay() && !game.board[hover]) {
        const display = displayOf(hover);
        ctx2.fillStyle = "rgba(255,255,255,0.16)";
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
      for (const button of root.querySelectorAll("[data-mode]")) {
        button.classList.toggle("active", button.dataset.mode === mode);
      }
    }
    function switchMode(next) {
      if (next === mode) return;
      if (next !== "ai" && next !== "local") return;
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
      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        switchMode(modeButton.dataset.mode);
        return;
      }
      if (event.target.closest("[data-restart]")) {
        newGame();
        return;
      }
      const levelButton = event.target.closest("[data-level]");
      if (levelButton) {
        aiLevel = Number(levelButton.dataset.level);
        renderControls();
        renderPlayers();
        return;
      }
      const promoButton = event.target.closest("[data-promo]");
      if (promoButton) {
        completePromotion(promoButton.dataset.promo);
      }
    }
    function resize() {
      const holder = root.querySelector(".board-holder");
      if (!holder) return;
      const maxByHeight = Math.max(320, window.innerHeight - 300);
      const width = Math.floor(Math.max(280, Math.min(holder.clientWidth, 540, maxByHeight)));
      gfx = setupCanvas(canvas, width, width);
      draw();
    }
    root.addEventListener("click", onClick);
    canvas.addEventListener("click", onCanvasClick);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);
    resize();
    newGame();
    return function() {
      disposed = true;
      if (aiTimer) clearTimeout(aiTimer);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("click", onCanvasClick);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }
  var GLYPHS, REASONS;
  var init_chess2 = __esm({
    "js/games/chess.js"() {
      init_chess();
      init_chess_ai();
      init_games_meta();
      init_util();
      init_canvas();
      GLYPHS = { k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" };
      REASONS = {
        checkmate: "\u5C06\u6740",
        stalemate: "\u903C\u548C",
        fifty: "\u4E94\u5341\u56DE\u5408\u89C4\u5219",
        material: "\u5B50\u529B\u4E0D\u8DB3"
      };
    }
  });

  // js/engines/xiangqi.js
  function xiangqiColor(piece) {
    return piece === piece.toUpperCase() ? "r" : "b";
  }
  function oppositeColor(color) {
    return color === "r" ? "b" : "r";
  }
  function squareName(index) {
    const row = Math.floor(index / 9);
    const col = index % 9;
    return FILES2[col] + String(10 - row);
  }
  function inBoard2(row, col) {
    return row >= 0 && row < 10 && col >= 0 && col < 9;
  }
  function inPalace(color, row, col) {
    if (col < 3 || col > 5) return false;
    return color === "r" ? row >= 7 && row <= 9 : row >= 0 && row <= 2;
  }
  var FILES2, PIECE_NAMES, INITIAL_ROWS, Xiangqi;
  var init_xiangqi = __esm({
    "js/engines/xiangqi.js"() {
      FILES2 = "abcdefghi";
      PIECE_NAMES = {
        K: "\u5E05",
        A: "\u4ED5",
        B: "\u76F8",
        N: "\u9A6C",
        R: "\u8F66",
        C: "\u70AE",
        P: "\u5175",
        k: "\u5C06",
        a: "\u58EB",
        b: "\u8C61",
        n: "\u99AC",
        r: "\u8ECA",
        c: "\u7832",
        p: "\u5352"
      };
      INITIAL_ROWS = [
        "rnbakabnr",
        ".........",
        ".c.....c.",
        "p.p.p.p.p",
        ".........",
        ".........",
        "P.P.P.P.P",
        ".C.....C.",
        ".........",
        "RNBAKABNR"
      ];
      Xiangqi = class _Xiangqi {
        constructor() {
          this.reset();
        }
        reset() {
          this.board = new Array(90).fill("");
          for (let row = 0; row < 10; row++) {
            const line = INITIAL_ROWS[row];
            for (let col = 0; col < 9; col++) {
              const ch = line[col];
              this.board[row * 9 + col] = ch === "." ? "" : ch;
            }
          }
          this.turn = "r";
          this.history = [];
          this.moveLog = [];
          this.lastMove = null;
          this.halfmove = 0;
          return this;
        }
        clone() {
          const copy = Object.create(_Xiangqi.prototype);
          copy.board = this.board.slice();
          copy.turn = this.turn;
          copy.history = [];
          copy.moveLog = [];
          copy.lastMove = this.lastMove;
          copy.halfmove = this.halfmove;
          return copy;
        }
        kingIndex(color) {
          const target = color === "r" ? "K" : "k";
          for (let i = 0; i < 90; i++) if (this.board[i] === target) return i;
          return -1;
        }
        inCheck(color) {
          const king = this.kingIndex(color);
          if (king < 0) return false;
          return this.isAttacked(king, oppositeColor(color));
        }
        isAttacked(index, byColor) {
          if (index < 0) return false;
          const row = Math.floor(index / 9);
          const col = index % 9;
          const red = byColor === "r";
          const pawn = red ? "P" : "p";
          if (red) {
            if (row + 1 < 10 && this.board[(row + 1) * 9 + col] === pawn) return true;
            if (row <= 4) {
              if (col > 0 && this.board[row * 9 + col - 1] === pawn) return true;
              if (col < 8 && this.board[row * 9 + col + 1] === pawn) return true;
            }
          } else {
            if (row - 1 >= 0 && this.board[(row - 1) * 9 + col] === pawn) return true;
            if (row >= 5) {
              if (col > 0 && this.board[row * 9 + col - 1] === pawn) return true;
              if (col < 8 && this.board[row * 9 + col + 1] === pawn) return true;
            }
          }
          const king = red ? "K" : "k";
          for (const off of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            if (inBoard2(row + off[0], col + off[1]) && this.board[(row + off[0]) * 9 + col + off[1]] === king) return true;
          }
          if (this.board[index] === (red ? "k" : "K")) {
            const enemyKing = this.kingIndex(red ? "r" : "b");
            if (enemyKing >= 0 && enemyKing % 9 === col) {
              const low = Math.min(Math.floor(enemyKing / 9), row) + 1;
              const high = Math.max(Math.floor(enemyKing / 9), row);
              let clear = true;
              for (let r = low; r < high; r++) if (this.board[r * 9 + col]) {
                clear = false;
                break;
              }
              if (clear) return true;
            }
          }
          const advisor = red ? "A" : "a";
          for (const off of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
            if (inBoard2(row + off[0], col + off[1]) && this.board[(row + off[0]) * 9 + col + off[1]] === advisor) return true;
          }
          const elephant = red ? "B" : "b";
          for (const off of [[-2, -2], [-2, 2], [2, -2], [2, 2]]) {
            const r = row + off[0];
            const c = col + off[1];
            if (!inBoard2(r, c)) continue;
            if (this.board[r * 9 + c] !== elephant) continue;
            if (this.board[(row + off[0] / 2) * 9 + col + off[1] / 2]) continue;
            if (red && r < 5) continue;
            if (!red && r > 4) continue;
            return true;
          }
          const horse = red ? "N" : "n";
          const horseOffsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
          for (const off of horseOffsets) {
            const r = row + off[0];
            const c = col + off[1];
            if (!inBoard2(r, c) || this.board[r * 9 + c] !== horse) continue;
            let legRow = r;
            let legCol = c;
            if (Math.abs(off[0]) === 2) legRow = r - Math.sign(off[0]);
            else legCol = c - Math.sign(off[1]);
            if (!this.board[legRow * 9 + legCol]) return true;
          }
          for (const dir of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            let r = row + dir[0];
            let c = col + dir[1];
            let first = null;
            while (inBoard2(r, c)) {
              const piece = this.board[r * 9 + c];
              if (piece) {
                first = { piece, row: r, col: c };
                break;
              }
              r += dir[0];
              c += dir[1];
            }
            if (!first) continue;
            if (red && (first.piece === "R" || first.piece === "K" && first.col === col)) return true;
            if (!red && (first.piece === "r" || first.piece === "k" && first.col === col)) return true;
            if (red && first.piece === "C") continue;
            if (!red && first.piece === "c") continue;
            r = first.row + dir[0];
            c = first.col + dir[1];
            while (inBoard2(r, c)) {
              const piece = this.board[r * 9 + c];
              if (piece) {
                if (red && piece === "C") return true;
                if (!red && piece === "c") return true;
                break;
              }
              r += dir[0];
              c += dir[1];
            }
          }
          return false;
        }
        pseudoMoves(index) {
          const piece = this.board[index];
          if (!piece) return [];
          const color = xiangqiColor(piece);
          const row = Math.floor(index / 9);
          const col = index % 9;
          const moves = [];
          const kind = piece.toLowerCase();
          const push = (r, c) => {
            if (!inBoard2(r, c)) return;
            const to = r * 9 + c;
            const target = this.board[to];
            if (target && xiangqiColor(target) === color) return;
            moves.push({ from: index, to, piece, captured: target || "" });
          };
          if (kind === "k") {
            for (const off of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
              const r = row + off[0];
              const c = col + off[1];
              if (inPalace(color, r, c)) push(r, c);
            }
            const enemyKing = this.kingIndex(oppositeColor(color));
            if (enemyKing >= 0 && enemyKing % 9 === col) {
              const low = Math.min(Math.floor(enemyKing / 9), row) + 1;
              const high = Math.max(Math.floor(enemyKing / 9), row);
              let clear = true;
              for (let r = low; r < high; r++) if (this.board[r * 9 + col]) {
                clear = false;
                break;
              }
              if (clear) {
                moves.push({ from: index, to: enemyKing, piece, captured: this.board[enemyKing] });
              }
            }
            return moves;
          }
          if (kind === "a") {
            for (const off of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
              const r = row + off[0];
              const c = col + off[1];
              if (inPalace(color, r, c)) push(r, c);
            }
            return moves;
          }
          if (kind === "b") {
            for (const off of [[-2, -2], [-2, 2], [2, -2], [2, 2]]) {
              const r = row + off[0];
              const c = col + off[1];
              if (!inBoard2(r, c)) continue;
              if (color === "r" && r < 5) continue;
              if (color === "b" && r > 4) continue;
              if (this.board[(row + off[0] / 2) * 9 + col + off[1] / 2]) continue;
              push(r, c);
            }
            return moves;
          }
          if (kind === "n") {
            const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
            for (const off of offsets) {
              const r = row + off[0];
              const c = col + off[1];
              if (!inBoard2(r, c)) continue;
              let legRow = row;
              let legCol = col;
              if (Math.abs(off[0]) === 2) legRow = row + Math.sign(off[0]);
              else legCol = col + Math.sign(off[1]);
              if (this.board[legRow * 9 + legCol]) continue;
              push(r, c);
            }
            return moves;
          }
          if (kind === "r" || kind === "c") {
            for (const dir of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
              let r = row + dir[0];
              let c = col + dir[1];
              let screened = false;
              while (inBoard2(r, c)) {
                const to = r * 9 + c;
                const target = this.board[to];
                if (kind === "r") {
                  if (!target) {
                    push(r, c);
                  } else {
                    if (xiangqiColor(target) !== color) push(r, c);
                    break;
                  }
                } else {
                  if (!screened) {
                    if (!target) {
                      push(r, c);
                    } else {
                      screened = true;
                    }
                  } else if (target) {
                    if (xiangqiColor(target) !== color) push(r, c);
                    break;
                  }
                }
                r += dir[0];
                c += dir[1];
              }
            }
            return moves;
          }
          if (kind === "p") {
            const forward = color === "r" ? -1 : 1;
            push(row + forward, col);
            const crossed = color === "r" ? row <= 4 : row >= 5;
            if (crossed) {
              push(row, col - 1);
              push(row, col + 1);
            }
            return moves;
          }
          return moves;
        }
        filterLegal(moves, color) {
          const legal = [];
          for (const move of moves) {
            this.apply(move);
            const ok = !this.isAttacked(this.kingIndex(color), oppositeColor(color));
            this.undo();
            if (ok) legal.push(move);
          }
          return legal;
        }
        movesFrom(index) {
          if (index < 0 || index > 89) return [];
          const piece = this.board[index];
          if (!piece || xiangqiColor(piece) !== this.turn) return [];
          return this.filterLegal(this.pseudoMoves(index), this.turn);
        }
        allMoves(color) {
          const moves = [];
          for (let i = 0; i < 90; i++) {
            const piece = this.board[i];
            if (!piece || xiangqiColor(piece) !== color) continue;
            const legal = this.filterLegal(this.pseudoMoves(i), color);
            for (const move of legal) moves.push(move);
          }
          return moves;
        }
        apply(move) {
          if (!move) return;
          const piece = this.board[move.from];
          if (!piece) return;
          const color = xiangqiColor(piece);
          this.history.push({
            board: this.board.slice(),
            turn: this.turn,
            halfmove: this.halfmove,
            lastMove: this.lastMove
          });
          this.board[move.from] = "";
          this.board[move.to] = piece;
          this.halfmove = move.captured ? 0 : this.halfmove + 1;
          this.turn = oppositeColor(color);
          this.lastMove = { from: move.from, to: move.to, piece, captured: move.captured || "" };
        }
        undo() {
          const state = this.history.pop();
          if (!state) return;
          this.board = state.board;
          this.turn = state.turn;
          this.halfmove = state.halfmove;
          this.lastMove = state.lastMove;
        }
        move(from, to) {
          if (!Number.isInteger(from) || !Number.isInteger(to)) return null;
          const candidates = this.movesFrom(from).filter(function(m) {
            return m.to === to;
          });
          if (!candidates.length) return null;
          const chosen = candidates[0];
          this.apply(chosen);
          chosen.notation = PIECE_NAMES[chosen.piece] + " " + squareName(from) + "-" + squareName(to);
          this.moveLog.push(chosen.notation);
          return chosen;
        }
        inCheckmate() {
          return this.inCheck(this.turn) && this.allMoves(this.turn).length === 0;
        }
        status() {
          const moves = this.allMoves(this.turn);
          const check = this.inCheck(this.turn);
          if (!moves.length) {
            return { over: true, winner: oppositeColor(this.turn), reason: check ? "checkmate" : "stalemate", check };
          }
          if (this.halfmove >= 120) {
            return { over: true, winner: null, reason: "fifty", check };
          }
          return { over: false, winner: null, reason: "", check };
        }
        serialize() {
          return {
            board: this.board.slice(),
            turn: this.turn,
            lastMove: this.lastMove,
            moveLog: this.moveLog.slice(),
            status: this.status()
          };
        }
        loadState(state) {
          this.board = Array.isArray(state.board) ? state.board.slice() : this.board;
          this.turn = state.turn || "r";
          this.lastMove = state.lastMove || null;
          this.moveLog = Array.isArray(state.moveLog) ? state.moveLog.slice() : [];
          this.history = [];
          this.halfmove = 0;
          return this;
        }
      };
    }
  });

  // js/engines/xiangqi-ai.js
  function evaluateXiangqi(game) {
    let score = 0;
    for (let i = 0; i < 90; i++) {
      const piece = game.board[i];
      if (!piece) continue;
      const kind = piece.toLowerCase();
      const red = piece === piece.toUpperCase();
      const row = Math.floor(i / 9);
      const col = i % 9;
      let value = VALUE[kind] || 0;
      if (kind === "p") {
        const advance = red ? 6 - row : row - 3;
        value += Math.max(0, advance) * 8;
        const crossed = red ? row <= 4 : row >= 5;
        if (crossed) value += 25;
        if (col >= 3 && col <= 5) value += 8;
      } else if (kind === "n" || kind === "c") {
        const center = 4 - Math.abs(col - 4);
        value += center * 5;
      } else if (kind === "r") {
        value += (red ? 9 - row : row) * 2;
      }
      if (red) score += value;
      else score -= value;
    }
    return score;
  }
  function evaluateForTurn2(game) {
    const score = evaluateXiangqi(game);
    return game.turn === "r" ? score : -score;
  }
  function orderValue(move) {
    let value = 0;
    if (move.captured) value += 1e3 + (VALUE[move.captured.toLowerCase()] || 0);
    return value;
  }
  function orderMoves2(moves) {
    return moves.slice().sort(function(a, b) {
      return orderValue(b) - orderValue(a);
    });
  }
  function quiesce2(game, alpha, beta, ctx, depth) {
    const stand = evaluateForTurn2(game);
    if (depth >= 2) return stand;
    if (stand >= beta) return beta;
    if (stand > alpha) alpha = stand;
    const moves = orderMoves2(game.allMoves(game.turn).filter(function(m) {
      return m.captured;
    }));
    for (const move of moves) {
      game.apply(move);
      const score = -quiesce2(game, -beta, -alpha, ctx, depth + 1);
      game.undo();
      if (ctx.stop) return alpha;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }
  function negamax2(game, depth, alpha, beta, ctx, ply) {
    if (ctx.stop) return 0;
    ctx.nodes += 1;
    if ((ctx.nodes & 511) === 0 && Date.now() > ctx.deadline) {
      ctx.stop = true;
      return 0;
    }
    const moves = game.allMoves(game.turn);
    if (!moves.length) return -MATE2 + ply;
    if (depth <= 0) return quiesce2(game, alpha, beta, ctx, 0);
    const ordered = orderMoves2(moves);
    let best = -Infinity;
    for (const move of ordered) {
      game.apply(move);
      const score = -negamax2(game, depth - 1, -beta, -alpha, ctx, ply + 1);
      game.undo();
      if (ctx.stop) return 0;
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  }
  var MATE2, VALUE, XiangqiAI;
  var init_xiangqi_ai = __esm({
    "js/engines/xiangqi-ai.js"() {
      MATE2 = 1e6;
      VALUE = { k: 6e3, r: 900, c: 450, n: 400, b: 200, a: 200, p: 100 };
      XiangqiAI = class {
        constructor(level) {
          this.level = Math.max(1, Math.min(3, Number(level) || 2));
        }
        chooseMove(game) {
          const rootMoves = orderMoves2(game.allMoves(game.turn));
          if (!rootMoves.length) return null;
          if (rootMoves.length === 1) return rootMoves[0];
          if (this.level === 1) {
            const scored = [];
            for (const move of rootMoves.slice(0, 18)) {
              game.apply(move);
              const score = -evaluateForTurn2(game) + (Math.random() * 80 - 40);
              game.undo();
              scored.push({ move, score });
            }
            scored.sort(function(a, b) {
              return b.score - a.score;
            });
            const pool = scored.slice(0, Math.min(3, scored.length));
            return pool[Math.floor(Math.random() * pool.length)].move;
          }
          const maxDepth = this.level === 2 ? 2 : 3;
          const deadline = Date.now() + (this.level === 2 ? 450 : 1200);
          const ctx = { nodes: 0, deadline, stop: false };
          let best = rootMoves[0];
          let orderedRoot = rootMoves;
          for (let depth = 1; depth <= maxDepth; depth++) {
            let alpha = -Infinity;
            let localBest = null;
            const scores = [];
            for (const move of orderedRoot) {
              game.apply(move);
              const score = -negamax2(game, depth - 1, -Infinity, -alpha, ctx, 1);
              game.undo();
              if (ctx.stop) break;
              scores.push({ move, score });
              if (score > alpha) {
                alpha = score;
                localBest = move;
              }
            }
            if (ctx.stop) break;
            if (localBest) {
              best = localBest;
              scores.sort(function(a, b) {
                return b.score - a.score;
              });
              orderedRoot = scores.map(function(item) {
                return item.move;
              });
            }
            if (alpha > MATE2 - 1e3) break;
          }
          return best;
        }
      };
    }
  });

  // js/games/xiangqi.js
  var xiangqi_exports = {};
  __export(xiangqi_exports, {
    mount: () => mount7
  });
  function mount7(root, ctx) {
    let game = new Xiangqi();
    game.over = false;
    let mode = "ai";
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
    root.innerHTML = '<div class="game-page" data-game="xiangqi"><div class="game-head"><a class="back-link" href="#/">\u2190 \u8FD4\u56DE\u5927\u5385</a><div class="game-title-row"><div><span class="eyebrow">XIANGQI</span><h1>\u4E2D\u56FD\u8C61\u68CB</h1><p class="sub">\u695A\u6CB3\u6C49\u754C\uFF0C\u9A6C\u817F\u8C61\u773C\u3002\u7EA2\u65B9\u5148\u884C\uFF0C\u5C06\u6B7B\u6216\u56F0\u6BD9\u5BF9\u65B9\u5373\u80DC\u3002\u53EF\u4EBA\u673A\u5BF9\u6218\uFF0C\u4E5F\u53EF\u672C\u5730\u53CC\u4EBA\u3002</p></div><div class="mode-tabs" id="xiangqi-modes"><button type="button" data-mode="ai" class="active">\u4EBA\u673A\u5BF9\u6218</button><button type="button" data-mode="local">\u672C\u5730\u53CC\u4EBA</button></div></div></div><div class="game-layout"><div class="board-card"><div class="game-hud"><span class="hud-item">\u56DE\u5408 <strong id="xq-count">0</strong></span><span class="hud-item">\u8F6E\u5230 <strong id="xq-turn">\u7EA2\u65B9</strong></span><span class="spacer"></span><span class="hud-item" id="xq-mode-label">\u4EBA\u673A\u5BF9\u6218</span></div><div class="board-holder" style="max-width:560px"><canvas id="xq-canvas" class="pointer" aria-label="\u4E2D\u56FD\u8C61\u68CB\u68CB\u76D8"></canvas></div><div class="overlay hidden" id="xq-overlay"><div class="overlay-card"><div class="result-eyebrow">XIANGQI</div><h2 id="xq-result">\u7EA2\u65B9\u80DC</h2><p id="xq-result-sub"></p><div id="xq-extra"></div><div class="overlay-actions" id="xq-overlay-actions"></div></div></div></div><aside class="game-side"><div class="side-card"><h3>\u5BF9\u5C40</h3><div class="players" id="xq-players"></div><p class="status-line" id="xq-status">\u8F6E\u5230\u4F60\u8D70\u68CB\u3002</p></div><div class="side-card"><h3>\u64CD\u4F5C</h3><div id="xq-controls"></div></div><div class="side-card"><h3>\u68CB\u8C31</h3><div class="move-list single-col" id="xq-moves"></div></div></aside></div></div>';
    canvas = root.querySelector("#xq-canvas");
    const countEl = root.querySelector("#xq-count");
    const turnEl = root.querySelector("#xq-turn");
    const modeLabel = root.querySelector("#xq-mode-label");
    const playersEl = root.querySelector("#xq-players");
    const statusEl = root.querySelector("#xq-status");
    const controlsEl = root.querySelector("#xq-controls");
    const movesEl = root.querySelector("#xq-moves");
    const overlay = root.querySelector("#xq-overlay");
    const resultTitle = root.querySelector("#xq-result");
    const resultSub = root.querySelector("#xq-result-sub");
    const extraEl = root.querySelector("#xq-extra");
    const overlayActions = root.querySelector("#xq-overlay-actions");
    function sideName(color) {
      return color === "r" ? "\u7EA2\u65B9" : "\u9ED1\u65B9";
    }
    function canPlay() {
      if (game.over) return false;
      if (mode === "ai") return !busy && game.turn === "r";
      return true;
    }
    function playerRow(options) {
      return '<div class="player-row' + (options.active ? " active" : "") + '"><span class="player-dot ' + options.dot + '"></span><div class="player-main"><span class="player-name">' + options.name + '</span><span class="player-meta">' + options.meta + "</span></div>" + (options.tag ? '<span class="turn-indicator">' + esc(options.tag) + "</span>" : "") + "</div>";
    }
    function renderPlayers() {
      const active = !game.over;
      playersEl.innerHTML = playerRow({
        name: mode === "ai" ? '\u4F60 <span class="muted" style="font-weight:400">\u7EA2\u65B9</span>' : "\u7EA2\u65B9",
        meta: mode === "ai" ? "\u6267\u7EA2\u5148\u884C" : "\u5148\u624B",
        dot: "red",
        active: active && game.turn === "r",
        tag: active && game.turn === "r" ? "\u8D70\u5B50" : ""
      }) + playerRow({
        name: mode === "ai" ? '\u7535\u8111 <span class="muted" style="font-weight:400">\u9ED1\u65B9</span>' : "\u9ED1\u65B9",
        meta: mode === "ai" ? "\u7B49\u7EA7 \xB7 " + AI_LEVELS[aiLevel - 1].name : "\u540E\u624B",
        dot: "black",
        active: active && game.turn === "b",
        tag: active && game.turn === "b" ? "\u8D70\u5B50" : ""
      });
    }
    function renderStatus() {
      if (game.over) {
        const status = game.status();
        statusEl.textContent = status.winner ? sideName(status.winner) + "\u83B7\u80DC \xB7 " + (REASONS2[status.reason] || "") : "\u548C\u68CB \xB7 " + (REASONS2[status.reason] || "");
      } else if (busy) {
        statusEl.innerHTML = "\u7535\u8111\u6B63\u5728\u601D\u8003\u2026";
      } else {
        const check = game.inCheck(game.turn);
        statusEl.innerHTML = (mode === "ai" && game.turn === "b" ? "\u7535\u8111\u8D70\u68CB\u3002" : mode === "ai" ? "<strong>\u8F6E\u5230\u4F60\u8D70\u68CB\u3002</strong>" : sideName(game.turn) + "\u8D70\u68CB\u3002") + (check ? " <strong>\u5C06\u519B\uFF01</strong>" : "");
      }
    }
    function renderHud() {
      countEl.textContent = String(game.moveLog.length);
      modeLabel.textContent = mode === "ai" ? "\u4EBA\u673A\u5BF9\u6218" : "\u672C\u5730\u53CC\u4EBA";
      turnEl.textContent = game.over ? "\u2014" : sideName(game.turn);
    }
    function renderMoves() {
      if (!game.moveLog.length) {
        movesEl.innerHTML = '<div class="moves-empty">\u8FD8\u6CA1\u6709\u8D70\u5B50\u3002</div>';
        return;
      }
      const list = game.moveLog.slice(-40);
      const offset = game.moveLog.length - list.length;
      movesEl.innerHTML = list.map(function(item, index) {
        return '<div class="move-item"><span class="move-no">' + (offset + index + 1) + '</span><span class="move-san">' + esc(item) + "</span></div>";
      }).join("");
      movesEl.scrollTop = movesEl.scrollHeight;
    }
    function renderControls() {
      if (mode === "ai") {
        controlsEl.innerHTML = '<div class="field-inline"><span>\u7535\u8111\u96BE\u5EA6</span><span></span></div><div class="segmented">' + AI_LEVELS.map(function(item) {
          return '<button type="button" data-level="' + item.level + '" class="' + (item.level === aiLevel ? "active" : "") + '">' + esc(item.name) + "</button>";
        }).join("") + '</div><div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4F60\u6267\u7EA2\u5148\u884C\u3002' + esc(AI_LEVELS[aiLevel - 1].note) + "\u3002</p>";
        return;
      }
      controlsEl.innerHTML = '<div class="game-actions"><button type="button" class="btn primary full" data-restart>\u91CD\u65B0\u5F00\u59CB</button></div><p class="hint">\u4E24\u4F4D\u68CB\u624B\u5171\u7528\u8FD9\u4E00\u5757\u68CB\u76D8\uFF0C\u7EA2\u65B9\u5148\u884C\u3002</p>';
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
      overlay.classList.add("hidden");
      renderAll();
    }
    function reasonText(status) {
      return status ? REASONS2[status.reason] || status.reason || "" : "";
    }
    function finishLocal(status) {
      game.over = true;
      let title = "\u548C\u68CB";
      if (status.winner) {
        if (mode === "ai") title = status.winner === "r" ? "\u4F60\u8D62\u4E86" : "\u7535\u8111\u8D62\u4E86";
        else title = sideName(status.winner) + "\u80DC";
      }
      resultTitle.textContent = title;
      resultTitle.className = !status.winner ? "" : mode === "ai" && status.winner === "b" ? "loss" : "win";
      resultSub.textContent = (status.winner ? sideName(status.winner) + "\u83B7\u80DC" : "\u548C\u68CB") + " \xB7 " + reasonText(status) + " \xB7 \u5171 " + game.moveLog.length + " \u624B";
      extraEl.innerHTML = "";
      overlayActions.innerHTML = '<button type="button" class="btn primary" data-restart>\u518D\u6765\u4E00\u5C40</button><a class="btn ghost" href="#/">\u8FD4\u56DE\u5927\u5385</a>';
      overlay.classList.remove("hidden");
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
      if (mode === "ai" && game.turn === "b") {
        busy = true;
        renderPlayers();
        renderStatus();
        if (aiTimer) clearTimeout(aiTimer);
        aiTimer = setTimeout(function() {
          aiTimer = null;
          if (disposed || mode !== "ai" || game.over || game.turn !== "b") {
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
      const candidates = game.movesFrom(from).filter(function(move) {
        return move.to === to;
      });
      if (!candidates.length) return;
      playLocal(from, to);
    }
    function onSquare(index) {
      if (!canPlay()) return;
      if (selected >= 0) {
        const isLegal = legal.some(function(move) {
          return move.to === index;
        });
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
      wood.addColorStop(0, "#f0dcb8");
      wood.addColorStop(0.55, "#e8cfa4");
      wood.addColorStop(1, "#dfc190");
      ctx2.fillStyle = wood;
      roundRect(ctx2, 0, 0, width, height, 10);
      ctx2.fill();
      const marginX = width * 0.082;
      const step = (width - marginX * 2) / 8;
      const marginY = (height - step * 9) / 2;
      geom = { marginX, marginY, step, width, height };
      const x0 = marginX;
      const y0 = marginY;
      const x8 = x0 + step * 8;
      const y9 = y0 + step * 9;
      ctx2.strokeStyle = "rgba(120,88,49,0.9)";
      ctx2.lineWidth = Math.max(1, width * 22e-4);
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
      ctx2.strokeStyle = "rgba(112,80,44,0.65)";
      ctx2.lineWidth = Math.max(1, width * 18e-4);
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
      ctx2.fillStyle = "rgba(116,84,47,0.72)";
      ctx2.font = "500 " + Math.max(14, step * 0.42) + 'px Georgia, "Songti SC", "STSong", "SimSun", serif';
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText("\u695A  \u6CB3", x0 + step * 1.9, y0 + step * 4.5);
      ctx2.fillText("\u6F22  \u754C", x0 + step * 6.1, y0 + step * 4.5);
      if (game.lastMove && game.lastMove.from !== void 0) {
        ctx2.fillStyle = "rgba(201,164,74,0.3)";
        for (const square of [game.lastMove.from, game.lastMove.to]) {
          const display = displayOf(square);
          ctx2.fillRect(x0 + display.col * step - step * 0.42, y0 + display.row * step - step * 0.42, step * 0.84, step * 0.84);
        }
      }
      if (game.inCheck(game.turn)) {
        const king = game.kingIndex(game.turn);
        if (king >= 0) {
          const display = displayOf(king);
          ctx2.strokeStyle = "rgba(176,60,38,0.9)";
          ctx2.lineWidth = Math.max(2, step * 0.06);
          ctx2.beginPath();
          ctx2.arc(x0 + display.col * step, y0 + display.row * step, step * 0.48, 0, Math.PI * 2);
          ctx2.stroke();
        }
      }
      if (selected >= 0) {
        const display = displayOf(selected);
        ctx2.strokeStyle = "#b4862f";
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
          ctx2.strokeStyle = "rgba(45,106,79,0.75)";
          ctx2.lineWidth = Math.max(2, step * 0.05);
          ctx2.beginPath();
          ctx2.arc(cx, cy, step * 0.44, 0, Math.PI * 2);
          ctx2.stroke();
        } else {
          ctx2.fillStyle = "rgba(45,106,79,0.32)";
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
        ctx2.fillStyle = "rgba(255,255,255,0.18)";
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
      const fill = red ? "#f8ead6" : "#f2e7d2";
      const color = red ? "#b23a2f" : "#2f3336";
      ctx2.save();
      ctx2.shadowColor = "rgba(80,55,25,0.32)";
      ctx2.shadowBlur = step * 0.16;
      ctx2.shadowOffsetY = step * 0.05;
      const gradient = ctx2.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.15, x, y, radius * 1.1);
      gradient.addColorStop(0, "#fffaf0");
      gradient.addColorStop(0.72, fill);
      gradient.addColorStop(1, red ? "#e5cfb0" : "#dfcfb3");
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
      ctx2.font = "700 " + Math.floor(step * 0.5) + 'px "Songti SC", "STSong", "SimSun", "Microsoft YaHei", serif';
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText(NAMES[piece] || "", x, y + step * 0.02);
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
      for (const button of root.querySelectorAll("[data-mode]")) {
        button.classList.toggle("active", button.dataset.mode === mode);
      }
    }
    function switchMode(next) {
      if (next === mode) return;
      if (next !== "ai" && next !== "local") return;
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
      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        switchMode(modeButton.dataset.mode);
        return;
      }
      if (event.target.closest("[data-restart]")) {
        newGame();
        return;
      }
      const levelButton = event.target.closest("[data-level]");
      if (levelButton) {
        aiLevel = Number(levelButton.dataset.level);
        renderControls();
        renderPlayers();
      }
    }
    function resize() {
      const holder = root.querySelector(".board-holder");
      if (!holder) return;
      const maxByHeight = Math.max(320, window.innerHeight - 300);
      const width = Math.floor(Math.max(270, Math.min(holder.clientWidth, 540, maxByHeight * 0.88)));
      const height = Math.round(width * 10 / 9);
      gfx = setupCanvas(canvas, width, height);
      draw();
    }
    root.addEventListener("click", onClick);
    canvas.addEventListener("click", onCanvasClick);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);
    resize();
    newGame();
    return function() {
      disposed = true;
      if (aiTimer) clearTimeout(aiTimer);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("click", onCanvasClick);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }
  var NAMES, REASONS2;
  var init_xiangqi2 = __esm({
    "js/games/xiangqi.js"() {
      init_xiangqi();
      init_xiangqi_ai();
      init_games_meta();
      init_util();
      init_canvas();
      NAMES = {
        K: "\u5E05",
        A: "\u4ED5",
        B: "\u76F8",
        N: "\u9A6C",
        R: "\u8F66",
        C: "\u70AE",
        P: "\u5175",
        k: "\u5C06",
        a: "\u58EB",
        b: "\u8C61",
        n: "\u99AC",
        r: "\u8ECA",
        c: "\u7832",
        p: "\u5352"
      };
      REASONS2 = {
        checkmate: "\u5C06\u6740",
        stalemate: "\u56F0\u6BD9",
        fifty: "\u516D\u5341\u56DE\u5408\u89C4\u5219"
      };
    }
  });

  // js/pages/home.js
  init_games_meta();
  init_util();
  function heroArt() {
    const start = 46;
    const step = 38.5;
    let grid = "";
    for (let i = 0; i < 9; i++) {
      const pos = (start + step * i).toFixed(1);
      grid += '<line x1="' + start + '" y1="' + pos + '" x2="' + (start + step * 8).toFixed(1) + '" y2="' + pos + '" />';
      grid += '<line x1="' + pos + '" y1="' + start + '" x2="' + pos + '" y2="' + (start + step * 8).toFixed(1) + '" />';
    }
    const points = [[2, 2], [6, 2], [2, 6], [6, 6], [4, 4]];
    let stars = "";
    for (const point of points) {
      stars += '<circle cx="' + (start + step * point[0]).toFixed(1) + '" cy="' + (start + step * point[1]).toFixed(1) + '" r="2" fill="#a98f66" opacity=".55" />';
    }
    const stones = [
      [3, 3, "green"],
      [5, 4, "green"],
      [4, 5, "green"],
      [6, 2, "green"],
      [4, 3, "clay"],
      [5, 5, "clay"],
      [2, 4, "clay"],
      [3, 6, "dark"]
    ];
    let pieces = "";
    for (const stone of stones) {
      const x = (start + step * stone[0]).toFixed(1);
      const y = (start + step * stone[1]).toFixed(1);
      const fill = stone[2] === "green" ? "url(#stoneGreen)" : stone[2] === "clay" ? "url(#stoneClay)" : "url(#stoneDark)";
      pieces += '<circle cx="' + x + '" cy="' + y + '" r="14.5" fill="' + fill + '" filter="url(#stoneShadow)" />';
      pieces += '<circle cx="' + (Number(x) - 4.2) + '" cy="' + (Number(y) - 5) + '" r="4.2" fill="#ffffff" opacity=".18" />';
    }
    return '<svg viewBox="0 0 400 400" role="img" aria-label="\u56F4\u68CB\u76D8\u4E0E\u68CB\u5B50\u63D2\u753B"><defs><linearGradient id="boardFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf4e6"/><stop offset="1" stop-color="#f0e3ca"/></linearGradient><radialGradient id="stoneGreen" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#4b8a6c"/><stop offset="1" stop-color="#245843"/></radialGradient><radialGradient id="stoneClay" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#c87a55"/><stop offset="1" stop-color="#9c4527"/></radialGradient><radialGradient id="stoneDark" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#4a463f"/><stop offset="1" stop-color="#22201c"/></radialGradient><filter id="stoneShadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#5a4527" flood-opacity=".35"/></filter></defs><rect width="400" height="400" fill="url(#boardFace)"/><rect x="16" y="16" width="368" height="368" rx="14" fill="none" stroke="#d9c6a4" stroke-width="1.2"/><g stroke="#b79a6c" stroke-width="1" opacity=".85">' + grid + "</g>" + stars + pieces + "</svg>";
  }
  function cardFoot(game) {
    if (game.type === "board") return '<span class="muted">\u4EBA\u673A \xB7 \u672C\u5730\u53CC\u4EBA</span>';
    if (game.key === "minesweeper") return '<span class="muted">\u5355\u4EBA \xB7 \u8BA1\u65F6\u6311\u6218</span>';
    return '<span class="muted">\u5355\u4EBA \xB7 \u8857\u673A</span>';
  }
  function mount(root) {
    const cards = GAMES.map(function(game) {
      return '<a class="game-card" data-game="' + game.key + '" href="#/game/' + game.key + '"><span class="game-icon">' + GAME_ICONS[game.key] + "</span><h3>" + esc(game.name) + "</h3><p>" + esc(game.blurb) + '</p><div class="tags">' + game.tags.map(function(tag) {
        return '<span class="tag">' + esc(tag) + "</span>";
      }).join("") + '</div><div class="card-foot">' + cardFoot(game) + '<span class="card-arrow">\u2192</span></div></a>';
    }).join("");
    root.innerHTML = '<section class="hero"><div class="hero-copy"><span class="eyebrow">\u6253\u5F00\u5373\u73A9 \xB7 \u672C\u5730\u53CC\u4EBA \xB7 \u79BB\u7EBF\u53EF\u73A9</span><h1>\u4E00\u65B9\u68CB\u76D8\uFF0C<em>\u516D\u79CD\u8F83\u91CF</em>\u3002</h1><p class="hero-lead">\u4ECE\u626B\u96F7\u3001\u8D2A\u5403\u86C7\u5230\u56FD\u9645\u8C61\u68CB\u4E0E\u4E2D\u56FD\u8C61\u68CB\u3002\u6240\u6709\u6E38\u620F\u90FD\u5728\u6D4F\u89C8\u5668\u672C\u5730\u8FD0\u884C\uFF1A\u4E0E\u7535\u8111\u8FC7\u62DB\uFF0C\u6216\u8005\u548C\u670B\u53CB\u5171\u7528\u4E00\u5757\u5C4F\u5E55\uFF0C\u6253\u5F00\u5C31\u80FD\u5F00\u59CB\u3002</p><div class="hero-actions"><a class="btn primary lg" href="#/game/gomoku">\u5F00\u59CB\u5BF9\u5F08 <span class="arrow">\u2192</span></a><a class="btn ghost lg" href="#/game/minesweeper">\u6765\u4E00\u5C40\u626B\u96F7</a></div><div class="hero-stats"><div class="stat"><strong>6</strong><span>\u6B3E\u6E38\u620F</span></div><div class="stat"><strong>3</strong><span>\u6B3E\u5355\u4EBA\u6E38\u620F</span></div><div class="stat"><strong>3</strong><span>\u6B3E\u68CB\u7C7B\u5BF9\u6218</span></div></div></div><div class="hero-art"><div class="hero-board">' + heroArt() + '</div><div class="hero-chip"><span class="dot"></span><span>\u672C\u5730\u8FD0\u884C \xB7 <b>\u65E0\u9700\u8054\u7F51</b></span></div></div></section><section class="section"><div class="section-head"><div><span class="eyebrow">THE LIBRARY</span><h2>\u5168\u90E8\u6E38\u620F</h2></div><p>\u4E09\u6B3E\u5355\u4EBA\u6E38\u620F\uFF0C\u4E09\u6B3E\u7ECF\u5178\u68CB\u7C7B\u3002\u65E0\u9700\u4E0B\u8F7D\uFF0C\u6253\u5F00\u7F51\u9875\u5C31\u80FD\u5F00\u59CB\u3002</p></div><div class="game-grid">' + cards + '</div></section><section class="principles"><div class="principle"><span class="num">01 / INSTANT</span><h3>\u6253\u5F00\u5373\u73A9</h3><p>\u4E0D\u7528\u7B49\u5F85\uFF0C\u4E5F\u6CA1\u6709\u591A\u4F59\u7684\u5165\u53E3\u3002\u6253\u5F00\u9875\u9762\uFF0C\u9009\u62E9\u4E00\u6B3E\u6E38\u620F\uFF0C\u9A6C\u4E0A\u5F00\u59CB\u3002</p></div><div class="principle"><span class="num">02 / PLAY</span><h3>\u4EBA\u673A\u6216\u540C\u5C4F</h3><p>\u68CB\u7C7B\u63D0\u4F9B\u4E09\u6863 AI \u548C\u672C\u5730\u53CC\u4EBA\u6A21\u5F0F\uFF0C\u4E24\u4F4D\u68CB\u624B\u5171\u7528\u4E00\u5757\u68CB\u76D8\u8F6E\u6D41\u843D\u5B50\u3002</p></div><div class="principle"><span class="num">03 / LOCAL</span><h3>\u5B8C\u5168\u672C\u5730</h3><p>\u89C4\u5219\u3001AI \u548C\u753B\u9762\u90FD\u5728\u6D4F\u89C8\u5668\u4E2D\u8FD0\u884C\uFF0C\u4E0D\u4E0A\u4F20\u6210\u7EE9\uFF0C\u4E0D\u4F9D\u8D56\u670D\u52A1\u5668\u3002</p></div></section>';
  }

  // js/app.js
  init_games_meta();
  init_util();
  var appRoot = document.getElementById("app");
  var currentCleanup = null;
  var renderToken = 0;
  var currentSection = "home";
  var GAME_LOADERS = {
    minesweeper: function() {
      return Promise.resolve().then(() => (init_minesweeper(), minesweeper_exports));
    },
    snake: function() {
      return Promise.resolve().then(() => (init_snake(), snake_exports));
    },
    tetris: function() {
      return Promise.resolve().then(() => (init_tetris(), tetris_exports));
    },
    gomoku: function() {
      return Promise.resolve().then(() => (init_gomoku2(), gomoku_exports));
    },
    chess: function() {
      return Promise.resolve().then(() => (init_chess2(), chess_exports));
    },
    xiangqi: function() {
      return Promise.resolve().then(() => (init_xiangqi2(), xiangqi_exports));
    }
  };
  function updateNav(section) {
    const nav = section === "game" ? "home" : section;
    for (const link of document.querySelectorAll(".main-nav a")) {
      link.classList.toggle("active", link.dataset.nav === nav);
    }
  }
  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts[0] === "game" && parts[1]) return { section: "game", game: parts[1] };
    return { section: "home" };
  }
  function resetScroll() {
    window.scrollTo(0, 0);
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(function() {
        window.scrollTo(0, 0);
      });
    }
    setTimeout(function() {
      window.scrollTo(0, 0);
    }, 30);
  }
  function notFound(gameKey) {
    appRoot.innerHTML = '<section class="page-head"><span class="eyebrow">NOT FOUND</span><h1>\u8FD9\u5F20\u68CB\u76D8\u4E0D\u5B58\u5728</h1><p>\u6CA1\u6709\u627E\u5230\u540D\u4E3A \u201C' + esc(gameKey) + '\u201D \u7684\u6E38\u620F\u3002\u5B83\u53EF\u80FD\u5DF2\u7ECF\u88AB\u6536\u8D77\u6765\u4E86\u3002</p><div class="hero-actions"><a class="btn primary" href="#/">\u56DE\u5230\u6E38\u620F\u5927\u5385</a></div></section>';
  }
  async function renderRoute() {
    const token = ++renderToken;
    const route = parseRoute();
    currentSection = route.section;
    updateNav(route.section);
    if (currentCleanup) {
      try {
        currentCleanup();
      } catch (_) {
      }
      currentCleanup = null;
    }
    appRoot.innerHTML = "";
    window.scrollTo(0, 0);
    if (route.section === "game") {
      const game = GAME_MAP[route.game];
      if (!game) {
        notFound(route.game);
        document.title = "\u672A\u627E\u5230 \xB7 \u5F08\u5883";
        return;
      }
      document.title = game.name + " \xB7 \u5F08\u5883";
      appRoot.innerHTML = spinnerHtml("\u6B63\u5728\u6446\u597D\u68CB\u76D8");
      try {
        const module = await GAME_LOADERS[route.game]();
        if (token !== renderToken) return;
        appRoot.innerHTML = "";
        currentCleanup = module.mount(appRoot, {}) || null;
        resetScroll();
      } catch (error) {
        console.error(error);
        if (token !== renderToken) return;
        appRoot.innerHTML = '<section class="page-head"><span class="eyebrow">ERROR</span><h1>\u68CB\u76D8\u6CA1\u6709\u6446\u597D</h1><p>' + esc(error.message) + '</p><div class="hero-actions"><a class="btn primary" href="#/">\u56DE\u5230\u5927\u5385</a></div></section>';
      }
      return;
    }
    document.title = "\u5F08\u5883 \xB7 \u5355\u673A\u68CB\u724C\u6E38\u620F\u5385";
    currentCleanup = mount(appRoot, {}) || null;
    resetScroll();
  }
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();
