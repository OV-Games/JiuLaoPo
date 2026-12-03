var $z1BulletMine = require("BulletMine");
cc.Class({
  extends: $z1BulletMine,
  properties: {},
  updateSpeed() {
    this._speedX = 0;
    this._speedY = 1e3 / this.flyTime;
  }
});