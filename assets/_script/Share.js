cc.Class({
  extends: cc.Component,
  testShare: null,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window[this.node.name] = this;
  },
  start() {},
  init() {},
  isSupportShare() {
    return false;
  },
  isShareReward() {
    return false;
  },
  share(t, e) {
    if (e.success) {
      e.success();
    } else {
      e.fail && e.fail();
    }
  }
});