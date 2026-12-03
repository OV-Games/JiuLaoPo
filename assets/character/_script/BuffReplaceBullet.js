var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  attackCount: null,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.replaceId = e[0];
      t.paramList.replaceInterval = Utils.parseIntParams(e[1]);
      var i = {};
      if (e.length > 2) {
        var n = e[2].split(";");
        for (var o = 0; o < n.length; o++) {
          var s = n[o].split(":");
          i[s[0]] = Utils.parseFloatParams(s[1]);
        }
      }
      t.paramList.extraData = i;
    }
  },
  onInit() {
    this._super();
    this.attackCount = 0;
    this.onEvent("ON_START_ATTACK", this.onStartAttack, this);
    this.onEvent("ON_SHOOT_BULLET", this.onShootBullet, this);
  },
  onStartAttack() {
    this.attackCount++;
  },
  onShootBullet(t) {
    var e = this.getParam("replaceInterval") + 1 + this.owner.getProperty("replaceBulletInterval");
    if (this.attackCount > e) {
      this.attackCount -= e;
      var i = this.getParam("replaceId");
      var n = this.getParam("extraData");
      t.templateId = i;
      t.extraData = n;
    }
  },
  onRemove() {
    this._super();
    this.offEvent("ON_START_ATTACK", this.onStartAttack, this);
    this.offEvent("ON_SHOOT_BULLET", this.onShootBullet, this);
  }
});