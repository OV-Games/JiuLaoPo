var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  properties: {},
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
    t <= 0 || this.config && this.owner.addBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"), t);
  },
  onRemoveCount(t) {
    this.config && (t <= 0 || this.owner.reduceBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"), t));
  }
});