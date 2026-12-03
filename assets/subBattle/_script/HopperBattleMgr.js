var $z1SubBattleMgr = require("SubBattleMgr");
var n = cc.Enum({
  INIT: 1,
  BATTLE: 2,
  OVER: 3
});
cc.Class({
  extends: $z1SubBattleMgr,
  properties: {},
  getMonsterPosSettings() {
    var t = Define.HOPPER_MONSTER_POS_SETTING[this.stageIndex];
    if (t) {
      return {
        startPosY: t[0],
        finishPosY: t[1],
        offsetX: t[2],
        leftX: t[3],
        rightX: t[4]
      };
    }
  },
  onHeroDead() {
    if (!this.isOver()) {
      this._state = n.OVER;
      this.settleBattle(Define.BATTLE_RESULT.FAIL);
    }
  }
});