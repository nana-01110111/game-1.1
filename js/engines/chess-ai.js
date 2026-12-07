import { Chess, colorOf, opposite } from './chess.js';

const MATE = 1000000;
const PIECE_VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

const PST = {
  p: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0
  ],
  n: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50
  ],
  b: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20
  ],
  r: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0
  ],
  q: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20
  ],
  k: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20
  ]
};

function mirror(index) {
  return (7 - Math.floor(index / 8)) * 8 + (index % 8);
}

export function evaluateChess(game) {
  let score = 0;
  let whiteBishops = 0;
  let blackBishops = 0;
  for (let i = 0; i < 64; i++) {
    const piece = game.board[i];
    if (!piece) continue;
    const kind = piece.toLowerCase();
    const value = PIECE_VALUE[kind] || 0;
    if (kind === 'b') {
      if (piece === 'B') whiteBishops += 1;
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
  if (move.captured) value += 1000 + (PIECE_VALUE[move.captured.toLowerCase()] || 0) - (PIECE_VALUE[move.piece.toLowerCase()] || 0) / 10;
  if (move.promotion) value += 800 + (PIECE_VALUE[move.promotion] || 0);
  if (move.flag === 'castle') value += 60;
  return value;
}

function orderMoves(moves) {
  return moves.slice().sort(function (a, b) { return moveOrderValue(b) - moveOrderValue(a); });
}

function evaluateForTurn(game) {
  const score = evaluateChess(game);
  return game.turn === 'w' ? score : -score;
}

function quiesce(game, alpha, beta, ctx, ply, depth) {
  const stand = evaluateForTurn(game);
  if (depth >= 3) return stand;
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  const moves = orderMoves(game.allMoves(game.turn).filter(function (m) { return m.captured || m.promotion; }));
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

export class ChessAI {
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
        scored.push({ move: move, score: score });
      }
      scored.sort(function (a, b) { return b.score - a.score; });
      const pickPool = scored.slice(0, Math.min(4, scored.length));
      return pickPool[Math.floor(Math.random() * pickPool.length)].move;
    }

    const maxDepth = this.level === 2 ? 2 : 3;
    const deadline = Date.now() + (this.level === 2 ? 450 : 1300);
    const ctx = { nodes: 0, deadline: deadline, stop: false };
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
        scores.push({ move: move, score: score });
        if (score > alpha) {
          alpha = score;
          localBest = move;
        }
      }
      if (ctx.stop) break;
      if (localBest) {
        best = localBest;
        scores.sort(function (a, b) { return b.score - a.score; });
        orderedRoot = scores.map(function (item) { return item.move; });
      }
      if (alpha > MATE - 1000) break;
    }
    return best;
  }
}

export default ChessAI;
