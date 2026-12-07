export const GAMES = [
  {
    key: 'minesweeper',
    name: '扫雷',
    en: 'MINESWEEPER',
    type: 'single',
    blurb: '翻开方格，避开地雷。用最短的时间清除整片雷区。',
    tags: ['单人挑战', '计时', '三级难度'],
    levels: [
      { key: 'easy', name: '初级 · 9×9', short: '初级' },
      { key: 'medium', name: '中级 · 16×16', short: '中级' },
      { key: 'hard', name: '高级 · 30×16', short: '高级' }
    ],
    foot: '单人 · 计时挑战'
  },
  {
    key: 'snake',
    name: '贪吃蛇',
    en: 'SNAKE',
    type: 'single',
    blurb: '转向、进食、变长。速度会随长度加快，别咬到自己。',
    tags: ['单人挑战', '街机', '键盘 / 触屏'],
    levels: [{ key: 'classic', name: '经典', short: '经典' }],
    foot: '单人 · 街机'
  },
  {
    key: 'tetris',
    name: '俄罗斯方块',
    en: 'TETRIS',
    type: 'single',
    blurb: '堆叠、消行、连击。在方块填满之前，尽可能拿到更高的分数。',
    tags: ['单人挑战', '街机', '键盘 / 触屏'],
    levels: [{ key: 'classic', name: '经典', short: '经典' }],
    foot: '单人 · 街机'
  },
  {
    key: 'gomoku',
    name: '五子棋',
    en: 'GOMOKU',
    type: 'board',
    blurb: '十五路棋盘，五子连珠。与电脑过招，或和朋友在同一块屏幕上轮流落子。',
    tags: ['人机', '本地双人', '无需联网'],
    levels: [{ key: 'classic', name: '标准', short: '标准' }],
    foot: '人机 · 本地双人'
  },
  {
    key: 'chess',
    name: '国际象棋',
    en: 'CHESS',
    type: 'board',
    blurb: '完整规则的国际象棋，支持王车易位、吃过路兵与兵升变；可人机，也可本地双人。',
    tags: ['人机', '本地双人', '无需联网'],
    levels: [{ key: 'classic', name: '标准', short: '标准' }],
    foot: '人机 · 本地双人'
  },
  {
    key: 'xiangqi',
    name: '中国象棋',
    en: 'XIANGQI',
    type: 'board',
    blurb: '楚河汉界，马腿象眼。经典中国象棋规则，支持人机与本地双人。',
    tags: ['人机', '本地双人', '无需联网'],
    levels: [{ key: 'classic', name: '标准', short: '标准' }],
    foot: '人机 · 本地双人'
  }
];

export const GAME_MAP = {};
for (const game of GAMES) GAME_MAP[game.key] = game;

export const SINGLE_GAMES = GAMES.filter(function (game) { return game.type === 'single'; });
export const BOARD_GAMES = GAMES.filter(function (game) { return game.type === 'board'; });

export const AI_LEVELS = [
  { level: 1, name: '入门', note: '轻松一局，适合熟悉规则' },
  { level: 2, name: '进阶', note: '会计算得失，偶尔设下陷阱' },
  { level: 3, name: '大师', note: '认真思考每一手，落子不饶人' }
];

export function gameName(key) {
  return GAME_MAP[key] ? GAME_MAP[key].name : key;
}

export function levelName(gameKey, levelKey) {
  const game = GAME_MAP[gameKey];
  if (!game) return levelKey || '';
  const level = game.levels.find(function (item) { return item.key === levelKey; });
  return level ? level.short : (levelKey || '');
}

export const GAME_ICONS = {
  minesweeper: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="3.2" y="3.2" width="25.6" height="25.6" rx="5" stroke="currentColor" stroke-width="1.7"/><path d="M11.8 3.5v25M20.2 3.5v25M3.5 11.8h25M3.5 20.2h25" stroke="currentColor" stroke-width="1.1" opacity=".55"/><circle cx="16" cy="16" r="2.3" fill="currentColor"/><path d="M16 10.4v1.8M16 19.8v1.8M10.4 16h1.8M19.8 16h1.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  snake: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M8 9.5h6.5v6.5H21v6.5h-5" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="8.5" r="2.4" fill="currentColor"/><circle cx="8" cy="9.5" r="2" fill="currentColor" opacity=".45"/></svg>',
  tetris: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="4" y="8" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="12.5" y="8" width="7" height="7" rx="1.6" fill="currentColor" opacity=".8"/><rect x="21" y="8" width="7" height="7" rx="1.6" fill="currentColor" opacity=".35"/><rect x="12.5" y="16.5" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="12.5" y="25" width="7" height="7" rx="1.6" fill="currentColor" opacity=".55"/></svg>',
  gomoku: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 10h24M4 16h24M4 22h24M10 4v24M16 4v24M22 4v24" stroke="currentColor" stroke-width="1.1" opacity=".55"/><circle cx="16" cy="16" r="4.1" fill="currentColor"/><circle cx="22" cy="10" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="10" cy="22" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
  chess: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4.5c2.2 0 3.8 1.7 3.8 3.9 0 1.4-.7 2.6-1.8 3.3 2.5 1.3 4.3 4.2 5.1 8.3H8.9c.8-4.1 2.6-7 5.1-8.3-1.1-.7-1.8-1.9-1.8-3.3 0-2.2 1.6-3.9 3.8-3.9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 20h12M7.5 24h17M6.5 27.5h19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  xiangqi: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 8h24M4 16h24M4 24h24M8 4v24M16 4v24M24 4v24" stroke="currentColor" stroke-width="1.1" opacity=".45"/><circle cx="16" cy="16" r="9" fill="#fffdf8" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><text x="16" y="20.4" text-anchor="middle" font-family="Songti SC, STSong, SimSun, serif" font-size="10.5" font-weight="700" fill="currentColor">将</text></svg>'
};
