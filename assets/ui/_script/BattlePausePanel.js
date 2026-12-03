var $z1UiComponent = require("UiComponent");
var $z1AudioSettingPanel = require("AudioSettingPanel");
cc.Class({
  extends: $z1UiComponent,
  data: null,
  tcoIconPool: null,
  tcoIconList: null,
  closeCallback: null,
  properties: {
    tcoIconPrefab: cc.Prefab,
    tcoIconListPanel: cc.Node,
    audioSettingPanel: $z1AudioSettingPanel,
    btnExitBattle: cc.Node,
    btnContinue: cc.Node,
    btnRestartBattle: cc.Node,
    btnMainStage: cc.Node
  },
  onLoad() {
    this.tcoIconPool = new cc.NodePool();
    this.tcoIconList = [];
  },
  onInit(t) {
    this.data = t;
    if (window.BattleTcoMgr) {
      for (var e in BattleTcoMgr.tcoChosenList) {
        if (Object.prototype.hasOwnProperty.call(BattleTcoMgr.tcoChosenList, e)) {
          var i = BattleTcoMgr.tcoChosenList[e];
          this.addTcoIcon(e, i);
        }
      }
    }
    this.audioSettingPanel.onInit();
    if (GuideMgr.isGuideBattleOver()) {
      this.btnExitBattle.active = true;
    } else {
      this.btnExitBattle.active = false;
    }
    if (PlatformUtils.isWeb() && Define.CAN_RESTART_CONFIG[BattleMgr.stageType]) {
      this.btnRestartBattle.active = true;
      this.btnContinue.active = false;
    } else {
      this.btnRestartBattle.active = false;
      this.btnContinue.active = true;
    }
    if (BattleMgr.isSubBattle() && !GuideMgr.isGuideBattleOver()) {
      if (PlatformUtils.isSubBattleDuringCheck() && !DataMgr.getServerConfig("feedback", 0)) {
        this.btnMainStage.active = false;
      } else {
        this.btnMainStage.active = true;
      }
    } else {
      this.btnMainStage.active = false;
    }
  },
  addTcoIcon(t, e) {
    var i = this.getTcoIcon();
    i.getComponent("BattleTcoIcon").init(t, e);
    i.parent = this.tcoIconListPanel;
    this.tcoIconList.push(i);
  },
  getTcoIcon() {
    var t = this.tcoIconPool.get();
    t || (t = cc.instantiate(this.tcoIconPrefab));
    return t;
  },
  onPressedContinue() {
    this.closeCallback = this.data.continueCallback;
    this.closePanel();
  },
  onPressedQuit() {
    var t = this;
    UiMgr.openPanel("CommonDialog", {
      title: "警告",
      content: "退出战斗将无法获得奖励",
      confirmText: "继续战斗",
      cancelText: "仍要退出",
      confirmCallback() {},
      cancelCallback() {
        t.quitBattle();
      }
    });
  },
  restartBattle() {
    this.closeCallback = this.data.restartCallback;
    this.closePanel();
  },
  quitBattle() {
    this.closeCallback = this.data.quitCallback;
    this.closePanel();
  },
  gotoMainStage() {
    this.closeCallback = this.data.mainStageCallback;
    this.closePanel();
  },
  onClosed() {
    for (var t = 0; t < this.tcoIconList.length; t++) {
      var e = this.tcoIconList[t];
      this.tcoIconPool.put(e);
    }
    this.closeCallback && this.closeCallback();
  },
  onDestroy() {
    this.tcoIconPool.clear();
  }
});