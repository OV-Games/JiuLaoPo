require("CardGridGroup");
require("StageRewardBox");
cc.Class({
  extends: cc.Component,
  stageIndex: null,
  properties: {
    boxRoot: cc.Layout,
    opacity: .2,
    rewardBox: cc.Prefab,
    rewardGrid: cc.Prefab
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.boxList = [];
    this.gridList = [];
    GlobalEvent.on("ON_CLAIMED_STAGE_REWARD", this.onCliamedStageReward, this);
    GlobalEvent.on("CURR_STAGE_CHANGED", this.onStageRecordChange, this);
  },
  Init() {
    this.updateGroup();
  },
  updateGroup() {
    var t = this.StageMgr.findNextStageReward(this.stageIndex);
    if (t) {
      this.stageIndex = t.stageIndex;
      this.rewardIndex = t.rewardIndex;
      this.updateUI();
    }
  },
  updateUI() {
    this.hideContent();
    this.addLeftGrid();
    this.updateRewardBoxs(this.stageIndex, this.rewardIndex);
    if (this.rewardIndex > 0) {
      this.addOffsetGrid();
      this.updateRewardBoxs(this.stageIndex + 1, 0, this.rewardIndex);
    }
    this.addRightGrid();
    this.boxRoot.updateLayout();
    var t = this.boxRoot.node.getComponent("cc.Widget");
    t && t.updateAlignment();
  },
  updateRewardBoxs(t, e, i) {
    var o = this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, t);
    var n = this.ConfigMgr.parseIntList(o.rewardWaves);
    var a = this.StageMgr.getStageMaxRecord(t);
    e || (e = 0);
    i || (i = n.length);
    if (n.length > 0) {
      for (var s = e; s < i; s++) {
        var r = cc.instantiate(this.rewardBox);
        r.parent = this.boxRoot.node;
        this.boxList.push(r);
        var c = r.getComponent("StageRewardBox");
        var h = o["reward" + (s + 1)];
        var l = this.ConfigMgr.parseItemList(h);
        c.Init(t, n[s], a, s, l);
        s < i - 1 && this.addOffsetGrid();
      }
    }
  },
  LoadRewardBox() {
    var t = this;
    this.StageMgr.uiPool.getObj("StageRewardBox", function (e) {
      t.StageRewardBox = e;
    });
  },
  addLeftGrid() {
    for (var t = 1; t <= 3; t++) {
      this.addGrid(255 * this.opacity * t);
    }
  },
  addRightGrid() {
    for (var t = 3; t > 0; t--) {
      this.addGrid(255 * this.opacity * t);
    }
  },
  addOffsetGrid() {
    for (var t = 0; t < 3; t++) {
      this.addGrid(765 * this.opacity);
    }
  },
  addGrid(t) {
    var e = cc.instantiate(this.rewardGrid);
    e.parent = this.boxRoot.node;
    e.opacity = t;
    this.gridList.push(e);
  },
  hideContent() {
    this.hideBoxs();
    this.hideGrids();
  },
  hideBoxs() {
    for (var t in this.boxList) {
      var e = this.boxList[t];
      this.StageMgr.uiPool.putObj("StageRewardBox", e);
    }
    this.boxList.length = 0;
  },
  hideGrids() {
    for (var t in this.gridList) {
      var e = this.gridList[t];
      this.StageMgr.uiPool.putObj("RewardGrid", e);
    }
    this.gridList.length = 0;
  },
  onCliamedStageReward() {
    this.updateGroup();
  },
  onStageRecordChange() {
    this.updateGroup();
  },
  onDestroy() {
    GlobalEvent.off("ON_CLAIMED_STAGE_REWARD", this.onCliamedStageReward, this);
    GlobalEvent.off("CURR_STAGE_CHANGED", this.onStageRecordChange, this);
  }
});