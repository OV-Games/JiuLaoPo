var $z1ShopCommonBox = require("ShopCommonBox");
cc.Class({
  extends: $z1ShopCommonBox,
  updateRefreshTime() {
    var t = Utils.getTodayLeftTime();
    this.timerLabel.startTimer(t + 1, this.updateRefreshTime.bind(this));
    var e = this.ShopMgr.getRareBoxAdCount();
    this.showPriceNode(e <= 0);
    this.timerLabel.node.active = e > 0;
  },
  showPriceNode(t) {
    this.adNode.active = t;
  },
  onPressedAD() {
    var t = this;
    this.ShopMgr.openRareBoxByAd(this.productId, {
      success(e) {
        t.onPurchused(e);
      },
      fail(t) {
        Utils.showTip(t);
      }
    });
  },
  onPressed() {
    var t = this;
    this.ShopMgr.openRareBox(this.productId, {
      success(e) {
        t.onPurchused(e);
      },
      fail(t) {
        Utils.showTip(t);
      }
    });
  }
});