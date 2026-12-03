var $z1NavigationPage = require("NavigationPage");
var $z1StageRewardsGroup = require("StageRewardsGroup");
require("StageMap");
cc.Class({
  extends: $z1NavigationPage,
  properties: {
    btnLeftNode: cc.Node,
    btnRightNode: cc.Node,
    rewardsGroup: $z1StageRewardsGroup,
    mapRoot: cc.Node,
    subBattleBtn: cc.Node,
    //提前解锁
    earlyUnlock: cc.Node,
    adNumLabel: cc.Label,
    des: cc.Label,
    mStageType: cc.String,
    loongChosePanel:cc.Node,
    stageType:"loong"
  },
  onLoad() {
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.currIndex = 0;
    this.nextIndex = 1;
    this.maxStageIndex = this.ConfigMgr.getStageConfigListByType().length - 1;
    this.mapList = [];
    this.loadMaps();
    // 监听显示提前解锁的事件
    GlobalEvent.on("SHOW_EARLY_UNLOCK", this.OnShowEarlyUnlock, this);
  },
  start() {
    this.rewardsGroup.Init();
    this.earlyUnlock.active = false;
    
    // if (PlatformUtils.isSupportSubBattle()) {
    //   this.subBattleBtn.active = true;
    // } else {
    //   this.subBattleBtn.active = false;
    // }
  },
  beforeOpen() {
    GlobalEvent.emit("STAGE_PANEL_READY_OPEN");
  },
  onOpened() {
    this.updateCurrStage();
    GlobalEvent.on("CURR_STAGE_CHANGED", this.updateCurrStage, this);
  },
  updateCurrStage() {
    var t = this.StageMgr.getCurrStage() || 1;
    this.currStageIndex = t;
    this.chooseStageIndex = t;
    this.updateBtns();
    GlobalEvent.emit("STAGE_PANEL_OPENED");
    if (!(this.mapList.length <= 0)) {
      this.resetMap();
      this.mapList[this.currIndex].Init(this.currStageIndex, t);
    }
  },
  loadMaps() {
    var t = this;
    AssetMgr.loadPrefab(Define.BUNDLE.MAIN_SCENE, "prefabs/StageMap", function (e, i) {
      var o = cc.instantiate(i);
      o.setParent(t.mapRoot);
      o.setPosition(0, 0);
      var n = cc.instantiate(i);
      n.setParent(t.mapRoot);
      n.setPosition(1e3, 0);
      t.mapList.push(o.getComponent("StageMap"));
      t.mapList.push(n.getComponent("StageMap"));
      t.currStageIndex && t.mapList[t.currIndex].Init(t.currStageIndex, t.chooseStageIndex);
    });
  },
  resetMap() {
    this.mapList[0].node.setPosition(0, 0);
    this.mapList[1].node.setPosition(1e3, 0);
    this.currIndex = 0;
    this.nextIndex = 1;
  },
  btnLeft() {
    if (!(this.isMoveing || this.chooseStageIndex <= 1)) {
      this.setMap(-1);
      GlobalEvent.emit("CHOOSE_STAGE", this.chooseStageIndex);
    }
  },
  btnRight() {
    if (!(this.chooseStageIndex >= this.currStageIndex + 2 || this.chooseStageIndex >= this.maxStageIndex || this.isMoveing)) {
      this.setMap(1);
      GlobalEvent.emit("CHOOSE_STAGE", this.chooseStageIndex);
    }
  },
  setMap(t) {
    var e = this;
    AudioMgr.playEffect("ui_main_stage");
    this.chooseStageIndex += t;
    this.mapList[this.nextIndex].Init(this.currStageIndex, this.chooseStageIndex);
    this.mapList[this.currIndex].startMove(cc.v2(0, 0), cc.v2(1e3 * -t, 0));
    this.mapList[this.nextIndex].startMove(cc.v2(1e3 * t, 0), cc.v2(0, 0), function () {
      e.isMoveing = false;
      var t = e.currIndex;
      e.currIndex = e.nextIndex;
      e.nextIndex = t;
    });
    this.updateBtns();
  },
  updateBtns() {
    this.btnLeftNode.active = this.chooseStageIndex > 1;
    this.btnRightNode.active = this.chooseStageIndex < this.maxStageIndex && this.chooseStageIndex < this.currStageIndex + 2;
  },
  btnCloseBoxReward() {
    GlobalEvent.emit("CLOSE_BOX_REWARD");
  },
  onStartClose() {
    GlobalEvent.off("CURR_STAGE_CHANGED", this.updateCurrStage, this);
    GlobalEvent.off("SHOW_EARLY_UNLOCK", this.OnShowEarlyUnlock, this);
  },
  OnShowEarlyUnlock(stageType,str) {
    // 接收到 stageType 参数
    console.log("接收到 stageType:", stageType);
    console.log("接收到 str:", str);
    this.des.string=str;
    this.mStageType=stageType;
    var adNum = this.onGetGameAdNum(this.mStageType);
    this.adNumLabel.string = "("+adNum+"/2)";
    // 可以根据 stageType 进行不同的处理
    // 例如：
    // if (stageType === "someType") {
    //   // 特殊处理
    // }
    
    this.earlyUnlock.active = true;
  },
  OnHideEarlyUnlock()
  {
    this.earlyUnlock.active = false;
  },
  OnBtnEarlyUnlock() {
      var adNum = this.onGetGameAdNum(this.mStageType);
      this.adNumLabel.string = "("+adNum+"/2)";
      // 需要传递参数给 getExtraReward 方法
      // 根据代码，第一个参数是 t（通常是标识符），第二个参数是回调对象
      
      // 创建一个回调对象
      var callback = {
          fail: () => {
              UiTipMgr.showTip("广告播放失败！");
          },
          success: () => {
              // 广告播放成功，增加次数
              adNum++;
              // 保存新的次数
              cc.sys.localStorage.setItem(this.mStageType, adNum.toString());
              console.log("数量：" + adNum);
              
              // 更新界面显示
              if (this.adNumLabel) {
                  this.adNumLabel.string = "("+adNum+"/2)";
              }
              // // 执行解锁逻辑
              if(adNum>=2)
              {
               this.unlockStageLogic();
              }
          }
      };
      
      // 调用 ExtraRewardMgr.getExtraReward
      // 第一个参数通常是一个标识符，比如关卡类型或事件名称
      ExtraRewardMgr.getExtraReward("early_unlock_" + this.mStageType, callback);
  },

  // 添加解锁逻辑方法
  unlockStageLogic() {
    UiTipMgr.showTip("提前解锁成功！");
    cc.sys.localStorage.setItem(this.mStageType, 'true');
    this.OnHideEarlyUnlock();
  },
  onGetGameAdNum(key) {
    // 查询指定key的数量值
    const value = cc.sys.localStorage.getItem(key);
    // 尝试转换为数字
    const numValue = parseInt(value, 10);
    // 如果转换失败或值不存在，返回0
    return isNaN(numValue) ? 0 : numValue;
  },
  OnBtnLoong()
  {
    console.log("3合一打地龙玩法++++");

    console.log("getCurrStage:"+ StageMgr.getCurrStage());

    if (StageMgr.getCurrStage() <= 4&& this.onGetGameBool("LoongGame")==false) {
      // 监听显示提前解锁的事件
      return GlobalEvent.emit("SHOW_EARLY_UNLOCK", "LoongGame","主线通过第4关后可解锁");
    // return void UiTipMgr.showTip("主线通过第" + t + "关后可解锁");
    }

    this.loongChosePanel.active=true;
  },
  OnCloseLoong()
  {
    this.loongChosePanel.active=false;
  },
  OnLoongChoseItem(event, customEventData)
  {
    console.log("customEventData:", customEventData);
    this.startSubBattle(customEventData);


  },
  onGetGameBool(key) {
    // 查询指定key的布尔值状态
    const currentStatus = cc.sys.localStorage.getItem(key);
    return currentStatus === 'true'; // 直接返回布尔值
  },
  startSubBattle(t) {
    this.startSubBattleDirectly(t);
    // GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
    // var e = "loong";
    // GlobalEvent.emit("SHOW_MASK_ALL");
    // GlobalEvent.emit("BEFORE_GOTO_BATTLE", e, t);
    // Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[e], Define.SUB_LOADING_TYPE[e], function () {
    //   GlobalEvent.emit("HIDE_MASK_ALL");
    //   GlobalEvent.emit("START_BATTLE", e, t);
    // });
  },
  startSubBattleDirectly(t) {
    console.log("t++++"+t);
    var e = this;
    if (!PlatformUtils.isWeb()) {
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
    this.startSubBattle2(t);
  },
  startSubBattle2(t) {
    GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
    var e = "loong";
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", e, t);
    Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[e], Define.SUB_LOADING_TYPE[e], function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", e, t);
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
        e.startSubBattle2(t);
      }
    });
  },

});