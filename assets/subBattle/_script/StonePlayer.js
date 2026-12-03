cc.Class({
  extends: cc.Component,
  properties: {
    speed: -5,
    minX: 185,
    startX: 485
  },
  init() {
    this.node.x = this.startX;
  },
  update(t) {
    BattleMgr.isInBattle() && !BattleMgr.isPause && (this.node.x <= this.minX || (this.node.x += this.speed * t, this.node.x = Math.max(this.node.x, this.minX)));
  }
});