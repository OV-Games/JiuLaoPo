var $z1BulletMortar = require("BulletMortar");
cc.Class({
  extends: $z1BulletMortar,
  properties: {},
  updateSpeed() {
    this._speedX = 0;
    this._speedY = 1e3;
  }
});