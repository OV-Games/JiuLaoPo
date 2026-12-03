cc.Class({
  extends: cc.Component,
  moduleUnlockState: null,
  StageMgr: null,
  GuideMgr: null,
  moduleUnlockRecord: null,
  needShowModuleList: null,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window.ModuleUnlockMgr = this;
    this.moduleUnlockState = {};
    this.moduleUnlockRecord = {};
    this.needShowModuleList = [];
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.PlayerMgr = Utils.getRootModel("PlayerMgr");
    this.GuideMgr = Utils.getRootModel("GuideMgr");
    GlobalEvent.on("PLAYER_DATA_LOADED", this.initData, this);
    GlobalEvent.on("PLAYER_LEVEL_UP", this.checkModulesUnlock, this);
    GlobalEvent.on("CURR_STAGE_CHANGED", this.checkModulesUnlock, this);
    GlobalEvent.on("GUIDE_FLAG_SET", this.checkModulesUnlock, this);
    GlobalEvent.on("CHECK_SHOW_MODULE_UNLOCK", this.checkShowModuleEntry, this);
  },
  initData() {
    this.moduleUnlockState = {};
    var t = ConfigMgr.getAllModuleUnlockList();
    for (var e in t) {
      var i = t[e];
      this.moduleUnlockState[e] = this.checkModuleUnlockCondition(e, i);
    }
  },
  isModuleUnlock(t) {
    return this.moduleUnlockState[t];
  },
  checkModulesUnlock() {
    for (var t in this.moduleUnlockState) {
      if (!this.moduleUnlockState[t]) {
        var e = this.checkModuleUnlockCondition(t);
        if (e) {
          this.moduleUnlockState[t] = e;
          this.moduleUnlockRecord[t] = true;
          GlobalEvent.emit("MODULE_UNLOCK", t);
          GlobalEvent.emit(t + "_UNLOCK");
        }
      }
    }
  },
  checkModuleUnlockCondition(t, e) {
    if (!(e = e || ConfigMgr.getModuleUnlockConfig(t))) {
      return true;
    }
    if (e.needSupportPay && !this.PayUtils.isSupportPay()) {
      return false;
    }
    switch (e.conditionType) {
      case "stage":
        return this.checkStageCondition(e.conditionValue);
      case "playerLevel":
        return this.checkPlayerLevelCondition(e.conditionValue);
      case "guideFlag":
        return this.checkGuideFlagCondition(e.conditionValue);
      case "moduleUnlock":
        return this.checkModuleCondition(e.conditionValue);
      default:
        return true;
    }
  },
  checkStageCondition(t) {
    t = Utils.parseIntParams(t);
    return StageMgr.getCurrStage() > t;
  },
  checkGuideFlagCondition(t) {
    return this.GuideMgr.getFlag(t) > 0;
  },
  checkPlayerLevelCondition(t) {
    t = Utils.parseIntParams(t);
    return this.PlayerMgr.getPlayerLevel() >= t;
  },
  checkModuleCondition(t) {
    var e = Utils.getRootModel(t);
    return !!e && e.isModuleUnlocked();
  },
  recordModuleUnlock(t) {
    this.moduleUnlockRecord[t] = true;
  },
  isModuleUnlockRecord(t) {
    return this.moduleUnlockRecord[t] || false;
  },
  clearModuleUnlockRecord(t) {
    this.moduleUnlockRecord[t] = false;
  },
  getUnlockTip(t) {
    var e = ConfigMgr.getModuleUnlockConfig(t);
    if (e) {
      return LanguageMgr.getLocalizedString("unlock_tip_" + e.conditionType, [e.conditionValue]);
    }
  },
  addShowModuleEntry(t) {
    t.scale = 0;
    this.needShowModuleList.push(t);
  },
  checkShowModuleEntry() {
    var t = this;
    if (this.needShowModuleList.length <= 0) {
      GlobalEvent.emit("CHECK_SHOW_MODULE_UNLOCK_OVER");
    } else {
      var e = this.needShowModuleList.pop();
      UiMgr.openPanel("ModuleUnlockPanel", {
        node: e,
        zIndex: Define.UI_TIP_ZINDEX,
        closeCallback() {
          t.checkShowModuleEntry();
        }
      });
    }
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});