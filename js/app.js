import * as homePage from './pages/home.js';
import { GAME_MAP } from './games-meta.js';
import { esc, spinnerHtml } from './util.js';

const appRoot = document.getElementById('app');
let currentCleanup = null;
let renderToken = 0;
let currentSection = 'home';

const GAME_LOADERS = {
  minesweeper: function () { return import('./games/minesweeper.js'); },
  snake: function () { return import('./games/snake.js'); },
  tetris: function () { return import('./games/tetris.js'); },
  gomoku: function () { return import('./games/gomoku.js'); },
  chess: function () { return import('./games/chess.js'); },
  xiangqi: function () { return import('./games/xiangqi.js'); }
};

function updateNav(section) {
  const nav = section === 'game' ? 'home' : section;
  for (const link of document.querySelectorAll('.main-nav a')) {
    link.classList.toggle('active', link.dataset.nav === nav);
  }
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'game' && parts[1]) return { section: 'game', game: parts[1] };
  return { section: 'home' };
}

function resetScroll() {
  window.scrollTo(0, 0);
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
  }
  setTimeout(function () { window.scrollTo(0, 0); }, 30);
}

function notFound(gameKey) {
  appRoot.innerHTML =
    '<section class="page-head">' +
      '<span class="eyebrow">NOT FOUND</span>' +
      '<h1>这张棋盘不存在</h1>' +
      '<p>没有找到名为 “' + esc(gameKey) + '” 的游戏。它可能已经被收起来了。</p>' +
      '<div class="hero-actions"><a class="btn primary" href="#/">回到游戏大厅</a></div>' +
    '</section>';
}

async function renderRoute() {
  const token = ++renderToken;
  const route = parseRoute();
  currentSection = route.section;
  updateNav(route.section);
  if (currentCleanup) {
    try { currentCleanup(); } catch (_) {}
    currentCleanup = null;
  }
  appRoot.innerHTML = '';
  window.scrollTo(0, 0);

  if (route.section === 'game') {
    const game = GAME_MAP[route.game];
    if (!game) {
      notFound(route.game);
      document.title = '未找到 · 弈境';
      return;
    }
    document.title = game.name + ' · 弈境';
    appRoot.innerHTML = spinnerHtml('正在摆好棋盘');
    try {
      const module = await GAME_LOADERS[route.game]();
      if (token !== renderToken) return;
      appRoot.innerHTML = '';
      currentCleanup = module.mount(appRoot, {}) || null;
      resetScroll();
    } catch (error) {
      console.error(error);
      if (token !== renderToken) return;
      appRoot.innerHTML =
        '<section class="page-head"><span class="eyebrow">ERROR</span><h1>棋盘没有摆好</h1><p>' + esc(error.message) + '</p><div class="hero-actions"><a class="btn primary" href="#/">回到大厅</a></div></section>';
    }
    return;
  }

  document.title = '弈境 · 单机棋牌游戏厅';
  currentCleanup = homePage.mount(appRoot, {}) || null;
  resetScroll();
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
