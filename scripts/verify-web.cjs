const { spawn } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { apply, neighbors, loadBoard, loadLevels, normalized, rng } = require('./verify-rules.cjs');

const root = path.resolve(process.argv[2] ?? 'build/web-mobile');
const mode = process.argv[3] ?? 'touch';
if (!['touch', 'desktop', 'original'].includes(mode)) throw new Error('Expected touch, desktop, or original mode.');
const artifacts = path.join(os.tmpdir(), 'jiulaopo-smoke');
fs.mkdirSync(artifacts, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'jiulaopo-chrome-'));
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json',
  '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.wasm': 'application/wasm'
};
const server = http.createServer((req, res) => {
  const relative = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, '.' + (relative === '/' ? '/index.html' : relative));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

async function run() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const chrome = spawn(process.env.CHROME_BIN ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless=new', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
  ], { stdio: 'ignore', windowsHide: true });
  const portFile = path.join(profile, 'DevToolsActivePort');
  let socket;
  try {
    for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await delay(100);
    assert(fs.existsSync(portFile), 'Chrome debugging port unavailable');
    const port = fs.readFileSync(portFile, 'utf8').split(/\r?\n/)[0];
    const [page] = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve);
      socket.addEventListener('error', reject);
    });
    let sequence = 0;
    const pending = new Map();
    const errors = new Set();
    socket.addEventListener('message', event => {
      const { id, result, error, method, params } = JSON.parse(event.data);
      if (id) {
        const { resolve, reject } = pending.get(id);
        pending.delete(id);
        if (error) reject(Error(error.message));
        else resolve(result);
      } else if (method === 'Runtime.exceptionThrown') {
        errors.add(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
      } else if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
        errors.add(params.args.map(arg => arg.value ?? arg.description).join(' '));
      }
    });
    const call = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++sequence;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const response = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (response.exceptionDetails) throw Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
      return response.result.value;
    };
    await call('Page.enable');
    await call('Runtime.enable');
    const portrait = mode !== 'desktop';
    await call('Emulation.setDeviceMetricsOverride', {
      width: portrait ? 390 : 1024, height: portrait ? 844 : 800, deviceScaleFactor: 1, mobile: portrait
    });
    if (portrait) await call('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });

    await call('Page.navigate', { url: 'http://127.0.0.1:' + server.address().port + '/' });

    const waitFor = async (read, condition, timeout = 22000) => {
      const deadline = Date.now() + timeout;
      while (Date.now() < deadline) {
        const result = await read();
        if (condition(result)) return result;
        await delay(100);
      }
      throw Error('Unexpected browser state ' + JSON.stringify(await read()) + ' ' + JSON.stringify([...errors]));
    };
    const snapshot = async name => {
      const { data } = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(artifacts, name + '.png'), Buffer.from(data, 'base64'));
    };
    const seed = Number(process.argv[4] ?? 24);
    const seedRandom = `(() => { let seed = ${seed} >>> 0;
      Math.random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
    })()`;
    const routes = {
      24: [[5,6,6,6],[2,6,2,7],[4,7,4,8],[7,6,7,7],[9,8,9,9],[5,8,5,9],[8,4,8,5],
        [6,2,6,3],[1,1,1,2],[1,3,1,4],[0,4,1,4],[2,4,3,4],[4,4,4,5],[7,5,7,6],
        [6,0,6,1],[7,1,8,1],[8,1,9,1]],
      1: [[5,8,5,9],[2,6,3,6],[0,5,1,5],[0,5,0,6],[6,6,6,7],[7,4,7,5],[9,8,9,9],
        [8,7,8,8],[8,5,9,5],[9,7,10,7],[4,6,5,6],[3,4,4,4],[9,2,10,2],[9,2,9,3],
        [6,2,7,2],[0,0,0,1],[2,0,3,0],[4,0,4,1],[1,2,2,2],[4,1,5,1],[4,2,4,3],[4,3,5,3]],
    };
    const seeded = () => normalized(new (loadBoard())(11, 10, rng(seed)).cells.map(row => row.join('')));
    let layout;
    async function gesture(source, destination) {
      layout ??= await evaluate("document.querySelector('canvas').getBoundingClientRect().toJSON()");
      const { left, top, width, height } = layout;
      const scale = Math.min(width / 720, height / 1550);
      const coords = ([x,y]) => ({
        x: left + (width - 720 * scale) / 2 + x * scale,
        y: top + (mode === 'original' ? height : (height + 1550 * scale) / 2) - y * scale,
      });
      const start = coords(source), end = destination && coords(destination);
      if (portrait) {
        await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...start,id:1}]});
        if (end) await call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...end,id:1}]});
        await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      } else {
        await call('Input.dispatchMouseEvent',{type:'mousePressed',...start,button:'left',buttons:1,clickCount:1});
        if (end) await call('Input.dispatchMouseEvent',{type:'mouseMoved',...end,button:'left',buttons:1});
        await call('Input.dispatchMouseEvent',{type:'mouseReleased',...(end ?? start),button:'left',clickCount:1});
      }
    }
    const position = (row,col) => [88+col*64,288+row*64];
    const drag = ([r,c,s,t]) => gesture(position(r,c),position(s,t));
    async function playRoute(state) {
      let expected = seeded().map(row=>[...row].map(Number));
      assert.deepEqual((await state()).grid, expected.map(row=>row.join('')));
      for (const move of routes[seed] ?? []) {
        if ((await state()).end) break;
        expected = apply(expected,move);
        assert(expected, 'invalid verification move ' + move);
        await drag(move);
        const actual = (await state()).grid;
        assert.deepEqual(actual, expected.map(row=>row.join('')), 'input failed ' + move);
      }
      await snapshot(mode + '-opened-shaft-' + seed);
      const settled = await waitFor(state, state=>state.end, 120000);
      console.log(mode + ' route settlement', settled);
      await delay(1500);
      await snapshot(mode + '-route-' + seed);
      assert(settled.dropped >= 160, 'normal-parameter route did not win');
      return settled;
    }
    if (mode === 'original') {
      await waitFor(() => evaluate('Boolean(window.AssetMgr?.isSubBattleReady?.())'), Boolean);
      await delay(3000);
      // Matches BtnStone → SubGamesBtn → START_BATTLE.
      await evaluate(`new Promise((resolve, reject) => {
        if (!cc.director.loadScene('stone', () => {
          ${seedRandom};
          GlobalEvent.emit('START_BATTLE', 'stone', 0);
          resolve(true);
        })) reject(Error('stone scene unavailable'));
      })`);
      const state = () => evaluate(`(() => {
        const pm = cc.director.getPhysicsManager();
        return {
          type: BattleMgr.stageType, stage: BattleMgr.stageIndex,
          end: BattleMgr.isOver(), remaining: BattleMgr.timeCountDown, dropped: BattleMgr.stoneDownCount,
          count: BattleMgr.stoneCount, goal: BattleMgr.passStoneCount, pending: PhysicsMgr.needStoneCount,
          grid: Match3Mgr.gridList.map(row => row.map(cell => cell.type).join('')),
          world: Match3Mgr.node.convertToWorldSpaceAR(cc.v2(0,0)),
          pusherX: PhysicsMgr.pusher.node.x, playerX: PhysicsMgr.player.node.x,
          step: cc.PhysicsManager.FIXED_TIME_STEP, velocity: cc.PhysicsManager.VELOCITY_ITERATIONS,
          position: cc.PhysicsManager.POSITION_ITERATIONS, gravityY: pm.gravity.y,
          reward: StageMgr.getSubBattleReward('stone'),
          canvas: document.querySelector('canvas').getBoundingClientRect().toJSON(),
          scales: [cc.view.getScaleX(), cc.view.getScaleY(), cc.view.getDevicePixelRatio()],
        };
      })()`);
      const opening = await waitFor(state, state => state.pending === 0);
      assert.equal(opening.type, 'stone');
      assert.equal(opening.stage, 0);
      assert.equal(opening.grid.length, 11);
      assert(opening.grid.every(row => /^[124]{10}$/.test(row)));
      assert.equal(opening.count, 200);
      assert.equal(opening.goal, 160);
      assert.deepEqual(opening.grid, seeded());
      console.log('Original opening', opening);
      await snapshot('original-opening');
      if (process.argv.includes('--win')) {
        await playRoute(state);
      } else if (process.argv.includes('--settle')) {
        const settled = await waitFor(state, state => state.end, 120000);
        assert.equal(settled.remaining, 0);
        console.log('Original settlement', settled);
        await delay(1000);
        await snapshot('original-settle');
      }
      const unexpected = [...errors].map(error => error.split('\n')[0]).filter(error=>!error.startsWith('教学ID:'));
      assert.deepEqual(unexpected, []);
    } else {
      const probe = "window.cc?.director?.getScene()?.getChildByPath('Canvas/JiuLaoPo')?.getComponent('JiuLaoPoGame')";
      await waitFor(() => evaluate('Boolean(' + probe + '?.music)'), Boolean);
      await evaluate('window.game = ' + probe + '; cc.debug.setDisplayStats(false)');
      // The seeded win route targets the final level's original 11x10 tuning.
      const lastLevel = loadLevels().LEVELS.length - 1;
      await evaluate(`game.levelIndex = ${lastLevel}; game.unlockedLevel = ${lastLevel};`);
      const state = (includeRocks = false) => evaluate('({' +
        'page:game.page, end:game.page==="won"||game.page==="lost", remaining:game.remaining, dropped:game.dropped,' +
        'spawned:game.spawned, grid:game.board?.cells.map(row=>row.join("")), music:game.music.state,' +
        'playerX:game.player.position.x, pusherX:game.pusher.position.x, physics:cc.director.getSystem("PHYSICS_2D").enable,' +
        'help:game.character.findAnimation("push")?.name, message:game.description.string,' +
        (includeRocks ? 'rocks:game.rockNodes.map(rock=>[rock.position.x,rock.position.y])' : '') +
        '})');
      assert.equal((await state()).page, 'menu');
      await snapshot(mode + '-menu');
      await evaluate(seedRandom);
      await gesture([360,724]);
      const opening = await waitFor(state, value => value.spawned === 200 && value.music === 1);
      assert.equal(opening.page, 'playing');
      assert.equal(opening.help, 'push');
      assert.deepEqual(opening.grid, seeded());
      await snapshot(mode + '-opening');
      const board = opening.grid.map(row=>[...row].map(Number));
      const invalid = neighbors(board).find(([r,c,s,t]) => board[r][c] !== board[s][t] && !apply(board,[r,c,s,t]));
      await drag(invalid);
      assert.deepEqual((await state()).grid, opening.grid);
      await gesture([63,1438]);
      const frozen = await waitFor(() => state(true), value => value.page === 'paused');
      assert.equal(frozen.physics, false);
      assert.equal(frozen.music, 2);
      await delay(500);
      assert.deepEqual(await state(true), frozen);
      await gesture([360,724]);
      await waitFor(state, value => value.page === 'playing' && value.remaining < frozen.remaining);
      if (process.argv.includes('--win')) {
        const result = await playRoute(state);
        assert.equal(result.page, 'won');
        assert(result.message.includes('50'));
      } else if (process.argv.includes('--settle')) {
        const result = await waitFor(state, value => value.page === 'lost', 120000);
        assert.equal(result.remaining, 0);
        assert.equal(result.dropped, 0);
        await snapshot(mode + '-timeout');
        console.log('Normal timeout', result);
      } else {
        const move = neighbors(board).find(move => apply(board,move));
        await drag(move);
        const expected = apply(board,move).map(row=>row.join(''));
        assert.deepEqual((await state()).grid, expected);
        await gesture([63,1438]);
        await waitFor(state, value => value.page === 'paused');
      }
      if (process.argv.includes('--win') || process.argv.includes('--settle')) {
        await gesture([360,724]);
        await waitFor(state, value => value.page === 'playing' && value.spawned === 200);
        await gesture([63,1438]);
        await waitFor(state, value => value.page === 'paused');
      }
      await gesture([360,643]);
      const menu = await waitFor(() => state(true), value => value.page === 'menu');
      assert.equal(menu.spawned, 0);
      assert.equal(menu.rocks.length, 0);
      assert.deepEqual([...errors], []);
      console.log(mode + ' interaction and restart/return passed');
    }

  } finally {
    socket?.close();
    chrome.kill();
    server.close();
    if (chrome.exitCode === null) await Promise.race([new Promise(resolve => chrome.once('exit', resolve)), delay(2000)]);
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
