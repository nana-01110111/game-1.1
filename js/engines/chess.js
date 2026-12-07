const FILES = 'abcdefgh';
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const KNIGHT_OFFSETS = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const KING_OFFSETS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export function colorOf(piece) {
  return piece === piece.toUpperCase() ? 'w' : 'b';
}

export function opposite(color) {
  return color === 'w' ? 'b' : 'w';
}

export function algToIndex(square) {
  if (typeof square !== 'string' || square.length < 2) return -1;
  const file = FILES.indexOf(square[0]);
  const rank = 8 - Number(square[1]);
  if (file < 0 || !Number.isInteger(rank) || rank < 0 || rank > 7) return -1;
  return rank * 8 + file;
}

export function indexToAlg(index) {
  return FILES[index % 8] + String(8 - Math.floor(index / 8));
}

function inBoard(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function pieceValue(piece) {
  if (!piece) return 0;
  const values = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  return values[piece.toLowerCase()] || 0;
}

export class Chess {
  constructor(fen) {
    this.load(fen || START_FEN);
  }

  load(fen) {
    const parts = String(fen).trim().split(/\s+/);
    const placement = parts[0] || START_FEN.split(' ')[0];
    this.board = new Array(64).fill('');
    let row = 0;
    let col = 0;
    for (const ch of placement) {
      if (ch === '/') {
        row += 1;
        col = 0;
      } else if (ch >= '1' && ch <= '8') {
        col += Number(ch);
      } else {
        if (row < 8 && col < 8) this.board[row * 8 + col] = ch;
        col += 1;
      }
    }
    this.turn = parts[1] === 'b' ? 'b' : 'w';
    const rights = parts[2] && parts[2] !== '-' ? parts[2] : '';
    this.castling = {
      K: rights.indexOf('K') >= 0,
      Q: rights.indexOf('Q') >= 0,
      k: rights.indexOf('k') >= 0,
      q: rights.indexOf('q') >= 0
    };
    this.ep = parts[3] && parts[3] !== '-' ? algToIndex(parts[3]) : -1;
    this.halfmove = Number(parts[4]) || 0;
    this.fullmove = Number(parts[5]) || 1;
    this.history = [];
    this.moveLog = [];
    this.lastMove = null;
    return this;
  }

  clone() {
    const copy = Object.create(Chess.prototype);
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
    const target = color === 'w' ? 'K' : 'k';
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

    const pawn = byColor === 'w' ? 'P' : 'p';
    const pawnRow = byColor === 'w' ? row + 1 : row - 1;
    if (inBoard(pawnRow, col - 1) && this.board[pawnRow * 8 + col - 1] === pawn) return true;
    if (inBoard(pawnRow, col + 1) && this.board[pawnRow * 8 + col + 1] === pawn) return true;

    const knight = byColor === 'w' ? 'N' : 'n';
    for (const off of KNIGHT_OFFSETS) {
      if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 8 + col + off[1]] === knight) return true;
    }

    const king = byColor === 'w' ? 'K' : 'k';
    for (const off of KING_OFFSETS) {
      if (inBoard(row + off[0], col + off[1]) && this.board[(row + off[0]) * 8 + col + off[1]] === king) return true;
    }

    for (const dir of ROOK_DIRS) {
      let r = row + dir[0];
      let c = col + dir[1];
      while (inBoard(r, c)) {
        const p = this.board[r * 8 + c];
        if (p) {
          if (colorOf(p) === byColor && (p === 'R' || p === 'Q' || p === 'r' || p === 'q')) return true;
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
          if (colorOf(p) === byColor && (p === 'B' || p === 'Q' || p === 'b' || p === 'q')) return true;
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
      const move = { from: index, to: to, piece: piece, captured: target || '', promotion: '', flag: '' };
      if (extra) {
        for (const key of Object.keys(extra)) move[key] = extra[key];
      }
      moves.push(move);
    };

    const kind = piece.toLowerCase();

    if (kind === 'p') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      const promoRow = color === 'w' ? 0 : 7;
      const addPawn = (to, captured, flag) => {
        if (row + dir === promoRow) {
          for (const promo of ['q', 'r', 'b', 'n']) {
            moves.push({ from: index, to: to, piece: piece, captured: captured || '', promotion: promo, flag: flag || '' });
          }
        } else {
          moves.push({ from: index, to: to, piece: piece, captured: captured || '', promotion: '', flag: flag || '' });
        }
      };
      const oneRow = row + dir;
      if (inBoard(oneRow, col) && !this.board[oneRow * 8 + col]) {
        addPawn(oneRow * 8 + col, '');
        if (row === startRow) {
          const twoRow = row + dir * 2;
          if (!this.board[twoRow * 8 + col]) addPawn(twoRow * 8 + col, '');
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
          const capturedIndex = this.ep + (color === 'w' ? 8 : -8);
          addPawn(this.ep, this.board[capturedIndex] || '', 'ep');
        }
      }
      return moves;
    }

    if (kind === 'n') {
      for (const off of KNIGHT_OFFSETS) {
        const r = row + off[0];
        const c = col + off[1];
        if (inBoard(r, c)) push(r * 8 + c);
      }
      return moves;
    }

    if (kind === 'b' || kind === 'r' || kind === 'q') {
      const dirs = kind === 'b' ? BISHOP_DIRS : kind === 'r' ? ROOK_DIRS : BISHOP_DIRS.concat(ROOK_DIRS);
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

    if (kind === 'k') {
      for (const off of KING_OFFSETS) {
        const r = row + off[0];
        const c = col + off[1];
        if (inBoard(r, c)) push(r * 8 + c);
      }
      if (color === 'w' && index === 60) {
        if (this.castling.K && this.board[63] === 'R' && !this.board[61] && !this.board[62] &&
          !this.isAttacked(60, 'b') && !this.isAttacked(61, 'b') && !this.isAttacked(62, 'b')) {
          moves.push({ from: 60, to: 62, piece: 'K', captured: '', promotion: '', flag: 'castle', castle: 'K', rookFrom: 63, rookTo: 61 });
        }
        if (this.castling.Q && this.board[56] === 'R' && !this.board[59] && !this.board[58] && !this.board[57] &&
          !this.isAttacked(60, 'b') && !this.isAttacked(59, 'b') && !this.isAttacked(58, 'b')) {
          moves.push({ from: 60, to: 58, piece: 'K', captured: '', promotion: '', flag: 'castle', castle: 'Q', rookFrom: 56, rookTo: 59 });
        }
      }
      if (color === 'b' && index === 4) {
        if (this.castling.k && this.board[7] === 'r' && !this.board[5] && !this.board[6] &&
          !this.isAttacked(4, 'w') && !this.isAttacked(5, 'w') && !this.isAttacked(6, 'w')) {
          moves.push({ from: 4, to: 6, piece: 'k', captured: '', promotion: '', flag: 'castle', castle: 'K', rookFrom: 7, rookTo: 5 });
        }
        if (this.castling.q && this.board[0] === 'r' && !this.board[3] && !this.board[2] && !this.board[1] &&
          !this.isAttacked(4, 'w') && !this.isAttacked(3, 'w') && !this.isAttacked(2, 'w')) {
          moves.push({ from: 4, to: 2, piece: 'k', captured: '', promotion: '', flag: 'castle', castle: 'Q', rookFrom: 0, rookTo: 3 });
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
    if (!move || move.from === undefined) return;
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

    this.board[move.from] = '';
    if (move.flag === 'ep') {
      const capturedIndex = move.to + (color === 'w' ? 8 : -8);
      this.board[capturedIndex] = '';
    }
    if (move.promotion) {
      this.board[move.to] = color === 'w' ? move.promotion.toUpperCase() : move.promotion.toLowerCase();
    } else {
      this.board[move.to] = piece;
    }

    if (move.flag === 'castle') {
      const rook = this.board[move.rookFrom];
      this.board[move.rookFrom] = '';
      this.board[move.rookTo] = rook;
    }

    if (piece === 'K') {
      this.castling.K = false;
      this.castling.Q = false;
    } else if (piece === 'k') {
      this.castling.k = false;
      this.castling.q = false;
    }
    if (move.from === 63 || move.to === 63) this.castling.K = false;
    if (move.from === 56 || move.to === 56) this.castling.Q = false;
    if (move.from === 7 || move.to === 7) this.castling.k = false;
    if (move.from === 0 || move.to === 0) this.castling.q = false;

    this.ep = -1;
    if (piece.toLowerCase() === 'p' && Math.abs(move.to - move.from) === 16) {
      this.ep = (move.from + move.to) / 2;
    }

    if (piece.toLowerCase() === 'p' || move.captured || move.flag === 'ep') {
      this.halfmove = 0;
    } else {
      this.halfmove += 1;
    }
    if (color === 'b') this.fullmove += 1;
    this.turn = opposite(color);
    this.lastMove = {
      from: move.from,
      to: move.to,
      piece: piece,
      captured: move.captured || '',
      promotion: move.promotion || '',
      castle: move.castle || '',
      flag: move.flag || ''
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
    const candidates = this.movesFrom(from).filter(function (m) { return m.to === to; });
    if (!candidates.length) return null;
    let chosen = null;
    if (promotion) {
      chosen = candidates.find(function (m) { return m.promotion === promotion; }) || null;
    }
    if (!chosen) chosen = candidates.find(function (m) { return !m.promotion; }) || null;
    if (!chosen) chosen = candidates.find(function (m) { return m.promotion === 'q'; }) || candidates[0];
    if (!chosen) return null;
    const san = this.san(chosen);
    this.apply(chosen);
    chosen.san = san;
    this.moveLog.push(san);
    return chosen;
  }

  san(move) {
    let text = '';
    if (move.flag === 'castle') {
      text = move.castle === 'K' ? 'O-O' : 'O-O-O';
    } else {
      const kind = move.piece.toUpperCase();
      const isCapture = Boolean(move.captured) || move.flag === 'ep';
      if (kind === 'P') {
        if (isCapture) text += FILES[move.from % 8] + 'x';
        text += indexToAlg(move.to);
        if (move.promotion) text += '=' + move.promotion.toUpperCase();
      } else {
        text += kind;
        const rivals = this.allMoves(colorOf(move.piece)).filter((m) => {
          return m.to === move.to && m.from !== move.from && m.piece === move.piece;
        });
        if (rivals.length) {
          const sameFile = rivals.some((m) => (m.from % 8) === (move.from % 8));
          const sameRank = rivals.some((m) => Math.floor(m.from / 8) === Math.floor(move.from / 8));
          if (!sameFile) text += FILES[move.from % 8];
          else if (!sameRank) text += String(8 - Math.floor(move.from / 8));
          else text += indexToAlg(move.from);
        }
        if (isCapture) text += 'x';
        text += indexToAlg(move.to);
      }
    }
    this.apply(move);
    const enemy = this.turn;
    if (this.inCheck(enemy)) {
      text += this.allMoves(enemy).length === 0 ? '#' : '+';
    }
    this.undo();
    return text;
  }

  insufficientMaterial() {
    const pieces = [];
    for (let i = 0; i < 64; i++) {
      const p = this.board[i];
      if (p && p.toLowerCase() !== 'k') pieces.push({ piece: p, light: ((Math.floor(i / 8) + (i % 8)) % 2) === 0 });
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0].piece.toLowerCase() === 'b' || pieces[0].piece.toLowerCase() === 'n')) return true;
    if (pieces.length === 2 && pieces.every((p) => p.piece.toLowerCase() === 'b') && pieces[0].light === pieces[1].light) return true;
    return false;
  }

  status() {
    const moves = this.allMoves(this.turn);
    const check = this.inCheck(this.turn);
    if (!moves.length) {
      if (check) return { over: true, winner: opposite(this.turn), reason: 'checkmate', check: true };
      return { over: true, winner: null, reason: 'stalemate', check: false };
    }
    if (this.halfmove >= 100) return { over: true, winner: null, reason: 'fifty', check: check };
    if (this.insufficientMaterial()) return { over: true, winner: null, reason: 'material', check: check };
    return { over: false, winner: null, reason: '', check: check };
  }

  fen() {
    let placement = '';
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
      if (row < 7) placement += '/';
    }
    let rights = '';
    if (this.castling.K) rights += 'K';
    if (this.castling.Q) rights += 'Q';
    if (this.castling.k) rights += 'k';
    if (this.castling.q) rights += 'q';
    return [
      placement,
      this.turn,
      rights || '-',
      this.ep >= 0 ? indexToAlg(this.ep) : '-',
      String(this.halfmove),
      String(this.fullmove)
    ].join(' ');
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
}

export default Chess;
