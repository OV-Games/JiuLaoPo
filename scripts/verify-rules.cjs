const assert = require('node:assert/strict');
const cp = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const original = name => cp.execFileSync('git', ['show', 'v2.4-original:' + name], { encoding: 'utf8' });
function rng(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function loadBoard() {
  const ts = require(process.env.TYPESCRIPT_PATH ||
    path.join(process.env.APPDATA, 'npm/node_modules/typescript'));
  const { outputText } = ts.transpileModule(fs.readFileSync('assets/scripts/RescueBoard.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports });
  return exports.RescueBoard;
}
function loadLegacy(random) {
  const window = {};
  let manager;
  const ctx = {
    cc: { Component: {}, log() {}, Class(definition) { manager = definition; } },
    window, get GRID_TYPE() { return window.GRID_TYPE; },
    Utils: { random: (min, max) => Math.floor(random() * (max - min + 1) + min) },
  };
  vm.runInNewContext(original('assets/subBattle/_script/Match3Mgr.js'), ctx);
  return manager;
}
const normalized = value => JSON.parse(JSON.stringify(value));
const cells = (board, row, col) => board[row]?.[col] ?? 0;
function apply(board, move) {
  const result = board.map(row => row.slice());
  const [r,c,s,t] = move;
  const first = cells(board,r,c), second = cells(board,s,t);
  if (!first || !second || first === second) return null;
  result[r][c] = second;
  result[s][t] = first;
  let removed = 0;
  for (const [row,col] of [[s,t],[r,c]]) {
    const color = result[row][col];
    const matched = [];
    for (const [dr,dc] of [[0,1],[1,0]]) {
      const line = [];
      for (const sign of [-1,1]) {
        for (let distance = 1; distance <= 2; distance++) {
          const x=row+dr*distance*sign, y=col+dc*distance*sign;
          if (color !== cells(result,x,y)) break;
          line.push([x,y]);
        }
      }
      if (line.length >= 2) matched.push(...line);
    }
    if (matched.length) {
      matched.push([row,col]);
      removed += matched.length;
      for (const [x,y] of matched) result[x][y] = 0;
    }
  }
  return removed ? result : null;
}
function neighbors(board) {
  const moves = [];
  for (let row=0; row<board.length; row++) {
    for (let col=0; col<board[row].length; col++) {
      for (const [dr,dc] of [[1,0],[0,1]]) {
        const r=row+dr, c=col+dc;
        if (!cells(board,r,c)) continue;
        moves.push([row,col,r,c], [r,c,row,col]);
      }
    }
  }
  return moves;
}
if (require.main === module) {
  const RescueBoard = loadBoard();
  for (let seed=0;seed<100;seed++) {
    const board = new RescueBoard(11,10,rng(seed));
    const expected = loadLegacy(rng(seed)).initMatrixPerfect(11,10,3)
      .map(row => row.map(value => [2,1,4][value]));
    assert.deepEqual(normalized(board.cells), normalized(expected), '2.4 starting board, seed ' + seed);
    for (const move of neighbors(expected)) {
      const [r,c,s,t] = move;
      const copy = new RescueBoard(11,10,rng(seed));
      const cleared = copy.exchange({from:{row:r,col:c},to:{row:s,col:t}});
      const next = apply(expected, move);
      assert.deepEqual(normalized(copy.cells), normalized(next ?? expected), 'exchange ' + seed + ' ' + move);
      assert.equal(cleared.length, next?.flat().filter(value => value === 0).length ?? 0);
    }
  }
  console.log('100 seeded 2.4 opening boards and all neighboring exchanges match.');
}
module.exports = { normalized, apply, neighbors, loadBoard, rng };
