cc.Class({
  extends: cc.Component,
  poolIndex: null,
  waitChooseCount: null,
  properties: {},
  onLoad() {
    window.BattleTcoMgr = this;
  },
  init() {
    this.poolIndex = 0;
    this.waitChooseCount = 0;
  },
  addExp(t) {
    this.waitChooseCount += t;
  },
  update() {
    BattleMgr.isPause || this.checkTco();
  },
  checkTco() {
    if (!(this.waitChooseCount <= 0)) {
      this.waitChooseCount--;
      this.startTco();
    }
  },
  startTco() {
    var t = this.getGroupId();
    var e = ConfigMgr.getPropertyBoardGroupConfig(t);
    if (e) {
      var i = [];
      i.push(this.getRandomPropertyBoard(e.leftPool));
      i.push(this.getRandomPropertyBoard(e.rightPool));
      i.push(this.getRandomPropertyBoard(e.midPool));
      BattleMgr.addPauseLock();
      UiMgr.openPanel("SubTcoPanel", {
        options: i,
        closeCallback() {
          BattleMgr.releasePauseLock();
        }
      });
    }
  },
  getGroupId() {
    this.poolIndex++;
    return BattleMgr.stageType + "_tco_" + this.poolIndex;
  },
  getRandomPropertyBoard(t) {
    if (!Utils.isStringNull(t)) {
      var e = t.split("|");
      if (1 == e.length) {
        return e[0];
      } else {
        return e[Utils.random(0, e.length - 1)];
      }
    }
  },
  getBuffList() {
    return [];
  },
  onDestroy() {
    window.BattleTcoMgr = null;
  }
});