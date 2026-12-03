cc.Class({
  extends: cc.Component,
  properties: {
    maxY: 1030,
    speedUpY: 800,
    propertyName: "attackSpeed",
    propertyValue: 100,
    rigidBody: {
      default: null,
      type: cc.RigidBody
    }
  },
  onLoad() {
    GlobalEvent.on("CLEAR_BATTLE", this.onClearBattle, this);
    this.rigidBody.gravityScale = 1;
    this.isEffected = false;
  },
  update() {
    this.node.y > this.speedUpY && this.rigidBody.gravityScale < 10 && (this.rigidBody.gravityScale = 10);
    if (this.node.y > this.maxY) {
      this.node.destroy();
      this.addProperty();
    }
  },
  onClearBattle() {
    this.node.destroy();
  },
  addProperty() {
    BattleMgr.hero.addBuffProperty(this.propertyName, 0, this.propertyValue);
  },
  onDestroy() {
    GlobalEvent.off("CLEAR_BATTLE", this.onClearBattle, this);
  }
});