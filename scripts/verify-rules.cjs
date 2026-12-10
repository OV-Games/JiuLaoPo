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
function loadLevels() {
  const ts = require(process.env.TYPESCRIPT_PATH ||
    path.join(process.env.APPDATA, 'npm/node_modules/typescript'));
  const { outputText } = ts.transpileModule(fs.readFileSync('assets/scripts/LevelConfig.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports });
  return exports;
}
function loadAdService() {
  const ts = require(process.env.TYPESCRIPT_PATH ||
    path.join(process.env.APPDATA, 'npm/node_modules/typescript'));
  const { outputText } = ts.transpileModule(fs.readFileSync('assets/scripts/AdService.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports });
  return exports;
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

  const { LEVELS, boardLayout } = loadLevels();
  assert.deepEqual(normalized(LEVELS.at(-1)),
    { name: LEVELS.at(-1).name, rows: 11, columns: 10, colors: 3, timeLimit: 60, total: 200, goal: 160, reward: 50 },
    'final level keeps the original 2.4 tuning');
  const rect = { x: 56, y: 256, width: 640, height: 704 };
  let previousCells = 0;
  let previousCellSize = Infinity;
  let previousRatio = 0;
  LEVELS.forEach((level, index) => {
    const cells = level.rows * level.columns;
    assert(cells > previousCells, 'level ' + index + ' board grows');
    previousCells = cells;
    const { cellSize } = boardLayout(level, rect);
    assert(cellSize < previousCellSize, 'level ' + index + ' cells shrink');
    assert(cellSize >= 48, 'level ' + index + ' cells stay tappable');
    previousCellSize = cellSize;
    const ratio = level.goal / level.total;
    assert(ratio > previousRatio && level.goal < level.total, 'level ' + index + ' goal ratio rises');
    previousRatio = ratio;
    assert(level.colors === 2 || level.colors === 3, 'level ' + index + ' colour count');
    for (let seed = 0; seed < 50; seed++) {
      const board = new RescueBoard(level.rows, level.columns, rng(seed + index * 1000), level.colors);
      assert.equal(board.cells.length, level.rows, 'level ' + index + ' rows');
      assert(board.cells.every(row => row.length === level.columns), 'level ' + index + ' columns');
      const distinct = new Set(board.cells.flat().filter(Boolean));
      assert(distinct.size <= level.colors, 'level ' + index + ' distinct colours');
      assert([...distinct].every(value => [1, 2, 4].includes(value)), 'level ' + index + ' screw values');
      assert(neighbors(board.cells).some(move => apply(board.cells, move)),
        'level ' + index + ' seed ' + seed + ' has a valid move');
      if (index < LEVELS.length - 1) {
        // Fill-generated levels: every cell coloured, no opening triple, and
        // the stone entry at the top-right can be cleared on move one.
        // The final level keeps the original generator (rare empty cells).
        assert(board.cells.flat().every(value => value), 'level ' + index + ' has no empty cell');
        const entryClear = neighbors(board.cells).some(move => {
          const next = apply(board.cells, move);
          if (!next) return false;
          return [level.columns - 2, level.columns - 1].some(col =>
            board.cells[level.rows - 1][col] && next[level.rows - 1][col] === 0);
        });
        assert(entryClear, 'level ' + index + ' seed ' + seed + ' entry cell clearable');
        assert(board.plantedSolutionExists(level.columns - 3),
          'level ' + index + ' seed ' + seed + ' has a clearable entry shaft');
        for (let row = 0; row < level.rows; row++) {
          for (let col = 0; col < level.columns; col++) {
            const value = board.cells[row][col];
            if (!value) continue;
            assert(!(col + 2 < level.columns && value === board.cells[row][col + 1]
              && value === board.cells[row][col + 2]), 'level ' + index + ' no opening triple');
            assert(!(row + 2 < level.rows && value === board.cells[row + 1][col]
              && value === board.cells[row + 2][col]), 'level ' + index + ' no opening triple');
          }
        }
      }
    }
    console.log('level ' + (index + 1) + ' ' + level.name + ': ' + level.rows + 'x' + level.columns
      + ', ' + level.colors + ' colours, cell ' + cellSize.toFixed(1) + 'px, goal '
      + level.goal + '/' + level.total + ' in ' + level.timeLimit + 's');
  });
  console.log('All ' + LEVELS.length + ' levels ramp monotonically and generate playable boards.');

  const { MockRewardedAd } = loadAdService();
  const ad = new MockRewardedAd('revive', 3);
  assert.equal(ad.tick(1), false, 'reward not ready mid-video');
  assert.equal(ad.claim(), false, 'no reward before full watch');
  assert.equal(ad.closeEarly(), false, 'early close grants nothing');
  assert.equal(ad.tick(2), true, 'ready after full watch');
  assert.equal(ad.claim(), true, 'reward granted after full watch');
  const hintAd = new MockRewardedAd('hint', 3);
  hintAd.tick(1);
  assert.equal(hintAd.claim(), false, 'hint ad also requires full watch');
  console.log('Mock rewarded ad requires a full watch before granting rewards.');

  const hintBoard = new RescueBoard(6, 5, rng(3), 2);
  const hint = hintBoard.hintMove();
  assert(hint, 'generated board offers a hint move');
  assert(hintBoard.hasMoves(), 'board reports moves available');
  assert(hintBoard.exchange(hint).length >= 3, 'hint move actually clears');
  const dead = new RescueBoard(6, 5, rng(3), 2);
  for (const row of dead.cells) row.fill(0);
  assert.equal(dead.hintMove(), null, 'cleared board has no hint');
  assert.equal(dead.hasMoves(), false, 'cleared board reports no moves');
  console.log('Hint move clears on a generated board; empty board reports no moves.');
}
module.exports = { normalized, apply, neighbors, loadBoard, loadLevels, loadAdService, rng };
