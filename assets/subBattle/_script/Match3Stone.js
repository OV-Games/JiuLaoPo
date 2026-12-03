cc.Class({
  extends: cc.Component,
  properties: {
    minY: 100
  },
  onLoad() {
    GlobalEvent.on("CLEAR_BATTLE", this.onClearBattle, this);
  },
  onClearBattle() {
    this.node.destroy();
  },
  update() {
    if (this.node.y < this.minY) {
      BattleMgr.onStoneDropDown();
      this.node.destroy();
    }
  },
  onDestroy() {
    GlobalEvent.off("CLEAR_BATTLE", this.onClearBattle, this);
  }
});