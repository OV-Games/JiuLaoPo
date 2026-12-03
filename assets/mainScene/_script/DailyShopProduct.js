var $z1ShopCommonProduct = require("ShopCommonProduct");
cc.Class({
  extends: $z1ShopCommonProduct,
  properties: {
    discountNode: cc.Node,
    discountLabel: cc.Label
  },
  onInit() {
    this.productData = this.ShopMgr.getDailyProduct(this.productId);
  },
  updateUI() {
    this._super();
    this.updateDisCount();
  },
  updateDisCount() {
    var t = this.productData.discount;
    if (!t || t >= 100) {
      this.discountNode.active = false;
    } else {
      this.discountNode.active = true;
      var e = t / 10;
      this.discountLabel.string = LanguageMgr.getLocalizedString("discount_str", [e]);
    }
  },
  updatePrice(t) {
    var e = this.productData.discount;
    this.priceLabel.string = Math.floor(t.quantity * e / 100);
  },
  updateRedpoint() {
    this.redPoint && (this.redPoint.active = this.ShopMgr.canPurchaseFreeItem(this.productId));
  }
});