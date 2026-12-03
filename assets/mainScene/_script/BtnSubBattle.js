cc.Class({
  extends: cc.Component,
  properties: {
    stageType: ""
  },
  onLoad() {
    if (PlatformUtils.isSupportSubBattle()) {
      this.node.active = true;
    } else {
      this.node.active = false;
    }
  },
  onPressedSubBattle() {
    console.log("this.stageType:"+ this.onGetGameBool(this.stageType));
   
    if (AssetMgr.isSubBattleReady() && DataMgr.canPlay() && PlatformUtils.checkPackageSign()) {
      if (!PlatformUtils.isWeb()) {
        var t = Define.SUB_BATTLE_UNLOCK_STAGE[this.stageType] || 3;
        console.log("getCurrStage:"+ StageMgr.getCurrStage());

        if(this.stageType=="boss"||this.stageType=="hun"||this.stageType=="bridge"||this.stageType=="hopper")
        {
          if (StageMgr.getCurrStage() <= t) {
            // 监听显示提前解锁的事件
            // return GlobalEvent.emit("SHOW_EARLY_UNLOCK", (this.stageType+this.stageIndex),"主线通过第" + t + "关后可解锁");
           return void UiTipMgr.showTip("主线通过第" + t + "关后可解锁");
          }
        }
        else
        {


          if (StageMgr.getCurrStage() <= t && this.onGetGameBool(this.stageType)==false) {
            // 监听显示提前解锁的事件
            return GlobalEvent.emit("SHOW_EARLY_UNLOCK", this.stageType,"主线通过第" + t + "关后可解锁");
            // return void UiTipMgr.showTip("主线通过第" + t + "关后可解锁");
          }
        }
      }
      if (this.stageType != Define.STAGE_TYPE.MATCH3 && this.stageType != Define.STAGE_TYPE.STONE && this.stageType != Define.STAGE_TYPE.LOONG) {
        if (Define.SUB_BATTLE_STAGE_CHOSE) {
          if (Define.SUB_BATTLE_STAGE_COUNT[this.stageType] <= 1 || StageMgr[this.stageType + "_battle_index"] < 0) {
            // console.log("1++++");
            this.startSubBattleDirectly(0);
          } else {
            // console.log("2++++");
            this.openSubStageChosePanel();
          }
        } else {
          // console.log("3++++");
          this.startSubBattleDirectly(Define.SUB_BATTLE_STAGE_COUNT[this.stageType] - 1);
        }
      } else {
        // console.log("4++++");
        this.openSpecialStageChosePanel();
      }
    } else {
      // console.log("5++++");
      UiTipMgr.showTip(LanguageMgr.getLocalizedString("login_tip2"));
    }
  },
  startSubBattleDirectly(t) {
    // console.log("tttt++++"+t);
    var e = this;
    if (PlatformUtils.isWeb()) {
      var i = Utils.getCurrentTime();
      var o = 1800 - (i - StageMgr[this.stageType + "_battle_time"]);
      if (o > 0) {
        var n = Math.ceil(o / 60);
        return void UiMgr.openPanel("VideoConfirmPanel", {
          title: "提示",
          isBattleAd: false,
          content: "战斗准备中，<color=#D41111>" + n + "</color>分钟后开启。\n是否观看视频直接进入？",
          confirmText: "进入",
          zIndex: Define.UI_POP_PANEL_ZINDEX + 1,
          confirmCallback() {
            e.watchVideoToStartSubBattle(t);
          }
        });
      }
      StageMgr[this.stageType + "_battle_time"] = i;
    }
    this.startSubBattle(t);
  },
  openSubStageChosePanel() {
    var t = Define.SUB_BATTLE_STAGE_COUNT[this.stageType];
    var e = StageMgr[this.stageType + "_battle_index"];
    PlatformUtils.isWeb() && (e = t);
    UiMgr.openPanel("SubStageChosePanel", {
      stageType: this.stageType,
      stageCount: t,
      currIndex: e,
      zIndex: Define.UI_POP_PANEL_ZINDEX + 1
    });
  },
  openSpecialStageChosePanel() {
    var t = Define.SUB_BATTLE_STAGE_COUNT[this.stageType];
    var e = StageMgr[this.stageType + "_battle_index"];
    PlatformUtils.isWeb() && (e = t);
    UiMgr.openPanel("SpecialStageChosePanel", {
      stageType: this.stageType,
      stageCount: t,
      currIndex: e,
      zIndex: Define.UI_POP_PANEL_ZINDEX + 1
    });
  },
  watchVideoToStartSubBattle(t) {
    var e = this;
    var i = "SubBattle_" + this.stageType;
    ExtraRewardMgr.getExtraReward(i, {
      fail() {
        UiTipMgr.showTip("观看视频失败，请重试！");
      },
      success() {
        e.startSubBattle(t);
      }
    });
  },
  startSubBattle(t) {
    GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
    var e = this.stageType;
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", e, t);
    Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[e], Define.SUB_LOADING_TYPE[e], function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", e, t);
    });
  },
  onGetGameBool(key) {
    // 查询指定key的布尔值状态
    const currentStatus = cc.sys.localStorage.getItem(key);
    return currentStatus === 'true'; // 直接返回布尔值
  },
  onGetGameAdNum(key) {
    // 查询指定key的数量值
    const value = cc.sys.localStorage.getItem(key);
    // 尝试转换为数字
    const numValue = parseInt(value, 10);
    // 如果转换失败或值不存在，返回0
    return isNaN(numValue) ? 0 : numValue;
  }
});