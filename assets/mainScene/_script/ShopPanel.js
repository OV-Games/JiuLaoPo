var $z1NavigationPage = require("NavigationPage");
var $z1TimerLabel = require("TimerLabel");
cc.Class({
  extends: $z1NavigationPage,
  properties: {
    dailyShopRoot: cc.Node,
    dailyProduct: cc.Prefab,
    timerLabel: $z1TimerLabel,
    boxLevel: cc.Label,
    refreshCountLabel: cc.RichText,
    boxProgressBar: cc.ProgressBar,
    boxProgressLabel: cc.Label
  },
  onLoad() {
    this.ShopMgr = Utils.getRootModel("ShopMgr");
    GlobalEvent.on("BOX_OPEN", this.onBoxOpened, this);
    GlobalEvent.on("SHOP_REFRESH", this.onRefreshProducts, this);
  },
  start() {
    this.producrList = [];
    this.timerLabel.startTimer(Utils.getTodayLeftTime());
    this.updateDailyProducts();
    this.updateDailyProductRefreshCount();
    this.updateBoxInfo();
  },
  onBoxOpened() {
    this.updateBoxInfo();
  },
  onRefreshProducts() {
    this.updateDailyProducts();
    this.updateDailyProductRefreshCount();
  },
  updateDailyProducts() {
    var t = this.ShopMgr.getDailyProductList();
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      this.getProduct(e).Init(i.id);
    }
  },
  getProduct(t) {
    if (this.producrList[t]) {
      return this.producrList[t];
    }
    var e = cc.instantiate(this.dailyProduct);
    e.setParent(this.dailyShopRoot);
    var i = e.getComponent("ShopProduct");
    this.producrList.push(i);
    return i;
  },
  updateBoxInfo() {
    var t = this.ShopMgr.getBoxLevelAndExp();
    var e = this.ShopMgr.getBoxLevelExp(t.level);
    this.boxInfo = t;
    this.boxLevel.string = LanguageMgr.getLocalizedString("box_level_str", [t.level + 1]);
    this.boxProgressLabel.string = t.exp + " / " + e;
    this.boxProgressBar.progress = t.exp / e;
  },
  updateDailyProductRefreshCount() {
    this.refreshCountLabel.string = LanguageMgr.getLocalizedString("shop_refresh_count", [this.ShopMgr.getRefreshCount()]);
  },
  btnRefresh() {
    var t = this;
    if (this.ShopMgr.canRefresh()) {
      ExtraRewardMgr.getExtraReward("ShopRefresh", {
        fail() {},
        success() {
          t.ShopMgr.adRefreshDailyProducts();
        }
      });
    } else {
      Utils.showTip(LanguageMgr.getLocalizedString("refresh_count_full"));
    }
  },
  btnBoxTipPanel() {
    this.boxInfo.level;
    var t = this.getBoxRewardsDesc(Define.BOX_REWARD_ID.RARE);
    var e = this.getBoxRewardsDesc(Define.BOX_REWARD_ID.COMMON);
    UiMgr.openPanel("CommonTipPanel", {
      title: LanguageMgr.getLocalizedString("box_title"),
      content: LanguageMgr.getLocalizedString("box_desc", [e, t])
    });
  },
  getBoxRewardsDesc(t) {
    var e = this.ShopMgr.getBoxRewards(t);
    var i = "";
    for (var o = 0; o < e.length; o++) {
      var n = e[o];
      var a = ItemMgr.getItemName(n.id);
      var s = n.quantity;
      i += LanguageMgr.getLocalizedString("box_desc_1", [s, a]);
      i += "<br>";
    }
    return i;
  }
});