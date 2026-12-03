cc.Class({
  extends: cc.Component,
  properties: {
    speed: 10,
    maxX: 485,
    startX: 253
  },
  init() {
    this.node.x = this.startX;
  },
  update(t) {
    BattleMgr.isInBattle() && !BattleMgr.isPause && (this.node.x >= this.maxX || (this.node.x += this.speed * t, this.node.x = Math.min(this.node.x, this.maxX)));
  }
});