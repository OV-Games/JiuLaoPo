var $z1Pusher = require("Pusher");
var $z1StonePlayer = require("StonePlayer");
cc.Class({
  extends: cc.Component,
  gridList: null,
  physicsManager: null,
  properties: {
    gridPrefab: cc.Prefab,
    stonePrefabs: [cc.Prefab],
    stoneY: 1600,
    stoneMinX: 50,
    stoneMaxX: 460,
    pusher: {
      default: null,
      type: $z1Pusher
    },
    player: {
      default: null,
      type: $z1StonePlayer
    }
  },
  onLoad() {
    window.PhysicsMgr = this;
    this.gridList = [];
    this.physicsManager = cc.director.getPhysicsManager();
    this.physicsManager.enabled = true;
    this.physicsManager.enabledAccumulator = true;
    this.physicsManager.FIXED_TIME_STEP = .1;
    this.physicsManager.VELOCITY_ITERATIONS = 5;
    this.physicsManager.POSITION_ITERATIONS = 5;
    this.needStoneCount = 0;
    GlobalEvent.on("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.on("ON_BATTLE_RESUME", this.onBattleResume, this);
  },
  init(t, e, i) {
    this.initGrid(t, e);
    this.needStoneCount = i;
    this.pusher.init();
    this.player.init();
  },
  initGrid(t, e) {
    for (var i = 0; i < t; i++) {
      this.gridList[i] = this.gridList[i] || [];
      for (var n = 0; n < e; n++) {
        if (!this.gridList[i][n]) {
          var o = cc.instantiate(this.gridPrefab);
          o.parent = this.node;
          o.setPosition(Match3Mgr.getGridPosition(i, n));
          this.gridList[i][n] = o;
        }
      }
    }
  },
  update() {
    if (this.needStoneCount > 0) {
      for (var t = 0; t < this.stonePrefabs.length; t++) {
        if (this.needStoneCount > 0) {
          var e = cc.instantiate(this.stonePrefabs[t]);
          e.parent = this.node;
          e.y = this.stoneY;
          e.x = Utils.random(this.stoneMinX, this.stoneMaxX);
          this.needStoneCount--;
          if (this.needStoneCount <= 0) {
            break;
          }
        }
      }
    }
  },
  removeGrid(t, e) {
    if (this.gridList[t][e]) {
      this.gridList[t][e].destroy();
      this.gridList[t][e] = null;
    }
  },
  onBattlePause() {
    this.physicsManager.enabled = false;
  },
  onBattleResume() {
    this.physicsManager.enabled = true;
  },
  clear() {
    for (var t = 0; t < this.gridList.length; t++) {
      var e = this.gridList[t];
      for (var i = 0; i < e.length; i++) {
        var n = e[i];
        n && n.destroy();
      }
    }
    this.gridList = [];
  },
  onDestroy() {
    this.physicsManager.enabled = false;
    GlobalEvent.off("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.off("ON_BATTLE_RESUME", this.onBattleResume, this);
    window.PhysicsMgr = null;
  }
});