var $z1ShopProduct = require("ShopProduct");
var $z1TimerLabel = require("TimerLabel");
cc.Class({
  extends: $z1ShopProduct,
  properties: {
    descLabel: cc.RichText,
    timerLabel: $z1TimerLabel
  },
  onInit() {},
  updateUI() {
    this._super();
    this.updateDesc();
  },
  _updateUI() {
    this._super();
    this.updateRefreshTime();
  },
  updateDesc() {
    this.descLabel.string = "<outline color=black width=2>" + LanguageMgr.getLocalizedString("BoxDesc_" + this.productId) + "</outline>";
  },
  updateRefreshTime() {
    var t = this.ShopMgr.getCommonBoxRefreshTime() - Utils.getCurrentTime();
    this.timerLabel.node.active = t > 0;
    if (t <= 0) {
      this.showPriceNode(true);
    } else {
      this.showPriceNode(false);
      this.timerLabel.startTimer(t + 1, this.updateRefreshTime.bind(this));
    }
  },
  showPriceNode(t) {
    this.freeNode.active = t;
    this.priceNode.active = !t;
  },
  onPressedFree() {
    var t = this;
    this.ShopMgr.openFreeCommonBox(this.productId, {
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
    this.ShopMgr.openCommonBox(this.productId, {
      success(e) {
        t.onPurchused(e);
      },
      fail(t) {
        Utils.showTip(t);
      }
    });
  },
  onPurchused(t) {
    this._super(t);
    GlobalEvent.emit("BOX_OPEN");
  }
});