var $z1ShopProduct = require("ShopProduct");
cc.Class({
  extends: $z1ShopProduct,
  properties: {
    sellOutNode: cc.Node,
    iconNode: cc.Node
  },
  _updateUI() {
    this._super();
    this.updateSellOutNode();
  },
  updateSellOutNode() {
    var t = this.config.limit && this.sellCount >= this.config.limit;
    this.sellOutNode.active = t;
    this.priceNode.active = this.priceNode.active && !t;
    this.freeNode.active = this.freeNode.active && !t;
    this.adNode.active = this.adNode.active && !t;
  },
  updatePriceIcon() {
    if (this.config.free > this.sellCount) {
      this.showPriceNode(true);
    } else {
      var t = this.config.price;
      var e = this.ConfigMgr.parseItem(t);
      if ("ad" != e.id) {
        this.showPriceNode(false);
        this.updatePrice(e);
        var i = this.ConfigMgr.getItemConfig(e.id);
        i && AssetMgr.loadIconTexture(this.priceIcon, i.icon);
      } else {
        this.showPriceNode(false, true);
      }
    }
  },
  updatePrice(t) {
    this.priceLabel.string = t.quantity;
  },
  showPriceNode(t, e) {
    this.freeNode.active = t;
    this.adNode.active = e;
    this.priceNode.active = !(t || e);
    if (e && this.config.limit && this.adCountLabel) {
      var i = Math.max(0, this.config.limit - this.ShopMgr.getProductSellCount(this.productId));
      if (this.config.limit > 1) {
        this.adCountLabel.string = "免费(" + i + ")";
      } else {
        this.adCountLabel.string = "免费";
      }
    }
  },
  updateIcon() {
    var t = this;
    var e = this.config.item;
    var i = this.ConfigMgr.parseItem(e);
    if (this.itemIcon) {
      this.itemIcon.getComponent("ItemIcon").init(i);
    } else {
      this.ItemMgr.generateItemIcon(i, null, function (e) {
        e.setParent(t.iconNode);
        t.itemIcon = e;
      });
    }
  }
});