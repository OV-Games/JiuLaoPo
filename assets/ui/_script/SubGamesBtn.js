cc.Class({
  extends: cc.Component,
  pressedCallback: null,
  properties: {
    stageType: "",
    stageIndex: 999
  },
  onPressed() {
    console.log("3+++++++++++");
    if ("paowu" == this.stageType) {
      if (!AssetMgr.isBundleLoaded("paowu")) {
        return void UiTipMgr.showTip(LanguageMgr.getLocalizedString("login_tip2"));
      }
    } else if (!AssetMgr.isSubBattleReady()) {
      return void UiTipMgr.showTip(LanguageMgr.getLocalizedString("login_tip2"));
    }
    this.startSubBattle(this.stageType, this.stageIndex);
  },
  startSubBattle(t, e) {
    GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", t, e);
    Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[t], Define.SUB_LOADING_TYPE[t], function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", t, e);
    });
  }
});