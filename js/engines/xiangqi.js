const FILES = 'abcdefghi';
const RED_PALACE_ROWS = [7, 9];
const BLACK_PALACE_ROWS = [0, 2];

const PIECE_NAMES = {
  K: '帅', A: '仕', B: '相', N: '马', R: '车', C: '炮', P: '兵',
  k: '将', a: '士', b: '象', n: '馬', r: '車', c: '砲', p: '卒'
};

const INITIAL_ROWS = [
  'rnbakabnr',
  '.........',
  '.c.....c.',
  'p.p.p.p.p',
  '.........',
  '.........',
  'P.P.P.P.P',
  '.C.....C.',
  '.........',
  'RNBAKABNR'
];

export function xiangqiColor(piece) {
  return piece === piece.toUpperCase() ? 'r' : 'b';
}

export function oppositeColor(color) {
  return color === 'r' ? 'b' : 'r';
}

export function squareName(index) {
  const row = Math.floor(index / 9);
  const col = index % 9;
  return FILES[col] + String(10 - row);
}

function inBoard(row, col) {
  return row >= 0 && row < 10 && col >= 0 && col < 9;
}

function inPalace(color, row, col) {
  if (col < 3 || col > 5) return false;
  return color === 'r' ? row >= 7 && row <= 9 : row >= 0 && row <= 2;
}

export class Xiangqi {
  constructor() {
    this.reset();
  }

  reset() {
    this.board = new Array(90).fill('');
    for (let row = 0; row < 10; row++) {
      const line = INITIAL_ROWS[row];
      for (let col = 0; col < 9; col++) {
        const ch = line[col];
        this.board[row * 9 + col] = ch === '.' ? '' : ch;
      }
    }
    this.turn = 'r';
    this.history = [];
    this.moveLog = [];
    this.lastMove = null;
    this.halfmove = 0;
    return this;
  }

  clone() {
    const copy = Object.create(Xiangqi.prototype);
    copy.board = this.board.slice();
    copy.turn = this.turn;
    copy.history = [];
    copy.moveLog = [];
    copy.lastMove = this.lastMove;
    copy.halfmove = this.halfmove;
    return copy;
  }

  kingIndex(color) {
    const target = color === 'r' ? 'K' : 'k';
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
    const red = byColor === 'r';

    const pawn = red ? 'P' : 'p';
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

    const king = red ? 'K' : 'k';
    for (const off of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 9 + col + off[1]] === king) return true;
    }
    if (this.board[index] === (red ? 'k' : 'K')) {
      const enemyKing = this.kingIndex(red ? 'r' : 'b');
      if (enemyKing >= 0 && enemyKing % 9 === col) {
        const low = Math.min(Math.floor(enemyKing / 9), row) + 1;
        const high = Math.max(Math.floor(enemyKing / 9), row);
        let clear = true;
        for (let r = low; r < high; r++) if (this.board[r * 9 + col]) { clear = false; break; }
        if (clear) return true;
      }
    }

    const advisor = red ? 'A' : 'a';
    for (const off of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 9 + col + off[1]] === advisor) return true;
    }

    const elephant = red ? 'B' : 'b';
    for (const off of [[-2, -2], [-2, 2], [2, -2], [2, 2]]) {
      const r = row + off[0];
      const c = col + off[1];
      if (!inBoard(r, c)) continue;
      if (this.board[r * 9 + c] !== elephant) continue;
      if (this.board[(row + off[0] / 2) * 9 + col + off[1] / 2]) continue;
      if (red && r < 5) continue;
      if (!red && r > 4) continue;
      return true;
    }

    const horse = red ? 'N' : 'n';
    const horseOffsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const off of horseOffsets) {
      const r = row + off[0];
      const c = col + off[1];
      if (!inBoard(r, c) || this.board[r * 9 + c] !== horse) continue;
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
      while (inBoard(r, c)) {
        const piece = this.board[r * 9 + c];
        if (piece) { first = { piece: piece, row: r, col: c }; break; }
        r += dir[0];
        c += dir[1];
      }
      if (!first) continue;
      if (red && (first.piece === 'R' || (first.piece === 'K' && first.col === col))) return true;
      if (!red && (first.piece === 'r' || (first.piece === 'k' && first.col === col))) return true;
      if (red && first.piece === 'C') continue;
      if (!red && first.piece === 'c') continue;

      r = first.row + dir[0];
      c = first.col + dir[1];
      while (inBoard(r, c)) {
        const piece = this.board[r * 9 + c];
        if (piece) {
          if (red && piece === 'C') return true;
          if (!red && piece === 'c') return true;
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
      if (!inBoard(r, c)) return;
      const to = r * 9 + c;
      const target = this.board[to];
      if (target && xiangqiColor(target) === color) return;
      moves.push({ from: index, to: to, piece: piece, captured: target || '' });
    };

    if (kind === 'k') {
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
        for (let r = low; r < high; r++) if (this.board[r * 9 + col]) { clear = false; break; }
        if (clear) {
          moves.push({ from: index, to: enemyKing, piece: piece, captured: this.board[enemyKing] });
        }
      }
      return moves;
    }

    if (kind === 'a') {
      for (const off of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
        const r = row + off[0];
        const c = col + off[1];
        if (inPalace(color, r, c)) push(r, c);
      }
      return moves;
    }

    if (kind === 'b') {
      for (const off of [[-2, -2], [-2, 2], [2, -2], [2, 2]]) {
        const r = row + off[0];
        const c = col + off[1];
        if (!inBoard(r, c)) continue;
        if (color === 'r' && r < 5) continue;
        if (color === 'b' && r > 4) continue;
        if (this.board[(row + off[0] / 2) * 9 + col + off[1] / 2]) continue;
        push(r, c);
      }
      return moves;
    }

    if (kind === 'n') {
      const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (const off of offsets) {
        const r = row + off[0];
        const c = col + off[1];
        if (!inBoard(r, c)) continue;
        let legRow = row;
        let legCol = col;
        if (Math.abs(off[0]) === 2) legRow = row + Math.sign(off[0]);
        else legCol = col + Math.sign(off[1]);
        if (this.board[legRow * 9 + legCol]) continue;
        push(r, c);
      }
      return moves;
    }

    if (kind === 'r' || kind === 'c') {
      for (const dir of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        let r = row + dir[0];
        let c = col + dir[1];
        let screened = false;
        while (inBoard(r, c)) {
          const to = r * 9 + c;
          const target = this.board[to];
          if (kind === 'r') {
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

    if (kind === 'p') {
      const forward = color === 'r' ? -1 : 1;
      push(row + forward, col);
      const crossed = color === 'r' ? row <= 4 : row >= 5;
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
    this.board[move.from] = '';
    this.board[move.to] = piece;
    this.halfmove = move.captured ? 0 : this.halfmove + 1;
    this.turn = oppositeColor(color);
    this.lastMove = { from: move.from, to: move.to, piece: piece, captured: move.captured || '' };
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
    const candidates = this.movesFrom(from).filter(function (m) { return m.to === to; });
    if (!candidates.length) return null;
    const chosen = candidates[0];
    this.apply(chosen);
    chosen.notation = PIECE_NAMES[chosen.piece] + ' ' + squareName(from) + '-' + squareName(to);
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
      return { over: true, winner: oppositeColor(this.turn), reason: check ? 'checkmate' : 'stalemate', check: check };
    }
    if (this.halfmove >= 120) {
      return { over: true, winner: null, reason: 'fifty', check: check };
    }
    return { over: false, winner: null, reason: '', check: check };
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
    this.turn = state.turn || 'r';
    this.lastMove = state.lastMove || null;
    this.moveLog = Array.isArray(state.moveLog) ? state.moveLog.slice() : [];
    this.history = [];
    this.halfmove = 0;
    return this;
  }
}

export default Xiangqi;
