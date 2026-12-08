const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

const source = file => execFileSync('git', ['show', 'v2.4-original:' + file]);
const original = file => JSON.parse(source(file));
const read = file => JSON.parse(fs.readFileSync(file));
const stage = original('assets/MScene/stone.fire');
const scene = read('assets/scenes/JiuLaoPo.scene');
const component = scene.find(item => item.boardLayer && item.playerSpeed);
const data = original('assets/mainScene/prefabs/StagePanel.prefab');
const title = data.find(item => item._string === '救老婆');
const button = data[data[title.node.__id__]._parent.__id__];
const entry = button._components.map(ref => data[ref.__id__]).find(item => item.stageType);
assert.equal(button._name, 'BtnStone');
assert.equal(entry.stageType, 'stone');
assert.equal(entry.stageIndex, 0);

const grid = stage.find(item => item.gridSize);
const rules = stage.find(item => item.passStoneCount);
const spawner = stage.find(item => item.stonePrefabs);
const pusher = stage[spawner.pusher.__id__];
const player = stage[spawner.player.__id__];
assert.deepEqual(
  [component.rowCount,component.colCount,component.gridSize,component.gridX,component.gridY],
  [grid.rowCount,grid.colCount,grid.gridSize,grid.startX,grid.startY],
);
assert.deepEqual([component.total,component.goal,component.timeLimit],
  [rules.stoneCount,rules.passStoneCount,rules.timeLimit]);
assert.deepEqual([component.spawnY,component.spawnMinX,component.spawnMaxX],
  [spawner.stoneY,spawner.stoneMinX,spawner.stoneMaxX]);
assert.deepEqual([component.pusherStart,component.pusherEnd,component.pusherSpeed],
  [pusher.startX,pusher.maxX,pusher.speed]);
assert.deepEqual([component.playerStart,component.playerEnd,component.playerSpeed],
  [player.startX,player.minX,player.speed]);
assert.equal(component.reward, 50);

const comparable = (value, keys) => keys.map(key => value[key]);
function colliderEqual(before, after, keys) {
  for (const [key, fallback] of [['_density',1],['_friction',0],['_restitution',0]]) {
    assert.equal(after[key], before[key] ?? fallback);
  }
  for (const key of keys) assert.deepEqual(after[key], before[key]);
}
const previous = stage.filter(item => item.__type__ === 'cc.PhysicsBoxCollider');
const current = scene.filter(item => item.__type__ === 'cc.BoxCollider2D');
assert.equal(previous.length, current.length);
for (let index=0;index<previous.length;index++) {
  const before = previous[index], after = current[index];
  colliderEqual(before, after, ['_offset','_size']);
  const from = stage[before.node.__id__]._trs.array;
  const to = scene[after.node.__id__];
  assert.deepEqual(comparable(to._lpos,['x','y','z']), from.slice(0,3));
  assert.deepEqual(comparable(to._lscale,['x','y','z']), from.slice(7));
}
const match = 'assets/subBattle/match3/';
const oldGrid = original(match + 'PhysicsGrid.prefab').find(item => item.__type__ === 'cc.PhysicsBoxCollider');
const newGrid = read('assets/prefabs/Support.prefab').find(item => item.__type__ === 'cc.BoxCollider2D');
colliderEqual(oldGrid, newGrid, ['_size']);
for (const [index, name] of ['Stone','Stone2','Stone3'].entries()) {
  const before = original(match + name + '.prefab');
  const after = read('assets/prefabs/Rock' + (index + 1) + '.prefab');
  const oldShape = before.find(item => item.__type__ === 'cc.PhysicsCircleCollider');
  const newShape = after.find(item => item.__type__ === 'cc.CircleCollider2D');
  colliderEqual(oldShape, newShape, ['_offset','_radius']);
  const oldBody = before.find(item => item.__type__ === 'cc.RigidBody');
  const newBody = after.find(item => item.__type__ === 'cc.RigidBody2D');
  assert.deepEqual(comparable(newBody,['_type','_gravityScale','_allowSleep']),
    comparable(oldBody,['_type','_gravityScale','_allowSleep']));
  assert.deepEqual(comparable(after[1]._lscale,['x','y','z']), before[1]._trs.array.slice(7));
  assert.equal(component.bottomY, before.find(item => 'minY' in item).minY);
}
const spine = 'assets/_res/subBattle/Skeleton/match3/hero_2';
for (const ext of ['json','atlas']) {
  const content = fs.readFileSync('assets/spine/player/hero_2.' + ext, 'utf8');
  assert.equal(content.replace(/\r\n/g, '\n'), source(spine + '.' + ext).toString('utf8').replace(/\r\n/g, '\n'));
}
assert.deepEqual(fs.readFileSync('assets/spine/player/hero_2.png'), source(spine + '.png'));
const character = scene[scene[component.character.__id__].node.__id__];
assert.equal(character._lscale.x, stage[39]._trs.array[7] * original(spine+'.json.meta').scale);
assert.equal(character._lscale.y, stage[39]._trs.array[8] * original(spine+'.json.meta').scale);

console.log('Entry, 11×10 board, objective, spawn settings, walls, stone prefabs and Spine match the 2.4 baseline.');
