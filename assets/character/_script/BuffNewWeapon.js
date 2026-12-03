var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.bullet = e[0];
    }
  },
  onAddCount(t) {
    this._super(t);
    t <= 0 || this.config && this.owner.replaceWeapon(this.getParam("bullet"));
  }
});