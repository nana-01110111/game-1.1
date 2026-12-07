const MATE = 1000000;
const VALUE = { k: 6000, r: 900, c: 450, n: 400, b: 200, a: 200, p: 100 };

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

    if (kind === 'p') {
      const advance = red ? 6 - row : row - 3;
      value += Math.max(0, advance) * 8;
      const crossed = red ? row <= 4 : row >= 5;
      if (crossed) value += 25;
      if (col >= 3 && col <= 5) value += 8;
    } else if (kind === 'n' || kind === 'c') {
      const center = 4 - Math.abs(col - 4);
      value += center * 5;
    } else if (kind === 'r') {
      value += (red ? 9 - row : row) * 2;
    }

    if (red) score += value;
    else score -= value;
  }
  return score;
}

function evaluateForTurn(game) {
  const score = evaluateXiangqi(game);
  return game.turn === 'r' ? score : -score;
}

function orderValue(move) {
  let value = 0;
  if (move.captured) value += 1000 + (VALUE[move.captured.toLowerCase()] || 0);
  return value;
}

function orderMoves(moves) {
  return moves.slice().sort(function (a, b) { return orderValue(b) - orderValue(a); });
}

function quiesce(game, alpha, beta, ctx, depth) {
  const stand = evaluateForTurn(game);
  if (depth >= 2) return stand;
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  const moves = orderMoves(game.allMoves(game.turn).filter(function (m) { return m.captured; }));
  for (const move of moves) {
    game.apply(move);
    const score = -quiesce(game, -beta, -alpha, ctx, depth + 1);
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
  if ((ctx.nodes & 511) === 0 && Date.now() > ctx.deadline) {
    ctx.stop = true;
    return 0;
  }
  const moves = game.allMoves(game.turn);
  if (!moves.length) return -MATE + ply;
  if (depth <= 0) return quiesce(game, alpha, beta, ctx, 0);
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

export class XiangqiAI {
  constructor(level) {
    this.level = Math.max(1, Math.min(3, Number(level) || 2));
  }

  chooseMove(game) {
    const rootMoves = orderMoves(game.allMoves(game.turn));
    if (!rootMoves.length) return null;
    if (rootMoves.length === 1) return rootMoves[0];

    if (this.level === 1) {
      const scored = [];
      for (const move of rootMoves.slice(0, 18)) {
        game.apply(move);
        const score = -evaluateForTurn(game) + (Math.random() * 80 - 40);
        game.undo();
        scored.push({ move: move, score: score });
      }
      scored.sort(function (a, b) { return b.score - a.score; });
      const pool = scored.slice(0, Math.min(3, scored.length));
      return pool[Math.floor(Math.random() * pool.length)].move;
    }

    const maxDepth = this.level === 2 ? 2 : 3;
    const deadline = Date.now() + (this.level === 2 ? 450 : 1200);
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

export default XiangqiAI;
