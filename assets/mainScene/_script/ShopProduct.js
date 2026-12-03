cc.Class({
  extends: cc.Component,
  properties: {
    bgIcon: cc.Sprite,
    icon: cc.Sprite,
    priceIcon: cc.Sprite,
    priceLabel: cc.Label,
    nameLabel: cc.Label,
    adCountLabel: cc.Label,
    productId: "",
    priceNode: cc.Node,
    freeNode: cc.Node,
    adNode: cc.Node,
    redPoint: cc.Node
  },
  onLoad() {
    this.ShopMgr = Utils.getRootModel("ShopMgr");
    this.ItemMgr = Utils.getRootModel("ItemMgr");
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
  },
  start() {
    "" != this.productId && this.Init(this.productId);
  },
  Init(t) {
    this.productId = t;
    var e = this.ConfigMgr.getShopConfig(t);
    this.config = e;
    if (this.config) {
      this.sellCount = this.ShopMgr.getProductSellCount(t);
      this.onInit();
      this.updateUI();
    }
  },
  onInit() {},
  updateUI() {
    this.updateBg();
    this.updateIcon();
    this.updateName();
    this._updateUI();
  },
  _updateUI() {
    this.updateRedpoint();
    this.updatePriceIcon();
  },
  updateBg() {
    AssetMgr.loadIconTexture(this.bgIcon, this.config.bg);
  },
  updateIcon() {
    AssetMgr.loadIconTexture(this.icon, this.config.icon);
  },
  updateName() {
    this.nameLabel.string = LanguageMgr.getLocalizedString("ShopProduct_" + this.productId);
  },
  updateRedpoint() {},
  updatePriceIcon() {
    var t = this.config.price;
    var e = this.ConfigMgr.parseItem(t);
    this.priceLabel.string = e.quantity;
    var i = this.ConfigMgr.getItemConfig(e.id);
    i && AssetMgr.loadIconTexture(this.priceIcon, i.icon);
  },
  onPurchused(t) {
    this.sellCount = this.ShopMgr.getProductSellCount(this.productId);
    this._updateUI();
    UiMgr.openPanel("ItemsPanel", {
      itemList: t
    });
  },
  onPressedFree() {
    var t = this;
    this.ShopMgr.PurchaseFree(this.productId, {
      success(e) {
        t.onPurchused(e);
      },
      fail(t) {
        Utils.showTip(t);
      }
    });
  },
  onPressedAD() {
    var t = this;
    this.ShopMgr.PurchaseAd(this.productId, {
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
    this.ShopMgr.Purchase(this.productId, {
      success(e) {
        t.onPurchused(e);
      },
      fail(t) {
        Utils.showTip(t);
      }
    });
  }
});