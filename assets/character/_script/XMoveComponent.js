var $z1MoveComponent = require("MoveComponent");
cc.Class({
  extends: $z1MoveComponent,
  properties: {
    xSpeed: 100,
    minX: 120,
    maxX: 600
  },
  getSpeedX() {
    return this.xSpeed;
  },
  move(t) {
    this._super(t);
    if (this.node.x <= this.minX && this.xSpeed < 0) {
      this.xSpeed = -this.xSpeed;
    } else {
      this.node.x >= this.maxX && this.xSpeed > 0 && (this.xSpeed = -this.xSpeed);
    }
  }
});