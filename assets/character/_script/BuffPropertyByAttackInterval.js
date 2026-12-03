var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  attackCount: null,
  isEffect: null,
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
    this.attackCount = 0;
    this.isEffect = false;
    this.onEvent("ON_START_ATTACK", this.onStartAttack, this);
  },
  onStartAttack() {
    this.attackCount++;
    var t = this.getParam("interval") + 1;
    if (this.attackCount % t == 0) {
      this.onEffect();
    } else {
      this.onUneffect();
    }
  },
  onEffect() {
    if (!this.isEffect) {
      this.isEffect = true;
      this.owner.addBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"));
    }
  },
  onUneffect() {
    if (this.isEffect) {
      this.isEffect = false;
      this.owner.reduceBuffProperty(this.getParam("propertyName"), this.getParam("propertyPercent"), this.getParam("propertyOffset"));
    }
  },
  onRemove() {
    this._super();
    this.offEvent("ON_START_ATTACK", this.onStartAttack, this);
  }
});