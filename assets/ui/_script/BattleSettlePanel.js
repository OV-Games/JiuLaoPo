var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  data: null,
  closeCallback: null,
  confirmCallback: null,
  restartCallback: null,
  itemIconList: null,
  properties: {
    winBg: cc.Node,
    loseBg: cc.Node,
    rewardPanel: cc.Node,
    anim: cc.Animation,
    confirmLabel: cc.Label,
    btnRestart: cc.Node,
    failTip: cc.Label,
    loongSpine: sp.Skeleton,
    chickenIcon: cc.Node
  },
  onLoad() {
    this.itemIconList = [];
  },
  onInit(t) {
    this.confirmCallback = t.confirmCallback;
    this.restartCallback = t.restartCallback;
    this.btnRestart.active = false;
    if (t.battleResult == Define.BATTLE_RESULT.SUCCESS) {
      // console.log("1+++++++");
      this.winBg.active = true;
      this.loseBg.active = false;
      AudioMgr.playEffect("ui_battle_victory");
      this.chickenIcon.active =true;
      this.loongSpine.node.active = false;
    } else { 
      // console.log("2+++++++");
      this.winBg.active = false;
      this.loseBg.active = true;
      this.updateFailUI(t);
      AudioMgr.playEffect("ui_battle_fail");
      PlatformUtils.isWeb() && this.restartCallback && (this.btnRestart.active = true);
    }
    this.updateItemList(t.itemList);
    this.anim.play();
    if (PlatformUtils.isSubBattleDuringCheck() && !DataMgr.getServerConfig("feedback", 0)) {
      this.confirmLabel.string = "确定";
    } else if (BattleMgr.isSubBattle() && !GuideMgr.isGuideBattleOver()) {
      this.confirmLabel.string = "进阶玩法";
    } else {
      this.confirmLabel.string = "确定";
    }
    cc.director.gameSpeed = 1;
  },
  updateFailUI(t) {
    var e = t.failIcon;
    // console.log("当前ID:"+e);
    if (e) {
      // console.log("当前ID:"+e.index);
      this.chickenIcon.active = 0 == e.index;
      this.loongSpine.node.active = 1 == e.index;
      e.skin && this.loongSpine.setSkin(e.skin.toString());
    }
    else{
      this.chickenIcon.active =true;
      this.loongSpine.node.active = false;
    }
    if (t.failTip && LanguageMgr.hasLocalizedString(t.failTip)) {
      this.failTip.string = LanguageMgr.getLocalizedString(t.failTip);
    } else {
      this.failTip.string = LanguageMgr.getLocalizedString("battle_fail");
    }
  },
  updateItemList(t) {
    var e = this;
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      ItemMgr.generateItemIcon(n, null, function (t) {
        t.setParent(e.rewardPanel);
        e.itemIconList.push(t.getComponent("ItemIcon"));
      });
    }
  },
  onPressedClaim() {
    this.closeCallback = this.confirmCallback;
    this.closePanel();
  },
  onPressedRestart() {
    this.closeCallback = this.restartCallback;
    this.closePanel();
  },
  onClosed() {
    for (var t = 0; t < this.itemIconList.length; t++) {
      this.itemIconList[t].removeSelf();
    }
    this.itemIconList = [];
    this.closeCallback && this.closeCallback();
  }
});