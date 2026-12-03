var $z1BattleShopCardList = require("BattleShopCardList");
var $z1BattleShopRandomMgr = require("BattleShopRandomMgr");
cc.Class({
  extends: cc.Component,
  coinRefreshTimes: null,
  videoRefreshTimes: null,
  videoGridTimes: null,
  videoCoinTimes: null,
  videoRefreshTimesLimit: null,
  videoGridTimesLimit: null,
  videoCoinTimesLimit: null,
  properties: {
    shopRandomMgr: $z1BattleShopRandomMgr,
    cardListPanel: $z1BattleShopCardList,
    shopBtnPanel: cc.Node,
    coinRefreshLabel: cc.Label,
    btnVideoRefresh: cc.Node,
    btnVideoGrid: cc.Node,
    videoGridLabel: cc.Label,
    btnPause: cc.Sprite
  },
  onLoad() {
    this.CardMgr = Utils.getRootModel("CardMgr");
    GlobalEvent.on("BATTLE_COIN_UPDATE", this.updateCoinRefreshLabel, this);
    window.BattleShopMgr = this;
  },
  init(t, e) {
    this.videoRefreshTimesLimit = e.videoRefreshTimesLimit || Define.BATTLE_SHOP_VIDEO_REFRESH_TIMES_LIMIT;
    this.videoGridTimesLimit = e.videoGridTimesLimit || Define.BATTLE_SHOP_VIDEO_GET_GRID_TIMES_LIMIT;
    this.videoCoinTimesLimit = e.videoCoinTimesLimit || Define.BATTLE_SHOP_VIDEO_GET_COIN_TIMES_LIMIT;
    if (t) {
      this.coinRefreshTimes = t.coinRefreshTimes || 0;
      this.videoRefreshTimes = t.videoRefreshTimes || 0;
      this.videoGridTimes = t.videoGridTimes || 0;
      this.videoCoinTimes = t.videoCoinTimes || 0;
      this.shopRandomMgr.init(t.randomData);
    } else {
      this.coinRefreshTimes = 0;
      this.videoRefreshTimes = 0;
      this.videoGridTimes = 0;
      this.videoCoinTimes = 0;
      this.shopRandomMgr.init();
      this.firstRefresh();
    }
    this.updateCoinRefreshLabel();
    this.updateVideoRefreshBtn();
    this.updateVideoGridBtn();
    this.updatePuaseBtn(false);
    this.showShopBtns();
  },
  updateVideoRefreshBtn() {
    if (this.videoRefreshTimes >= this.videoRefreshTimesLimit) {
      this.btnVideoRefresh.active = false;
    } else {
      this.btnVideoRefresh.active = true;
    }
  },
  updateVideoGridBtn() {
    if (GuideMgr.isGuideBattleOver()) {
      if (this.videoGridTimes >= this.videoGridTimesLimit) {
        this.btnVideoGrid.active = false;
      } else {
        this.btnVideoGrid.active = true;
        this.videoGridLabel.string = "(" + (this.videoGridTimesLimit - this.videoGridTimes) + ")";
      }
    } else {
      this.btnVideoGrid.active = false;
    }
  },
  onStartNewWave() {
    this.coinRefreshTimes = 0;
    this.videoRefreshTimes = 0;
    this.videoCoinTimes = 0;
    this.refreshByCoin(true);
    this.updateVideoRefreshBtn();
    this.updatePuaseBtn(false);
    this.updateVideoGridBtn();
  },
  newCard(t, e, i, r) {
    var o = this;
    BattleCardMgr.newCard(t, e, i, function (t) {
      o.cardListPanel.addCard(t);
      r && r();
    });
  },
  addCardByList(t, e) {
    var i = t.length;
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      this.newCard(o.cardId, o.level, o.video, function () {
        if (--i <= 0) {
          BattleMgr.saveData();
          e && e();
        }
      });
    }
  },
  getGridByVideo() {
    var t = this;
    ExtraRewardMgr.getExtraReward(BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_GRID), {
      fail() {},
      success() {
        t._getGridByVideo();
      }
    });
  },
  _getGridByVideo() {
    this.videoGridTimes++;
    var t = this.shopRandomMgr.getGridByVideo();
    this.newCard(t.cardId, t.level, t.video, function () {
      BattleMgr.saveData();
    });
    this.updateVideoGridBtn();
  },
  removeAllShopCards() {
    BattleCardMgr.removeAllShopCards();
  },
  addCard(t, e) {
    this.cardListPanel.addCard(t, e);
  },
  removeCard(t, e) {
    this.cardListPanel.onCardRemove(t, e);
    this.shopRandomMgr.onRemoveCard();
  },
  resortCards() {
    this.cardListPanel.resortCards();
  },
  getCardPosition(t) {
    return this.cardListPanel.getCardPosition(t);
  },
  showShopBtns() {
    this.shopBtnPanel.active = true;
  },
  hideShopBtns() {
    this.shopBtnPanel.active = false;
  },
  updatePuaseBtn(t) {
    if (t) {
      AssetMgr.loadIconTexture(this.btnPause, "ui_ad_b_ps");
    } else {
      AssetMgr.loadIconTexture(this.btnPause, "ui_ad_bag_back");
    }
  },
  onDestroy() {
    GlobalEvent.off("BATTLE_COIN_UPDATE", this.updateCoinRefreshLabel, this);
    window.BattleShopMgr = null;
  },
  updateCoinRefreshLabel() {
    var t = this.getRefreshCostCoin();
    this.coinRefreshLabel.string = t;
    if (t > BattleCoinMgr.coin) {
      this.coinRefreshLabel.node.color = cc.Color.RED;
    } else {
      this.coinRefreshLabel.node.color = cc.Color.WHITE;
    }
  },
  getRefreshCostCoin() {
    if (this.coinRefreshTimes < 1) {
      return 0;
    }
    var t = BattleMgr.getParam(Define.BATTLE_PARAM.shopRefreshDiscount, 0);
    if (t > 0) {
      return Math.floor(Define.BATTLE_SHOP_REFRESH_COST * (1 - t / 100));
    } else {
      return Define.BATTLE_SHOP_REFRESH_COST;
    }
  },
  refreshByCoin(t) {
    var e = this;
    var i = this.getRefreshCostCoin();
    if (BattleCoinMgr.consumeCoint(i)) {
      this.coinRefreshTimes++;
      this.removeAllShopCards();
      var r = this.shopRandomMgr.refreshByCoin(t);
      this.addCardByList(r, function () {
        GlobalEvent.emit("ON_BATTLE_SHOP_COIN_REFRESH");
      });
      this.updateCoinRefreshLabel();
      AudioMgr.playEffect("ui_syn_Refresh");
    } else {
      if (this.videoCoinTimes >= this.videoCoinTimesLimit) {
        return;
      }
      UiMgr.openPanel("VideoConfirmPanel", {
        title: "幸运降临",
        isBattleAd: true,
        content: "是否观看视频获取<color=green>" + Define.BATTLE_SHOP_VIDEO_GET_COIN_COUNT + "</color>银两？",
        confirmText: "免费",
        confirmCallback() {
          e.watchVideoToGetCoin();
        }
      });
    }
  },
  watchVideoToGetCoin(t) {
    var e = this;
    ExtraRewardMgr.getExtraReward(BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_COIN), {
      fail() {
        t && t(false);
      },
      success() {
        e.videoCoinTimes++;
        BattleCoinMgr.addCoin(Define.BATTLE_SHOP_VIDEO_GET_COIN_COUNT);
        t && t(true);
      }
    });
  },
  firstRefresh() {
    this.removeAllShopCards();
    var t = this.shopRandomMgr.firstRefresh();
    this.addCardByList(t, function () {
      GlobalEvent.emit("ON_BATTLE_SHOP_FIRST_REFRESH");
    });
  },
  refreshByVideo() {
    var t = this;
    ExtraRewardMgr.getExtraReward(BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_RRESH), {
      fail() {},
      success() {
        t._refreshByVideo();
      }
    });
  },
  _refreshByVideo() {
    this.videoRefreshTimes++;
    this.removeAllShopCards();
    var t = this.shopRandomMgr.refreshByVideo();
    console.log("t+++:"+t);
    this.addCardByList(t);
    this.updateVideoRefreshBtn();
    AudioMgr.playEffect("ui_syn_Refresh");
  },
  getSaveData() {
    return {
      coinRefreshTimes: this.coinRefreshTimes,
      videoRefreshTimes: this.videoRefreshTimes,
      videoGridTimes: this.videoGridTimes,
      randomData: this.shopRandomMgr.getSaveData()
    };
  }
});