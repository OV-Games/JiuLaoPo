cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad() {
    window.PhysicsMgr = this;
    this.physicsManager = cc.director.getPhysicsManager();
    this.physicsManager.enabled = true;
    this.physicsManager.enabledAccumulator = true;
    this.physicsManager.FIXED_TIME_STEP = .1;
    this.physicsManager.VELOCITY_ITERATIONS = 2;
    this.physicsManager.POSITION_ITERATIONS = 2;
    this.physicsManager.gravity = cc.v2(0, 320);
    GlobalEvent.on("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.on("ON_BATTLE_RESUME", this.onBattleResume, this);
  },
  onBattlePause() {
    this.physicsManager.enabled = false;
  },
  onBattleResume() {
    this.physicsManager.enabled = true;
  },
  onDestroy() {
    this.physicsManager.gravity = cc.v2(0, -320);
    this.physicsManager.enabled = false;
    GlobalEvent.off("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.off("ON_BATTLE_RESUME", this.onBattleResume, this);
    window.PhysicsMgr = null;
  }
});