var $z1PropertyBoard = require("PropertyBoard");
cc.Class({
  extends: $z1PropertyBoard,
  properties: {
    xSpeed: 100,
    minX: 200,
    maxX: 520
  },
  update(t) {
    this._super(t);
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.node.x += t * this.xSpeed;
      if (this.node.x <= this.minX && this.xSpeed < 0) {
        this.xSpeed = -this.xSpeed;
      } else {
        this.node.x >= this.maxX && this.xSpeed > 0 && (this.xSpeed = -this.xSpeed);
      }
    }
  },
  applyProperty() {
    var t = BattleMgr.getHero().worldPosition;
    Math.abs(t.x - this.node.x) <= .5 * this.node.width && this.leftChannel.applyProperty();
  }
});