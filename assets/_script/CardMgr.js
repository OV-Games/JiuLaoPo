var $z1DataModule = require("DataModule");
var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: $z1DataModule,
  exchangeCoinConfig: null,
  isDataLoaded: null,
  properties: {
    battle_card_list: [],
    rest_card_list: [],
    unlock_card_list: [],
    cardPool: $z1ObjPool
  },
  onLoad() {
    this._super();
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.on("CURR_STAGE_CHANGED", this.updateCards);
    this.on("PLAYER_DATA_LOADED", this.onPlayerDataLoaded);
  },
  initDataKey() {
    this._super();
    this.addDataKey("card_list", {});
  },
  initData() {
    this._super();
    var t = {};
    this.checkConfig(t);
    this.setDataByKey("card_list", t);
  },
  onPlayerDataLoaded() {
    this.isDataLoaded = true;
    this.updateCards();
  },
  onGameConfigInited() {
    this.updateCards();
  },
  checkConfig(t) {
    if (ConfigMgr.isConfigInit && this.isDataLoaded) {
      var e = ConfigMgr.getAllHeroCardList();
      var i = this.StageMgr.getCurrStage();
      for (var n = 0; n < e.length; n++) {
        var r = e[n];
        if (!t[r] || 0 == t[r].state) {
          var o = ConfigMgr.getCardConfig(r);
          // 修改：所有卡牌默认解锁并设置为休息状态
          var a = 1; // 默认设置为休息状态 (1)
          // 如果卡牌配置中有battle属性且大于0，设置为出战状态 (2)
          if (o.battle > 0) {
            a = 2;
          }
          t[r] = {
            level: 1, // 确保有level字段
            state: a
          };
        } else {
          // 确保已有卡牌数据有level字段
          if (!t[r].level) {
            t[r].level = 1;
          }
          // 修改：确保所有已有卡牌都是已解锁状态 (state > 0)
          if (t[r].state === 0) {
            t[r].state = 1;
          }
        }
      }
      this.save();
    }
  },
  updateCards() {
    if (ConfigMgr.isConfigInit && this.isDataLoaded) {
      this.unlock_card_list = [];
      this.rest_card_list = [];
      this.battle_card_list = [];
      var t = this.getDataByKey("card_list", {});
      this.unlocked_name_list = [];
      this.checkConfig(t);
      for (var e in t) {
        var i = ConfigMgr.getCardConfig(e);
        if (i) {
          var n = t[e] || {};
          // 确保有level字段
          if (!n.level) {
            n.level = 1;
            t[e].level = 1; // 更新回数据
          }
          var r = n.state || 0;
          // 修改：将所有state为0的卡牌自动设置为休息状态
          if (r <= 0) {
            // 自动解锁未解锁的卡牌
            t[e].state = 1;
            this.rest_card_list.push(e);
            this.unlocked_name_list.push(i.name);
          } else if (1 == r) {
            this.rest_card_list.push(e);
            this.unlocked_name_list.push(i.name);
          } else {
            this.battle_card_list.push(e);
            this.unlocked_name_list.push(i.name);
          }
        }
      }
      this.unlock_card_list.sort(function (t, e) {
        return ConfigMgr.getCardConfig(t).chapter - ConfigMgr.getCardConfig(e).chapter;
      });
      this.emit("CARD_LIST_UPDATED", this.unlocked_name_list);
    }
  },
  getBattleCardList() {
    var t = [];
    for (var e = 0; e < Define.BATTLE_CARD_MAX_LIMIT; e++) {
      if (this.battle_card_list[e]) {
        t.push(this.battle_card_list[e]);
      } else {
        t.push("empty");
      }
    }
    return t;
  },
  getUsingCardList() {
    var t = [];
    for (var e = 0; e < this.battle_card_list.length; e++) {
      var i = this.battle_card_list[e];
      t.push(i);
    }
    return t;
  },
  isCardInBattle(t) {
    return this.battle_card_list.indexOf(t) >= 0;
  },
  getRestCardList() {
    return this.rest_card_list;
  },
  getUnlockCardList() {
    // 修改：解锁卡牌列表返回空数组，因为所有卡牌都已解锁
    return [];
  },
  getBattleCardCountStr() {
    return LanguageMgr.getLocalizedString("battle_card_count", [this.battle_card_list.length, this.getBattleLimit()]);
  },
  getBattleLimit() {
    var t = Define.BATTLE_CARD_MAX_LIMIT;
    var e = this.StageMgr._getCurrStage();
    for (var i in Define.SLOT_UNLOCK_CHAPTER) {
      Define.SLOT_UNLOCK_CHAPTER[i] > e && (t -= 1);
    }
    return t;
  },
  IsFull() {
    return this.getBattleLimit() == this.battle_card_list.length;
  },
  getCardData(t) {
    var e = this.getDataByKey("card_list", {})[t];
    if (t && e) {
      // 确保返回的数据有level字段
      return {
        id: t,
        level: e.level || 1, // 确保level不为undefined
        state: e.state
      };
    } else if (t) {
      // 如果卡牌数据不存在，创建默认数据
      var cardData = {
        id: t,
        level: 1,
        state: 1 // 默认休息状态
      };
      // 保存这个新卡牌数据
      var cardList = this.getDataByKey("card_list", {});
      cardList[t] = { level: 1, state: 1 };
      this.setDataByKey("card_list", cardList);
      this.save();
      
      return cardData;
    } else {
      return null;
    }
  },
  getUpgradeCost(t) {
    var e = (this.getDataByKey("card_list", {})[t] || {}).level || 0;
    var i = this.ConfigMgr.getCardConfig(t);
    if (i.index) {
      var n = i.quality;
      var r = this.ConfigMgr.getCardUpgradeCost(n, e);
      var o = [];
      r.coin && o.push({
        id: "coin",
        quantity: r.coin
      });
      r.card && o.push({
        id: "card_" + i.index,
        quantity: r.card
      });
      return o;
    }
  },
  upgradeCard(t, e) {
    var i = this;
    var n = this.getDataByKey("card_list", {})[t];
    if (n) {
      if (n.level >= Define.CARD_MAX_LEVEL) {
        return e && e.fail("等级已达上限");
      }
      var r = this.getUpgradeCost(t);
      if (!r) {
        return e && e.fail("配置错误" + t);
      }
      ItemMgr.deductItems(r, {
        fail: e && e.fail,
        success() {
          n.level = n.level + 1;
          e && e.success && e.success();
          i.save();
          return true;
        }
      });
    }
  },
  getCardLevelList() {
    var t = this.getDataByKey("card_list", {});
    var e = {};
    for (var i in t) {
      var n = t[i];
      n.state > 0 && n.level > 0 && (e[this.ConfigMgr.getCardConfig(i).name] = n.level);
    }
    return e;
  },
  checkUpgradeCondition(t, e) {
    var i = this.getDataByKey("card_list", {})[t];
    i || this.setNode(e, false);
    i.level >= Define.CARD_MAX_LEVEL && this.setNode(e, false);
    if (i.level <= 0) {
      this.setNode(e, true);
      return false;
    }
    this.setNode(e, true);
    var n = this.getUpgradeCost(t);
    return !!n && ItemMgr.canDeductItems(n);
  },
  setNode(t, e) {
    t && (t.active = e);
  },
  setBattle(t, e) {
    if (e != Define.CARD_STATE.battle || !this.IsFull()) {
      var i = this.getDataByKey("card_list", {});
      if (i[t] && i[t].state != e) {
        i[t].state = e;
        if (2 == e) {
          this.battle_card_list.push(t), this.rest_card_list = this.rest_card_list.filter(function (e) {
            return e !== t;
          });
        } else {
          this.rest_card_list.push(t), this.battle_card_list = this.battle_card_list.filter(function (e) {
            return e !== t;
          });
        }
        AudioMgr.playEffect("ui_main_join");
        this.save();
        GlobalEvent.emit("CARD_SET_BATTLE");
      }
    }
  },
  removeCard(t, e) {
    this.cardPool.putObj(e, t);
  },
  addCard(t, e, i, n) {
    this.cardPool.getObj(e, function (r) {
      r.parent = t;
      var o = r.getComponent(e);
      o.Init(i);
      n && n(o);
    });
  },
  getCardLevel(t) {
    var e = this.getDataByKey("card_list", {})[t];
    if (e) {
      return e.level;
    } else {
      return 1;
    }
  },
  getCardProperty(t) {
    var e = this.getCardLevel(t);
    return this.getCardPropertyByLevel(t, e);
  },
  getCardPropertyByLevel(t, e) {
    return this.ConfigMgr.getCardProperty(t, e);
  },
  getCardMaxSynthesisLevel(t) {
    var e = this.getCardLevel(t);
    var i = this.ConfigMgr.getCardConfig(t);
    if (!i || !i.unlockLevel || e < i.unlockLevel) {
      return 4;
    } else {
      return 5;
    }
  },
  getCanUpgradeCount() {
    var t = this.getUsingCardList();
    var e = this.getRestCardList();
    var i = 0;
    return (i += this.getUpgradeCountByCardList(t)) + this.getUpgradeCountByCardList(e);
  },
  getUpgradeCountByCardList(t) {
    var e = 0;
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      this.checkUpgradeCondition(n) && e++;
    }
    return e;
  }
});