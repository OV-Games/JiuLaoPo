var i = {
  sub: "守中路第${0}关",
  boss: "守边路第${0}关",
  hun: "保野区第${0}关",
  match3: "送子弹第${0}关",
  tunnel: "地下城第${0}关",
  bridge: "打两路第${0}关",
  hopper: "寻龙诀第${0}关"
};
cc.Class({
  extends: cc.Component,
  properties: {
    unlockTipLabel: cc.Label,
    stageIndexLabel: cc.Label,
    btnWebPause: cc.Node,
    bg2: cc.Node,
    bg: cc.Sprite,
    barrier: cc.Node
  },
  onLoad() {
    this.unlockTipLabel.node.active = false;
    GlobalEvent.on("ON_START_BATTLE", this.onStartBattle, this);
    if (this.btnWebPause) {
      if (PlatformUtils.isWeb()) {
        this.btnWebPause.active = true;
      } else {
        this.btnWebPause.active = false;
      }
    }
  },
  onStartBattle() {
    if (PlatformUtils.isSubBattleDuringCheck() && !DataMgr.getServerConfig("feedback", 0)) {
      this.unlockTipLabel.node.active = false;
    } else {
      var t = Define.SUB_BATTLE_UNLOCK_STAGE[BattleMgr.stageType] || 3;
      if (PlatformUtils.isWeb() || StageMgr.getCurrStage() <= t) {
        this.unlockTipLabel.node.active = true;
        var e = "主线通过第" + t + "关后可解锁";
        GuideMgr.isGuideBattleOver() || (e = "更多玩法→" + this.getStageName(BattleMgr.stageType, BattleMgr.stageIndex) + "\n" + e);
        this.unlockTipLabel.string = e;
      } else {
        this.unlockTipLabel.node.active = false;
      }
    }
    if (this.bg && Define.SUB_BG_ICON_PATH[BattleMgr.stageType] && Define.SUB_BG_ICON_PATH[BattleMgr.stageType][BattleMgr.stageIndex]) {
      var n = Define.SUB_BG_ICON_PATH[BattleMgr.stageType][BattleMgr.stageIndex];
      AssetMgr.loadTexture(this.bg, Define.BUNDLE.SUB_BATTLE, n);
    }
    if (this.bg2) {
      if (Define.SHOW_SUB_BG2[BattleMgr.stageType]) {
        this.bg2.active = true;
      } else {
        this.bg2.active = false;
      }
    }
    if (this.barrier) {
      var o = Define.HIDE_SUB_BARRIER[BattleMgr.stageType];
      o && "object" == typeof o && (o = o[BattleMgr.stageIndex]);
      this.barrier.active = !o;
    }
    if (BattleMgr.stageType === Define.STAGE_TYPE.MATCH3) {
      this.stageIndexLabel.node.active = true;
      return void (this.stageIndexLabel.string = LanguageMgr.getLocalizedString(BattleMgr.stageType + "_" + BattleMgr.stageIndex));
    }
    if (Define.SUB_BATTLE_STAGE_CHOSE && 999 != BattleMgr.stageIndex) {
      this.stageIndexLabel.node.active = true;
      var s = i[BattleMgr.stageType];
      this.stageIndexLabel.string = s ? s.replace("${0}", BattleMgr.stageIndex + 1) : LanguageMgr.getLocalizedString("scene_" + BattleMgr.stageType + "_" + BattleMgr.stageIndex);
    } else {
      this.stageIndexLabel.node.active = false;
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
      },
      restartCallback() {
        BattleMgr.releasePauseLock();
        BattleMgr.restartBattle();
      },
      mainStageCallback() {
        BattleMgr.releasePauseLock();
        BattleMgr.gotoGuideBattle();
      }
    });
  },
  getStageName(t, e) {
    switch (t) {
      case Define.STAGE_TYPE.SUB:
        return "守中路";
      case Define.STAGE_TYPE.BOSS:
        return "守边路";
      case Define.STAGE_TYPE.HUN:
        return "保野区";
      case Define.STAGE_TYPE.BRIDGE:
        return "锁二桥";
      case Define.STAGE_TYPE.LOONG:
        if (1 == e) {
          return "打地龙2";
        } else {
          if (2 == e) {
            return "打地龙3";
          } else {
            return "打地龙";
          }
        }
      default:
        return "";
    }
  },
  onDestroy() {
    GlobalEvent.off("ON_START_BATTLE", this.onStartBattle, this);
  }
});