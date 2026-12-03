var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.buffId = e[0];
      t.paramList.rate = Utils.parseFloatParams(e[1]);
    }
  },
  onInit() {
    this._super();
    this.onEvent("ON_HIT_TARGET", this.onHitTarget, this);
  },
  onHitTarget(t) {
    if (t && !t.isDead()) {
      var e = this.getParam("rate");
      if (e > 0 && Utils.random(1e4) <= 100 * e) {
        var i = this.getParam("buffId");
        t.addBuff(i);
      }
    }
  },
  onRemove() {
    this._super();
    this.offEvent("ON_HIT_TARGET", this.onHitTarget, this);
  }
});