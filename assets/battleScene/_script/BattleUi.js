cc.Class({
  extends: cc.Component,
  properties: {
    animation: cc.Animation,
    roomIndexLabel: cc.Label,
    stageIndexLabel: cc.Label,
    btnAnalytics: cc.Node
  },
  onLoad() {
    GlobalEvent.on("SWITCH_BAG_MODE", this.switchToBagMode, this);
    GlobalEvent.on("SWITCH_BATTLE_MODE", this.switchToBattleMode, this);
    GlobalEvent.on("ON_ROOM_INIT", this.updateRoomIndex, this);
    GlobalEvent.on("ON_START_BATTLE", this.onStartBattle, this);
    this.animation.play("battle_bottom_panel_init");
    this.stageIndexLabel && (this.stageIndexLabel.node.active = false);
  },
  switchToBagMode() {
    this.animation.play("battle_bottom_panel_bag");
  },
  switchToBattleMode() {
    this.animation.play("battle_bottom_panel_battle");
  },
  onStartBattle() {
    // if (PlatformUtils.isWeb() && this.stageIndexLabel) {
    if ( this.stageIndexLabel) {
      this.stageIndexLabel.node.active = true;
      this.stageIndexLabel.string = "主线=>第" + BattleMgr.stageIndex + "关";
    }
  },
  openBattlePausePanel() {
    BattleMgr.addPauseLock();
    UiMgr.openPanel("BattlePausePanel", {
      continueCallback() {
        BattleMgr.releasePauseLock();
      },
      quitCallback() {
        BattleMgr.releasePauseLock();
        BattleMgr.quitBattle();
      }
    });
  },
  openDamageAnalyticsPanel() {
    if (UiMgr.isUiOpened("BattleDamageAnalyticsPanel")) {
      UiMgr.closePanel("BattleDamageAnalyticsPanel");
    } else {
      UiMgr.openPanel("BattleDamageAnalyticsPanel");
    }
  },
  updateRoomIndex() {
    var t;
    switch (BattleMgr.stageType) {
      case Define.STAGE_TYPE.ENDLESS:
        t = "无尽模式-第" + (BattleMgr.currRoomIndex + 1) + "波";
        break;
      case Define.STAGE_TYPE.MAIN:
      default:
        t = BattleMgr.currRoomIndex + 1 + "/" + BattleMgr.roomList.length + " 波";
    }
    this.roomIndexLabel.string = t;
  },
  onDestroy() {
    GlobalEvent.off("ON_START_BATTLE", this.onStartBattle, this);
    GlobalEvent.off("SWITCH_BAG_MODE", this.switchToBagMode, this);
    GlobalEvent.off("SWITCH_BATTLE_MODE", this.switchToBattleMode, this);
    GlobalEvent.off("ON_ROOM_INIT", this.updateRoomIndex, this);
  }
});