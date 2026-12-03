var $z1Pusher = require("Pusher");
cc.Class({
  extends: cc.Component,
  gridList: null,
  physicsManager: null,
  generateInterval: null,
  properties: {
    gridPrefab: cc.Prefab,
    bulletPrefab: cc.Prefab,
    bulletY: 1600,
    bulletMinX: 300,
    bulletMaxX: 620,
    timeInterval: 0,
    generateCountOnce: 3,
    pusher: {
      default: null,
      type: $z1Pusher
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
    this.needGenerateBulledCount = 0;
    this.generateInterval = 0;
    GlobalEvent.on("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.on("ON_BATTLE_RESUME", this.onBattleResume, this);
  },
  init(t, e, i) {
    this.initGrid(t, e);
    this.needGenerateBulledCount = i;
    this.pusher.init();
  },
  update(t) {
    if (this.needGenerateBulledCount > 0 && (this.generateInterval -= t, this.generateInterval <= 0)) {
      this.generateInterval += this.timeInterval;
      for (var e = 0; e < this.generateCountOnce; e++) {
        if (this.needGenerateBulledCount > 0) {
          var i = cc.instantiate(this.bulletPrefab);
          i.parent = this.node;
          i.y = this.bulletY;
          i.x = Utils.random(this.bulletMinX, this.bulletMaxX);
          this.needGenerateBulledCount--;
          if (this.needGenerateBulledCount <= 0) {
            break;
          }
        }
      }
    }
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