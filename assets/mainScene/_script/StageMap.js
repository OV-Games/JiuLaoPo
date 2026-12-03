var $z1StageRewardsGroup = require("StageRewardsGroup");
cc.Class({
  extends: cc.Component,
  properties: {
    map: cc.Sprite,
    maskNode: cc.Node,
    unlockLabel: cc.Label,
    stageRewardGroup: $z1StageRewardsGroup,
    stageNameLabel: cc.Label,
    chapterLabel: cc.Label,
    roomRecordLabel: cc.Label,
    energyCostLabel: cc.Label,
    energyCostLabel1: cc.Label,
    sweepCountLabel: cc.Label,
    heroNodes: [cc.Node],
    monsterNodes: [cc.Node],
    btnSweep: cc.Node,
    btnBattle: cc.Node,
    sweepAdNode: cc.Node,
    sweepAdCountLabel: cc.Label,
    sweepNode: cc.Node
  },
  onLoad() {
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.heroList = [];
    this.monsterList = [];
    GlobalEvent.on("CARD_SET_BATTLE", this.UpdateHeros, this);
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.UpdateHeros, this);
    GlobalEvent.on("STAGE_SWEEP_CHANGED", this.UpdateSweepNode, this);
  },
  Init(t, e) {
    this.currStageIndex = t;
    this.stageIndex = e;
    this.UpdateStageInfo();
    this.UpdateHeros();
    this.UpdateMonsters();
    this.updateMap();
    this.updateBtns();
    this.UpdateSweepNode();
  },
  UpdateStageInfo() {
    this.stageConfig = this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, this.stageIndex);
    this.chapterLabel.string = LanguageMgr.getLocalizedString("chapter_title", [this.stageIndex]);
    this.stageNameLabel.string = LanguageMgr.getLocalizedString("stage_" + this.stageIndex);
    this.roomRecordLabel.string = this.StageMgr.getStageMaxRecordStr(this.stageIndex);
    this.energyCostLabel.string = this.stageConfig.costEnergy;
    this.energyCostLabel1.string = this.stageConfig.costEnergy;
  },
  updateMap() {
    AssetMgr.loadIconTexture(this.map, "stageBG/" + this.stageConfig.bg);
    this.maskNode.active = this.stageIndex > this.currStageIndex;
    this.unlockLabel.string = LanguageMgr.getLocalizedString("unlock_map_tip", [this.stageIndex - 1]);
  },
  UpdateHeros() {
    this.RemoveHeros();
    if (AssetMgr.isBundleLoaded(Define.BUNDLE.SPINE)) {
      var t = this.CardMgr.battle_card_list;
      for (var e = 0; e < t.length; e++) {
        var i = t[e];
        var o = this.ConfigMgr.getCardConfig(i);
        if (o) {
          var n = o.level1;
          this.loadRoleSpine(n, this.heroList, this.heroNodes[e]);
        }
      }
    }
  },
  UpdateMonsters() {
    this.RemoveMonsters();
    if (AssetMgr.isBundleLoaded(Define.BUNDLE.SPINE)) {
      var t = this.ConfigMgr.parseStrList(this.stageConfig.monster);
      for (var e = 0; e < t.length; e++) {
        var i = t[e];
        this.loadRoleSpine(i, this.monsterList, this.monsterNodes[e]);
      }
    }
  },
  UpdateSweepNode() {
    var t = this.StageMgr.getLeftSweepCount();
    var e = this.StageMgr.getLeftAdSweepCount();
    var i = t <= 0;
    this.sweepCountLabel.node.active = !i;
    this.sweepAdNode.active = i;
    this.sweepNode.active = !i;
    this.sweepAdCountLabel.string = "扫荡(" + e + ")";
    this.sweepCountLabel.string = LanguageMgr.getLocalizedString("sweep_left_count", [t]);
  },
  loadRoleSpine(t, e, i) {
    if (i) {
      var o = this.ConfigMgr.getCharacterConfig(t);
      o && o.spine && o.skin && this.StageMgr.uiPool.getObj("Role", function (t) {
        t.parent = i;
        var n = t.getComponent("sp.Skeleton");
        e.push(n.node);
        n && AssetMgr.loadSpine(n, o.spine, function (t) {
          if (t) {
            cc.error("未找到皮肤数据", t);
          } else {
            n.node.setScale(o.showScale || .75);
            n.setAnimation(0, o.idleAnim, true);
            n.setSkin(o.skin);
          }
        });
      });
    }
  },
  RemoveHeros() {
    for (var t = 0; t < this.heroList.length; t++) {
      var e = this.heroList[t];
      this.StageMgr.uiPool.putObj("Role", e);
    }
    this.heroList.length = 0;
  },
  RemoveMonsters() {
    for (var t = 0; t < this.monsterList.length; t++) {
      var e = this.monsterList[t];
      this.StageMgr.uiPool.putObj("Role", e);
    }
    this.monsterList.length = 0;
  },
  startMove(t, e, i) {
    var o = this;
    this.isMoveing = true;
    cc.tween(this.node).set({
      position: t
    }).to(.2, {
      position: e
    }, {
      easing: "quadInOut"
    }).call(function () {
      o.isMoveing = false;
      i && i();
    }).start();
  },
  updateBtns() {
    this.btnSweep.active = this.stageIndex < this.currStageIndex;
    this.btnBattle.active = this.stageIndex <= this.currStageIndex;
  },
  onPressedStartBattle() {
    if (this.CardMgr.IsFull()) {
      if (this.stageIndex < 0 || this.stageIndex > this.currStageIndex) {
        var t = LanguageMgr.getLocalizedString("unlock_chapter_tip", [this.stageIndex - 1]);
        Utils.showTip(t);
      } else {
        this.StageMgr.gotoStage(this.stageIndex, Define.STAGE_TYPE.MAIN);
      }
    } else {
      var e = LanguageMgr.getLocalizedString("card_not_full");
      Utils.showTip(e);
    }
  },
  onDestroy() {
    GlobalEvent.off("CARD_SET_BATTLE", this.UpdateHeros, this);
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.UpdateHeros, this);
  },
  btnSweepStage() {
    this.StageMgr.sweepStage(Define.STAGE_TYPE.MAIN, this.stageIndex);
  }
});