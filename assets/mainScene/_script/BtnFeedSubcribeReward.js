cc.Class({
  extends: cc.Component,
  PlatformUtils: null,
  properties: {},
  onLoad() {
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
  },
  start() {
    this.updateState();
  },
  updateState() {
    var t = this;
    this.node.active = false;
    if (this.PlatformUtils.isSupportFeedSubcribe()) {
      console.log("Activities.subcribe_rewarded", Activities.subcribe_rewarded);
      if (Activities.subcribe_rewarded) {
        return;
      }
      this.PlatformUtils.checkFeedSubcribe("energy", function (e) {
        e || (t.node.active = true);
      });
    }
  },
  onPressed() {
    var t = this;
    this.PlatformUtils.checkFeedSubcribe("energy", function (e) {
      if (e) {
        t.claimFeedSubcribeReward();
      } else {
        t.PlatformUtils.feedSubcribe("energy", function (e) {
          if (e) {
            t.node.active = false;
            t.claimFeedSubcribeReward();
          }
        });
      }
    });
  },
  claimFeedSubcribeReward() {
    if (1 !== Activities.subcribe_rewarded) {
      Activities.subcribe_rewarded = 1;
      var t = ItemMgr.addItems(Define.FEED_SUBSCRIBE_REWARD);
      UiMgr.openPanel("ItemsPanel", {
        itemList: t
      });
    }
  }
});