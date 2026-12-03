var $z1BtnSubBattle = require("BtnSubBattle");
cc.Class({
  extends: $z1BtnSubBattle,
  properties: {
    stageIndex: 0
  },
  onPressedSubBattle() {
    if (AssetMgr.isSubBattleReady() && DataMgr.canPlay() && PlatformUtils.checkPackageSign()) {
      if (!PlatformUtils.isWeb()) {
        var t = Define.SUB_BATTLE_UNLOCK_STAGE[this.stageType] || 3;
        // console.log("getCurrStage:"+ StageMgr.getCurrStage());
        // console.log("stageType++++:"+ this.stageType);

        if(this.stageType=="snake"||this.stageType=="chong"||this.stageType=="loong")
        {
          if (StageMgr.getCurrStage() <= t) {
            // 监听显示提前解锁的事件
            // return GlobalEvent.emit("SHOW_EARLY_UNLOCK", (this.stageType+this.stageIndex),"主线通过第" + t + "关后可解锁");
           return void UiTipMgr.showTip("主线通过第" + t + "关后可解锁");
          }
        }
        else
        {
          if (StageMgr.getCurrStage() <= t&& this.onGetGameBool(this.stageType+this.stageIndex)==false) {
            // 监听显示提前解锁的事件
            return GlobalEvent.emit("SHOW_EARLY_UNLOCK", (this.stageType+this.stageIndex),"主线通过第" + t + "关后可解锁");
          // return void UiTipMgr.showTip("主线通过第" + t + "关后可解锁");
          }
        }


       
      }
      if (this.stageType != Define.STAGE_TYPE.LOONG) {
        // console.log("1++++");
        this.openSpecialStageChosePanel();
      } else {
        // console.log("2++++");
        this.startSubBattleDirectly(this.stageIndex);
      }
    } else {
      // console.log("3++++");
      UiTipMgr.showTip(LanguageMgr.getLocalizedString("login_tip2"));
    }
  },
  onGetGameBool(key) {
    // 查询指定key的布尔值状态
    const currentStatus = cc.sys.localStorage.getItem(key);
    return currentStatus === 'true'; // 直接返回布尔值
  },
});