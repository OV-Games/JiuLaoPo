var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.paramName = e[0];
      t.paramList.paramOffset = Utils.parseFloatParams(e[1]);
    }
  },
  onAddCount(t) {
    this._super(t);
    if (!(t <= 0) && this.config) {
      var e = this.getParam("paramName");
      var i = BattleMgr.getParam(e);
      var n = this.getParam("paramOffset") * t;
      BattleMgr.setParam(e, i + n);
    }
  },
  onRemoveCount(t) {
    if (this.config && !(t <= 0)) {
      var e = this.getParam("paramName");
      var i = BattleMgr.getParam(e);
      var n = this.getParam("paramOffset") * t;
      BattleMgr.setParam(e, i - n);
    }
  }
});