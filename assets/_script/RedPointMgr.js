cc.Class({
  extends: cc.Component,
  redPointCallbacks: null,
  redPointUpdateCallbacks: null,
  Activities: null,
  PlatformUtils: null,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window.RedPointMgr = this;
    this.redPointCallbacks = {};
    this.redPointUpdateCallbacks = {};
    this.Activities = Utils.getRootModel("Activities");
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.ShopMgr = Utils.getRootModel("ShopMgr");
    this.registRedPointPath("Adventure/Sidebar", this.getSidebarCount.bind(this));
    this.registRedPointPath("Adventure/Desktop", this.getDeskTopCount.bind(this));
    this.registRedPointPath("Adventure/StageReward", this.getStageRewardCount.bind(this));
    this.registRedPointPath("Card/Upgrade", this.getCanUpgradeCount.bind(this));
    this.registRedPointPath("Shop/FreeCoin", this.getShopFreeCoin.bind(this));
    this.registRedPointPath("Shop/FreeBox", this.getShopFreeBox.bind(this));
    this.registRedPointPath("Shop/FreeGem", this.getShopFreeGem.bind(this));
  },
  registRedPointPath(t, e) {
    var i = t.split("/");
    var n = this.redPointCallbacks;
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      n[o] || (n[o] = {});
      if (r == i.length - 1) {
        n[o].callback = e;
      } else {
        n = n[o];
      }
    }
  },
  registRedPointUpdateCallback(t, e) {
    this.redPointUpdateCallbacks[t] = e;
  },
  onRedPointUpdate(t) {
    var e = t.lastIndexOf("/");
    if (e >= 0) {
      var i = t.substring(0, e);
      var n = this.redPointUpdateCallbacks[i];
      n && n();
    }
  },
  getRedPointCount(t) {
    if (Utils.isStringNull(t)) {
      return 0;
    }
    var e = t.split("/");
    var i = {
      count: 0
    };
    var n = this.redPointCallbacks;
    for (var r = 0; r < e.length; r++) {
      var o = e[r];
      if (!n[o]) {
        return 0;
      }
      n = n[o];
    }
    this.getCount(n, i);
    return i.count;
  },
  getCount(t, e) {
    t.callback && (e.count += t.callback());
    for (var i in t) {
      if ("callback" !== i) {
        var n = t[i];
        this.getCount(n, e);
      }
    }
  },
  getSidebarCount() {
    if (!this.Activities.isSidebarRewarded() && this.PlatformUtils.isFromSideBar()) {
      return 1;
    } else {
      return 0;
    }
  },
  getDeskTopCount() {
    if (!this.Activities.isDeskTopRewarded() && this.PlatformUtils.isFromDisplayIcon()) {
      return 1;
    } else {
      return 0;
    }
  },
  getStageRewardCount() {
    return this.StageMgr.getStageRewardCount();
  },
  getCanUpgradeCount() {
    return this.CardMgr.getCanUpgradeCount();
  },
  getShopFreeCoin() {
    if (this.ShopMgr.canPurchaseFreeItem(Define.FREE_COIN)) {
      return 1;
    } else {
      return 0;
    }
  },
  getShopFreeGem() {
    if (this.ShopMgr.canPurchaseFreeItem(Define.FREE_GEM)) {
      return 1;
    } else {
      return 0;
    }
  },
  getShopFreeBox() {
    return this.ShopMgr.getCommonBoxRefreshTime() - Utils.getCurrentTime() <= 0;
  }
});