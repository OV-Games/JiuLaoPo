var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
  parseParamList(t) {
    if (!t.paramList) {
      t.paramList = {};
      Utils.isStringNull(t.params) || (t.paramList.coinCount = Utils.parseIntParams(t.params));
    }
  },
  onAddCount(t) {
    this._super(t);
    t <= 0 || this.config && (BattleCoinMgr.addCoin(this.getParam("coinCount") * t), this.removeCount(t));
  }
});