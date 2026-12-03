var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  neibourHeroList: null,
  properties: {},
  init(t, e) {
    this._super(t, e);
    this.neibourHeroList = BattleCardMgr.getNeibourHeroList(this.owner.battleCard);
  },
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.propertyName = e[0];
      t.paramList.propertyPercent = Utils.parseFloatParams(e[1]);
      t.paramList.propertyOffset = Utils.parseFloatParams(e[2]);
    }
  },
  onAddCount(t) {
    this._super(t);
    if (!(t <= 0) && this.config) {
      var e = this.getParam("propertyName");
      var i = this.getParam("propertyPercent");
      var n = this.getParam("propertyOffset");
      this.neibourHeroList.forEach(function (o) {
        o.addBuffProperty(e, i, n, t);
      });
    }
  },
  onRemoveCount(t) {
    if (this.config && !(t <= 0)) {
      var e = this.getParam("propertyName");
      var i = this.getParam("propertyPercent");
      var n = this.getParam("propertyOffset");
      this.neibourHeroList.forEach(function (o) {
        o.reduceBuffProperty(e, i, n, t);
      });
    }
  }
});