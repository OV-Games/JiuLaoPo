cc.Class({
  extends: cc.Component,
  isDirty: null,
  dataModule: null,
  properties: {
    redPoint: cc.Node,
    isRight: cc.Boolean
  },
  onStageChange(t) {
    this.stageIndex = t;
    this.updateRedPointCount();
  },
  start() {
    this.updateRedPointCount();
  },
  updateRedPointCount() {
    var t;
    var e;
    if (this.isRight) {
      t = this.stageIndex + 1;
      e = this.maxStageIndex;
    } else {
      t = 1;
      e = this.stageIndex - 1;
    }
    var i = this.StageMgr.getStageRewardCount(t, e);
    this.redPoint.active = i > 0;
  }
});