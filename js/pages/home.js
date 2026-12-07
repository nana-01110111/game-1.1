import { GAMES, GAME_ICONS } from '../games-meta.js';
import { esc } from '../util.js';

function heroArt() {
  const start = 46;
  const step = 38.5;
  let grid = '';
  for (let i = 0; i < 9; i++) {
    const pos = (start + step * i).toFixed(1);
    grid += '<line x1="' + start + '" y1="' + pos + '" x2="' + (start + step * 8).toFixed(1) + '" y2="' + pos + '" />';
    grid += '<line x1="' + pos + '" y1="' + start + '" x2="' + pos + '" y2="' + (start + step * 8).toFixed(1) + '" />';
  }
  const points = [[2, 2], [6, 2], [2, 6], [6, 6], [4, 4]];
  let stars = '';
  for (const point of points) {
    stars += '<circle cx="' + (start + step * point[0]).toFixed(1) + '" cy="' + (start + step * point[1]).toFixed(1) + '" r="2" fill="#a98f66" opacity=".55" />';
  }
  const stones = [
    [3, 3, 'green'], [5, 4, 'green'], [4, 5, 'green'], [6, 2, 'green'],
    [4, 3, 'clay'], [5, 5, 'clay'], [2, 4, 'clay'], [3, 6, 'dark']
  ];
  let pieces = '';
  for (const stone of stones) {
    const x = (start + step * stone[0]).toFixed(1);
    const y = (start + step * stone[1]).toFixed(1);
    const fill = stone[2] === 'green' ? 'url(#stoneGreen)' : stone[2] === 'clay' ? 'url(#stoneClay)' : 'url(#stoneDark)';
    pieces += '<circle cx="' + x + '" cy="' + y + '" r="14.5" fill="' + fill + '" filter="url(#stoneShadow)" />';
    pieces += '<circle cx="' + (Number(x) - 4.2) + '" cy="' + (Number(y) - 5) + '" r="4.2" fill="#ffffff" opacity=".18" />';
  }
  return '<svg viewBox="0 0 400 400" role="img" aria-label="围棋盘与棋子插画">' +
    '<defs>' +
    '<linearGradient id="boardFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf4e6"/><stop offset="1" stop-color="#f0e3ca"/></linearGradient>' +
    '<radialGradient id="stoneGreen" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#4b8a6c"/><stop offset="1" stop-color="#245843"/></radialGradient>' +
    '<radialGradient id="stoneClay" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#c87a55"/><stop offset="1" stop-color="#9c4527"/></radialGradient>' +
    '<radialGradient id="stoneDark" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#4a463f"/><stop offset="1" stop-color="#22201c"/></radialGradient>' +
    '<filter id="stoneShadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#5a4527" flood-opacity=".35"/></filter>' +
    '</defs>' +
    '<rect width="400" height="400" fill="url(#boardFace)"/>' +
    '<rect x="16" y="16" width="368" height="368" rx="14" fill="none" stroke="#d9c6a4" stroke-width="1.2"/>' +
    '<g stroke="#b79a6c" stroke-width="1" opacity=".85">' + grid + '</g>' +
    stars + pieces +
    '</svg>';
}

function cardFoot(game) {
  if (game.type === 'board') return '<span class="muted">人机 · 本地双人</span>';
  if (game.key === 'minesweeper') return '<span class="muted">单人 · 计时挑战</span>';
  return '<span class="muted">单人 · 街机</span>';
}

export function mount(root) {
  const cards = GAMES.map(function (game) {
    return '<a class="game-card" data-game="' + game.key + '" href="#/game/' + game.key + '">' +
      '<span class="game-icon">' + GAME_ICONS[game.key] + '</span>' +
      '<h3>' + esc(game.name) + '</h3>' +
      '<p>' + esc(game.blurb) + '</p>' +
      '<div class="tags">' + game.tags.map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') + '</div>' +
      '<div class="card-foot">' + cardFoot(game) + '<span class="card-arrow">→</span></div>' +
      '</a>';
  }).join('');

  root.innerHTML =
    '<section class="hero">' +
      '<div class="hero-copy">' +
        '<span class="eyebrow">打开即玩 · 本地双人 · 离线可玩</span>' +
        '<h1>一方棋盘，<em>六种较量</em>。</h1>' +
        '<p class="hero-lead">从扫雷、贪吃蛇到国际象棋与中国象棋。所有游戏都在浏览器本地运行：与电脑过招，或者和朋友共用一块屏幕，打开就能开始。</p>' +
        '<div class="hero-actions">' +
          '<a class="btn primary lg" href="#/game/gomoku">开始对弈 <span class="arrow">→</span></a>' +
          '<a class="btn ghost lg" href="#/game/minesweeper">来一局扫雷</a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="stat"><strong>6</strong><span>款游戏</span></div>' +
          '<div class="stat"><strong>3</strong><span>款单人游戏</span></div>' +
          '<div class="stat"><strong>3</strong><span>款棋类对战</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-art">' +
        '<div class="hero-board">' + heroArt() + '</div>' +
        '<div class="hero-chip"><span class="dot"></span><span>本地运行 · <b>无需联网</b></span></div>' +
      '</div>' +
    '</section>' +
    '<section class="section">' +
      '<div class="section-head">' +
        '<div><span class="eyebrow">THE LIBRARY</span><h2>全部游戏</h2></div>' +
        '<p>三款单人游戏，三款经典棋类。无需下载，打开网页就能开始。</p>' +
      '</div>' +
      '<div class="game-grid">' + cards + '</div>' +
    '</section>' +
    '<section class="principles">' +
      '<div class="principle"><span class="num">01 / INSTANT</span><h3>打开即玩</h3><p>不用等待，也没有多余的入口。打开页面，选择一款游戏，马上开始。</p></div>' +
      '<div class="principle"><span class="num">02 / PLAY</span><h3>人机或同屏</h3><p>棋类提供三档 AI 和本地双人模式，两位棋手共用一块棋盘轮流落子。</p></div>' +
      '<div class="principle"><span class="num">03 / LOCAL</span><h3>完全本地</h3><p>规则、AI 和画面都在浏览器中运行，不上传成绩，不依赖服务器。</p></div>' +
    '</section>';
}