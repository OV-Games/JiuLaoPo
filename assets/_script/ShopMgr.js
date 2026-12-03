var $z1DataModule = require("DataModule");
var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: $z1DataModule,
  properties: {
    battle_card_list: [],
    rest_card_list: [],
    unlock_card_list: [],
    uiPool: $z1ObjPool
  },
  onLoad() {
    this._super();
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
  },
  initDataKey() {
    this._super();
    this.addDataKey("brt");
    this.addDataKey("dl");
    this.addDataKey("b_ad");
    this.addDataKey("drc_ad");
    this.addDataKey("bi");
    this.addDataKey("cc");
    this.addDataKey("rc");
    this.addDataKey("sl");
  },
  initData() {
    this._super();
    this.setDataByKey("dl", []);
    this.setDataByKey("b_ad", 0);
    this.setDataByKey("drc_ad", 0);
    this.setDataByKey("brt", 0);
    this.setDataByKey("bi", 0);
    this.setDataByKey("cc", 0);
    this.setDataByKey("rc", 0);
    this.setDataByKey("sl", {});
    this.autoRefreshDailyProducts();
  },
  onDataLoaded() {},
  onDailyReset() {
    this.autoRefreshDailyProducts();
    this.setDataByKey("b_ad", 0);
    this.setDataByKey("drc_ad", 0);
    this.setDataByKey("sl", {});
    this.save();
  },
  autoRefreshDailyProducts() {
    var t = this.getRandomProductPool();
    var e = this.getDailyRandomProducts(t);
    this.setDataByKey("dl", e);
  },
  canRefresh() {
    var t = this.getDataByKey("drc_ad", 0);
    return Define.DAILY_SHOP_REFRESH_COUNT > t;
  },
  adRefreshDailyProducts() {
    var t = this.getDataByKey("dl", []);
    var e = this.getDataByKey("sl", {});
    for (var i = t.length - 1; i > 2; i--) {
      delete e[t[i].id];
    }
    t.splice(3, 5);
    this.setDataByKey("sl", e);
    var n = this.getRandomProductPoolByAD();
    var r = this.getDailyRandomProducts(n);
    t.push.apply(t, r);
    this.setDataByKey("dl", t);
    this.setDataByKey("drc_ad", this.getDataByKey("drc_ad", 0) + 1);
    this.save();
    GlobalEvent.emit("SHOP_REFRESH");
  },
  getRefreshCount() {
    var t = Define.DAILY_SHOP_REFRESH_COUNT - this.getDataByKey("drc_ad", 0);
    return Math.max(0, t);
  },
  getDailyRandomProducts(t) {
    var e = [];
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      this.addRandomItem(n, e);
    }
    return e;
  },
  getRandomProductPool() {
    var t = this.ConfigMgr.getShopProductPool();
    var e = t.fixed || [];
    var i = t.gem || [];
    var n = t.coin || [];
    var r = Utils.getRandomListWithWeight(e, 3, function (t, e) {
      return t[e];
    });
    var o = Utils.getRandomListWithWeight(i, 3, function (t, e) {
      return t[e].id;
    });
    var a = Utils.getRandomListWithWeight(n, 2, function (t, e) {
      return t[e].id;
    });
    r.push.apply(r, a);
    r.push.apply(r, o);
    return r;
  },
  getRandomProductPoolByAD() {
    var t = this.ConfigMgr.getShopProductPool();
    var e = t.gem || [];
    var i = t.coin || [];
    var n = [];
    var r = Utils.getRandomListWithWeight(e, 3, function (t, e) {
      return t[e].id;
    });
    var o = Utils.getRandomListWithWeight(i, 2, function (t, e) {
      return t[e].id;
    });
    n.push.apply(n, o);
    n.push.apply(n, r);
    return n;
  },
  getRandomProduct(t) {
    var e = this.ConfigMgr.getShopPoolWeightDic()[t];
    if (e) {
      var i;
      var n = e.maxWeight;
      var r = e.itemWeightList;
      var o = Utils.random(1, n);
      for (var a = 0; a < r.length; a++) {
        var s = r[a];
        if (o <= s.weight) {
          i = s.id;
          break;
        }
      }
      return i;
    }
  },
  addRandomItem(t, e) {
    var i = this.getRandomProduct(t);
    if (Utils.isStringNull(i)) {
      return 0;
    }
    var n = this.ConfigMgr.getShopConfig(i);
    if (!n) {
      return 0;
    }
    var r = this.getRandomDiscount(n);
    e.push({
      id: i,
      discount: r
    });
    return 1;
  },
  getRandomDiscount(t) {
    if (!t.price || t.price.startsWith("ad")) {
      return 100;
    }
    var e = Utils.getRandomIndexByWeight(Define.SHOP_PRODUCT_DISCOUNT_RATE);
    return Define.SHOP_PRODUCT_DISCOUNT_RATE[e].discount;
  },
  getDailyProductList() {
    return this.getDataByKey("dl", []);
  },
  getDailyProduct(t) {
    var e;
    var i = this.getDailyProductList();
    for (var n in i) {
      var r = i[n];
      r.id == t && (e = r);
    }
    return e;
  },
  getProductSellCount(t) {
    return this.getDataByKey("sl", {})[t] || 0;
  },
  addProductSellCount(t) {
    var e = this.getDataByKey("sl", {});
    var i = e[t] || 0;
    e[t] = i + 1;
    this.save();
  },
  addCommonBoxCount() {
    var t = this.getDataByKey("cc", 0);
    this.setDataByKey("cc", t + 1);
    this.save();
  },
  addRareBoxCount() {
    var t = this.getDataByKey("rc", 0);
    this.setDataByKey("rc", t + 1);
    this.save();
  },
  getCommonBoxRefreshTime() {
    return this.getDataByKey("brt", 0) + Define.COMMON_BOX_REFRESH_INTERVAL;
  },
  getRareBoxAdCount() {
    return this.getDataByKey("b_ad", 0);
  },
  PurchaseFree(t, e) {
    var i = this.ConfigMgr.getShopConfig(t);
    if (i) {
      if (i.free) {
        var n = this.getProductSellCount(t);
        if (i.free <= n) {
          e && e.fail && e.fail("商品免费次数已达上限" + t);
        } else {
          var r = i.item;
          var o = this.ConfigMgr.parseItemList(r);
          var a = ItemMgr.addItems(o);
          this.addProductSellCount(t);
          GlobalEvent.emit("PURCHASE_FREE_ITEM");
          e && e.success && e.success(a);
        }
      } else {
        e && e.fail && e.fail("商品配置" + t + "不为免费");
      }
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  PurchaseAd(t, e) {
    var i = this;
    var n = this.ConfigMgr.getShopConfig(t);
    if (n) {
      var r = this.getProductSellCount(t);
      if (n.limit && n.limit <= r) {
        e && e.fail && e.fail("商品购买次数已达上限" + t);
      } else {
        var o = n.price;
        if ("ad" == this.ConfigMgr.parseItem(o).id) {
          var a = "Shop_" + n.pool;
          cc.log(a);
          ExtraRewardMgr.getExtraReward(a, {
            fail() {},
            success() {
              var r = n.item;
              var o = i.ConfigMgr.parseItemList(r);
              var a = ItemMgr.addItems(o);
              i.addProductSellCount(t);
              e && e.success && e.success(a);
            }
          });
        } else {
          e && e.fail && e.fail("商品配置" + t + "不为广告");
        }
      }
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  Purchase(t, e) {
    var i = this;
    var n = this.ConfigMgr.getShopConfig(t);
    if (n) {
      var r = this.getProductSellCount(t);
      if (n.limit && n.limit <= r) {
        e && e.fail && e.fail("商品购买次数已达上限" + t);
      } else {
        var o = n.price;
        var a = this.ConfigMgr.parseItem(o);
        var s = this.getDailyProduct(t);
        s && (a.quantity = Math.floor(a.quantity * s.discount / 100));
        ItemMgr.deductItems([a], {
          success() {
            var r = n.item;
            var o = i.ConfigMgr.parseItemList(r);
            var a = ItemMgr.addItems(o);
            i.addProductSellCount(t);
            e && e.success && e.success(a);
          },
          fail: e && e.fail
        });
      }
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  openFreeCommonBox(t, e) {
    if (this.ConfigMgr.getShopConfig(t)) {
      var i = this.getCommonBoxRefreshTime();
      if (i > Utils.getCurrentTime()) {
        e && e.fail && e.fail("还未到刷新时间" + t + "，下次刷新时间：" + (i - Utils.getCurrentTime()));
      } else {
        var n = this.getBoxRewards(Define.BOX_REWARD_ID.COMMON);
        var r = ItemMgr.addItems(n);
        this.setDataByKey("brt", Utils.getCurrentTime());
        this.addProductSellCount(t);
        this.addCommonBoxCount();
        this.addBoxExp(Define.COMMON_BOX_EXP);
        GlobalEvent.emit("OPEN_FREE_BOX");
        e && e.success && e.success(r);
      }
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  openCommonBox(t, e) {
    var i = this;
    var n = this.ConfigMgr.getShopConfig(t);
    if (n) {
      var r = n.price;
      var o = this.ConfigMgr.parseItem(r);
      ItemMgr.deductItems([o], {
        success() {
          var n = i.getBoxRewards(Define.BOX_REWARD_ID.COMMON);
          var r = ItemMgr.addItems(n);
          i.addProductSellCount(t);
          i.addCommonBoxCount();
          i.addBoxExp(Define.COMMON_BOX_EXP);
          e && e.success && e.success(r);
        },
        fail: e && e.fail
      });
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  openRareBoxByAd(t, e) {
    var i = this;
    if (this.ConfigMgr.getShopConfig(t)) {
      if (this.getDataByKey("b_ad", 1)) {
        e && e.fail && e.fail("还未到刷新时间" + t + "，下次刷新时间：" + Utils.getTodayLeftTime());
      } else {
        var n = "ShopBox_" + t;
        cc.log(n);
        ExtraRewardMgr.getExtraReward(n, {
          fail() {},
          success() {
            var n = i.getBoxRewards(Define.BOX_REWARD_ID.RARE);
            var r = ItemMgr.addItems(n);
            i.setDataByKey("b_ad", 1);
            i.addProductSellCount(t);
            i.addRareBoxCount();
            i.addBoxExp(Define.RARE_BOX_EXP);
            e && e.success && e.success(r);
          }
        });
      }
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  openRareBox(t, e) {
    var i = this;
    var n = this.ConfigMgr.getShopConfig(t);
    if (n) {
      var r = n.price;
      var o = this.ConfigMgr.parseItem(r);
      ItemMgr.deductItems([o], {
        success() {
          var n = i.getBoxRewards(Define.BOX_REWARD_ID.RARE);
          var r = ItemMgr.addItems(n);
          i.addProductSellCount(t);
          i.addCommonBoxCount();
          i.addBoxExp(Define.RARE_BOX_EXP);
          e && e.success && e.success(r);
        },
        fail: e && e.fail
      });
    } else {
      e && e.fail && e.fail("缺少商品配置" + t);
    }
  },
  getBoxRewards(t) {
    var e = this.getBoxLevelAndExp();
    var i = this.ConfigMgr.getBoxLevelConfig(e.level);
    if (!i) {
      return [];
    }
    var n = i[t];
    return this.ConfigMgr.parseItemList(n);
  },
  getBoxLevelExp(t) {
    var e = this.ConfigMgr.getBoxLevelConfig(t);
    if (e) {
      return e.exp;
    } else {
      return 99999999;
    }
  },
  getBoxLevelAndExp() {
    var t = this.getDataByKey("bi", 0);
    return {
      level: 1023 & t,
      exp: t >> 10
    };
  },
  addBoxExp(t) {
    var e = this.getBoxLevelAndExp();
    e.exp += t;
    var i = this.getBoxLevelExp(e.level);
    if (e.exp >= i) {
      e.exp -= i;
      e.level += 1;
    }
    var n = e.exp << 10 | e.level;
    this.setDataByKey("bi", n, true);
  },
  canPurchaseFreeItem(t) {
    var e = this.ConfigMgr.getShopConfig(t);
    if (!e) {
      return false;
    }
    if (!e.free) {
      return false;
    }
    var i = this.getProductSellCount(t);
    return !(e.free <= i);
  }
});