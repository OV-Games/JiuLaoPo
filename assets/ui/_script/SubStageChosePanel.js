var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  itemList: null,
  stageType: null,
  properties: {
    itemPrefab: cc.Prefab,
    itemPanel: cc.Node
  },
  onInit(t) {
    this.stageType = t.stageType;
    var e = t.stageCount;
    var i = t.currIndex;
    this.itemList = this.itemList || [];
    for (var n = 0; n < e; n++) {
      if (!this.itemList[n]) {
        var o = cc.instantiate(this.itemPrefab);
        o.parent = this.itemPanel;
        this.itemList[n] = o.getComponent("SubStageChoseItem");
      }
      this.itemList[n].node.active = true;
      this.itemList[n].init(n, n > i, this.onChoseItem.bind(this));
    }
    if (this.itemList.length > e) {
      for (var a = e; a < this.itemList.length; a++) {
        this.itemList[a].node.active = false;
      }
    }
  },
  onChoseItem(t) {
    var e = this;
    // if (!PlatformUtils.isWeb()) {
      if (true) {
      var i = Utils.getCurrentTime();
      var n = 1800 - (i - StageMgr[this.stageType + "_battle_time"]);
      if (n > 0) {
        var o = Math.ceil(n / 60);
        return void UiMgr.openPanel("VideoConfirmPanel", {
          title: "提示",
          isBattleAd: true,
          content: "战斗准备中，<color=#D41111>" + o + "</color>分钟后开启。\n是否观看视频直接进入？",
          confirmText: "进入",
          zIndex: this.node.zIndex + 1,
          confirmCallback() {
            e.watchVideoToStartSubBattle(t);
          }
        });
      }
      StageMgr[this.stageType + "_battle_time"] = i;
    }
    this.startSubBattle(t);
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
    console.log(e+"----"+t);
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", e, t);
    Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[e], Define.SUB_LOADING_TYPE[e], function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", e, t);
    });
  }
});