var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  interval: null,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.interval = Utils.parseIntParams(e[0]);
      t.paramList.propertyName = e[1];
      t.paramList.propertyPercent = Utils.parseFloatParams(e[2]);
      t.paramList.propertyOffset = Utils.parseFloatParams(e[3]);
    }
  },
  onInit() {
    this._super();
    this.interval = this.getParam("interval");
  },
  update(t) {
    this._super(t);
    this.interval -= t;
    if (this.interval <= 0) {
      this.onEffect();
      this.interval = this.getParam("interval");
    }
  },
  onEffect() {
    this.owner.addBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"));
  }
});