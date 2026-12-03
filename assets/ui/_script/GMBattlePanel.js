var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {},
  onOpened() {
    DataMgr.isGameMgr() || this.closePanel();
  },
  setGameSpeed(t, e) {
    var i = parseInt(e) || 1;
    cc.director.gameSpeed = i;
    this.closePanel();
  },
  settleBattle() {
    if (!GuideMgr.isGuideBattleOver()) {
      GuideMgr.setFlag("guide_battle", 1);
      GuideMgr.resetGuideMgr();
    }
    BattleMgr.currRoomIndex = BattleMgr.roomList.length;
    BattleMgr.onBattleOver();
    this.closePanel();
  }
});