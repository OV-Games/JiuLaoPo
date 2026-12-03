var $z1Monster = require("Monster");
cc.Class({
  extends: $z1Monster,
  properties: {
    summonId: "",
    summonCount: 0
  },
  onDead() {
    this.checkSummon();
    this._super();
  },
  checkSummon() {
    if (!Utils.isStringNull(this.summonId) && this.summonCount > 0) {
      var t = this.node.position;
      var e = t.y - 50 * (this.summonCount - 1);
      for (var i = 0; i < this.summonCount; i++) {
        MonsterMgr.newMonster(this.summonId, e, t.x + 50);
        e += 100;
      }
      return true;
    }
    return false;
  }
});