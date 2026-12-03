var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  effectiveCount: null,
  properties: {},
  onInit() {
    this.effectiveCount = 0;
  },
  onStartBattle() {
    this.updateEffectiveCount();
  },
  updateEffectiveCount() {
    if (HeroMgr.heroList) {
      var t = HeroMgr.heroList.length;
      if (t != this.effectiveCount) {
        if (t < this.effectiveCount) {
          this.owner.reduceBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"), this.effectiveCount - t);
        } else {
          this.owner.addBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"), t - this.effectiveCount);
        }
        this.effectiveCount = t;
      }
    }
  },
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.propertyName = e[0];
      t.paramList.propertyPercent = Utils.parseFloatParams(e[1]);
      t.paramList.propertyOffset = Utils.parseFloatParams(e[2]);
    }
  },
  onRemove() {
    this._super();
    this.owner.reduceBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"), offsetCount);
  }
});