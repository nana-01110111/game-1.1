import { BOARD_SIZE, BLACK, WHITE, EMPTY, winningLine } from './gomoku.js';

const DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1]];
const WINDOW_WEIGHTS = [0, 1, 12, 120, 1200, 100000];

function inBounds(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

function patternScore(board, index, color) {
  const row = Math.floor(index / BOARD_SIZE);
  const col = index % BOARD_SIZE;
  let total = 0;
  for (const dir of DIRECTIONS) {
    for (let start = -4; start <= 0; start++) {
      let own = 0;
      let blocked = false;
      for (let k = 0; k < 5; k++) {
        const r = row + dir[0] * (start + k);
        const c = col + dir[1] * (start + k);
        if (!inBounds(r, c)) { blocked = true; break; }
        const value = board[r * BOARD_SIZE + c];
        if (value === 0) continue;
        if (value !== color) { blocked = true; break; }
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
  const seen = new Set();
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
    const center = (7 - Math.abs(row - 7)) + (7 - Math.abs(col - 7));
    const value = attack + defense * defensiveWeight + center * 2 + Math.random() * 3;
    scored.push({ cell: cell, value: value, attack: attack, defense: defense });
  }
  scored.sort(function (a, b) { return b.value - a.value; });
  return scored;
}

export class GomokuAI {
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
      const scored = scoreCandidates(board, aiColor, humanColor, cells, 0.55);
      const pool = scored.slice(0, Math.min(6, scored.length));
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
}

export default GomokuAI;
