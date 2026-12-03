var $z1MagicUnit = require("MagicUnit");
cc.Class({
  extends: $z1MagicUnit,
  _speedX: null,
  _speedY: null,
  properties: {
    bombMagicUnit: "bomb",
    attackRange: 100
  },
  init(t, e) {
    this._super(t, e);
    this.updateSpeed(t);
  },
  updateSpeed(t) {
    this._speedX = t.offset.x;
    this._speedY = t.offset.y;
  },
  update(t) {
    if (BattleMgr && !BattleMgr.isPause) {
      var e = t * this._speedX;
      var i = t * this._speedY;
      this.node.x += e;
      this.node.y += i;
      this.updateZIndex();
    }
  },
  onAttack() {
    var t = this.worldPosition;
    var e = {
      templateId: this.bombMagicUnit,
      position: t,
      launcher: this.launcher
    };
    MagicUnitMgr.newMagicUnit(e, this.launcher);
  }
});