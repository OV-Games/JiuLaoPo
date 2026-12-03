cc.Class({
  extends: cc.Component,
  boardList: null,
  removeCallback: null,
  properties: {
    maxY: 1030,
    addMagazine: 10,
    speedUpY: 800,
    rigidBody: {
      default: null,
      type: cc.RigidBody
    }
  },
  onLoad() {
    GlobalEvent.on("CLEAR_BATTLE", this.onClearBattle, this);
  },
  onUse() {
    this.boardList = [];
    this.node.angle = 90;
    this.rigidBody.gravityScale = 1;
  },
  onBoardEffect(t) {
    this.boardList.push(t);
  },
  isBoardEffect(t) {
    return -1 !== this.boardList.indexOf(t);
  },
  onClearBattle() {
    this.removeSelf();
  },
  update() {
    this.node.y > this.speedUpY && this.rigidBody.gravityScale < 10 && (this.rigidBody.gravityScale = 10);
    if (this.node.y > this.maxY) {
      this.removeSelf();
      BattleMgr.heroAI.addMagazine(this.addMagazine);
    }
  },
  removeSelf() {
    if (this.removeCallback) {
      this.removeCallback(this.node);
    } else {
      this.node.destroy();
    }
  },
  onDestroy() {
    GlobalEvent.off("CLEAR_BATTLE", this.onClearBattle, this);
  }
});