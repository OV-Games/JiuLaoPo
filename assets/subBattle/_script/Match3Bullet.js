cc.Class({
  extends: cc.Component,
  properties: {
    minY: 100,
    addMagazine: 10
  },
  onLoad() {
    GlobalEvent.on("CLEAR_BATTLE", this.onClearBattle, this);
  },
  onClearBattle() {
    this.node.destroy();
  },
  update() {
    if (this.node.y < this.minY) {
      this.node.destroy();
      BattleMgr.heroAI.addMagazine(this.addMagazine);
    }
  },
  onDestroy() {
    GlobalEvent.off("CLEAR_BATTLE", this.onClearBattle, this);
  }
});