var $z1Bullet = require("Bullet");
cc.Class({
  extends: $z1Bullet,
  properties: {
    smoke: cc.Node
  },
  init(t, e) {
    this._super(t, e);
    this.smoke.width = 0;
    this.smoke.x = 0;
  },
  update(t) {
    if (this._super(t) && "fly" == this._state) {
      var e = this._speed * t / this.node.scale;
      this.smoke.width += e;
      this.smoke.x -= e;
    }
  }
});