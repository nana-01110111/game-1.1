export const BOARD_SIZE = 15;
export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;

const DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1]];

export function cellName(index) {
  const row = Math.floor(index / BOARD_SIZE);
  const col = index % BOARD_SIZE;
  return String.fromCharCode(65 + col) + String(BOARD_SIZE - row);
}

export function winningLine(board, index, color) {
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
      line.sort(function (a, b) { return a - b; });
      return line;
    }
  }
  return null;
}

export class Gomoku {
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
    const copy = Object.create(Gomoku.prototype);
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
    this.moveLog.push((stone === BLACK ? '黑 ' : '白 ') + cellName(index));
    const line = winningLine(this.board, index, stone);
    if (line) {
      this.over = true;
      this.winner = stone;
      this.winLine = line;
      return true;
    }
    if (this.board.every(function (cell) { return cell !== EMPTY; })) {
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
      reason: this.over ? (this.winner ? 'five' : 'full') : '',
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
    this.lastMove = state.lastMove === undefined ? null : state.lastMove;
    this.moveLog = Array.isArray(state.moveLog) ? state.moveLog.slice() : [];
    const status = state.status || {};
    this.over = Boolean(status.over);
    this.winner = status.winner || 0;
    this.winLine = Array.isArray(status.winLine) ? status.winLine.slice() : null;
    return this;
  }
}

export default Gomoku;
