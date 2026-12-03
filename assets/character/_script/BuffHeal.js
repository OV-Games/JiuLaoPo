var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.healPercent = Utils.parseFloatParams(e[0]);
      t.paramList.healValue = Utils.parseIntParams(e[1]);
    }
  },
  onAddCount(t) {
    this._super(t);
    if (!(t <= 0)) {
      var e = 0;
      var i = this.getParam("healPercent");
      if (i && i > 0) {
        var n = this.owner.getProperty("maxHp");
        e += Math.round(n * (i / 100));
      }
      var o = this.getParam("healValue");
      o && o > 0 && (e += o);
      e *= t;
      this.owner.addHp(e);
      this.removeCount(t);
    }
  }
});