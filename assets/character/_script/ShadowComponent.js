var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  shadow: null,
  properties: {
    scaleX: 3,
    scaleY: 1,
    position: cc.v2(0, 0)
  },
  update() {
    if (!BattleMgr.isPause && this.shadow) {
      this.shadow.x = this.node.x + this.position.x;
      this.shadow.y = this.node.y + this.position.y;
    }
  },
  onUse() {
    this.shadow || (this.shadow = ShadowMgr.newShadow());
    this.shadow.scaleX = this.scaleX;
    this.shadow.scaleY = this.scaleY;
  },
  onUnuse() {
    if (this.shadow) {
      this.shadow.y = 1800;
      ShadowMgr.removeShadow(this.shadow);
      this.shadow = null;
    }
  }
});