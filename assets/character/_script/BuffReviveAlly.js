var $z1BuffBase = require("BuffBase");
cc.Class({
  extends: $z1BuffBase,
  reviveCount: null,
  properties: {},
  parseParamList(t) {
    if (!t.paramList && (t.paramList = {}, !Utils.isStringNull(t.params))) {
      var e = t.params.split("|");
      t.paramList.reviveChance = Utils.parseIntParams(e[0]);
      t.paramList.hpPercent = Utils.parseFloatParams(e[1]);
    }
  },
  onStartBattle() {
    this.reviveCount = 0;
    for (var t = 0; t < HeroMgr.heroList.length; t++) {
      HeroMgr.heroList[t].onEvent("ON_DYING", this.onHeroDying, this);
    }
  },
  onHeroDying(t) {
    if (t !== this.owner && !(this.reviveCount >= this.getParam("reviveChance"))) {
      var e = this.getParam("hpPercent") + this.owner.getProperty(Define.BATTLE_PROPERTY.reviveAllyHp, 0);
      e = Math.min(100, e);
      t.revive(e) && this.reviveCount++;
    }
  },
  onBattleEnd() {
    for (var t = 0; t < HeroMgr.heroList.length; t++) {
      HeroMgr.heroList[t].offEvent("ON_DYING", this.onHeroDying, this);
    }
  }
});