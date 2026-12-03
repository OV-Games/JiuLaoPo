var i = [["GRID_1", 30], ["GRID_2", 50], ["GRID_3", 100], ["HERO_1", 940], ["HERO_2", 970], ["HERO_3", 1e3]];
var r = [["GRID_1", 20], ["GRID_2", 40], ["GRID_3", 120], ["HERO_1", 880], ["HERO_2", 980], ["HERO_3", 1e3]];
// var i = [["HERO_3", 1000]];  // 只保留4级
// var r = [["HERO_3", 1000]];  // 只保留4级
cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad() {
    GlobalEvent.on("WATCH_VIDEO_SUCCESS", this.onWatchVideoSuccess, this);
  },
  init(t) {
    undefined === t && (t = {});
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.heroList = this.CardMgr.getUsingCardList();
    this.heroCount = this.heroList.length;
    this.tagList = {};
    this.heroWeightList = [];
    this.heroWeightListNoMoney = [];
    var e = 0;
    var i = 0;
    for (var r = 0; r < this.heroCount; r++) {
      var o = this.heroList[r];
      var n = ConfigMgr.getCardConfig(o);
      var a = n.tag;
      "card_hero_7" != o && -1 == this.money_replace_index && (this.money_replace_index = r);
      var s = this.tagList[a];
      if (!s) {
        s = [];
        this.tagList[a] = s;
      }
      s.push(o);
      var c = n.weight;
      e += c;
      this.heroWeightList.push([o, e]);
      if ("card_hero_7" != o) {
        i += c;
        this.heroWeightListNoMoney.push([o, i]);
      }
    }
    this.lastHeroId = t.lastHeroId || -1;
    this.last_pick_count = t.last_pick_count || 0;
    this.current_pick_count = t.current_pick_count || 0;
    this.no_grid_count = t.no_grid_count || 0;
    this.grid_3_wait_count = t.grid_3_wait_count || 0;
    this.spec_card_wait_count = t.spec_card_wait_count || 2;
    this.common_fresh_count = t.common_fresh_count || 0;
    this.video_fresh_count = t.video_fresh_count || 0;
    this.video_grid_count = t.video_grid_count || 0;
    this.view_ad_count = t.view_ad_count || 0;
  },
  onRemoveCard() {
    this.current_pick_count++;
  },
  getRandomCount() {
    return 3 + BattleMgr.getParam(Define.BATTLE_PARAM.shopRefreshExtraCard);
  },
  getLv2CardRate() {
    return 20 + BattleMgr.getParam(Define.BATTLE_PARAM.shopRefreshLv2Rate);
  },
  getGridByVideo() {
    this.video_grid_count++;
    if (1 == BattleMgr.stageIndex && 1 == this.video_grid_count) {
      return {
        cardId: "card_grid_2_2",
        level: 1
      };
    } else {
      return this._randomCardByType("GRID_2");
    }
  },
  refreshByCoin(t) {
    this.common_fresh_count++;
    var e = BattleMgr.stageIndex;
    var i = BattleMgr.currRoomIndex;
    if (1 == e) {
      if (6 == i && 1 == t) {
        var r = [{
          cardId: "card_hero_2",
          level: 4
        }];
        r.push(this._normalRefresh());
        r.push(this._normalRefresh());
        return r;
      }
      switch (this.common_fresh_count) {
        case 1:
          return [{
            cardId: "card_hero_7",
            level: 1
          }, {
            cardId: "card_hero_2",
            level: 1
          }, {
            cardId: "card_hero_3",
            level: 1
          }];
        case 2:
          return [{
            cardId: "card_grid_2_1",
            level: 1
          }, {
            cardId: "card_hero_1",
            level: 1
          }, {
            cardId: "card_hero_7",
            level: 1
          }];
        case 3:
          return [{
            cardId: "card_hero_2",
            level: 1
          }, {
            cardId: "card_hero_1",
            level: 1
          }, {
            cardId: "card_hero_8",
            level: 1
          }];
        case 4:
          return [{
            cardId: "card_hero_2",
            level: 1
          }, {
            cardId: "card_hero_2",
            level: 1
          }, {
            cardId: "card_hero_3",
            level: 1
          }];
        case 5:
          return [{
            cardId: "card_hero_1",
            level: 1
          }, {
            cardId: "card_hero_4",
            level: 2
          }, {
            cardId: "card_grid_3_6",
            level: 1,
            video: 1
          }];
      }
    }
    this.last_pick_count = this.current_pick_count;
    var o = this.getRandomCount();
    var n = false;
    var a = [];
    var s = this._getBattleViewADCount();
    if (e > 1 && i > 5 && s < 10 && this._getTotalViewADCount() < 100) {
      var c = this._getAllSpecLeveCards(3);
      if (c.length > 0) {
        if (this.spec_card_wait_count <= 0 && Utils.random(100) <= 20 - 5 * this.spec_card_wait_count) {
          var h = c[Utils.random(0, c.length - 1)];
          a.push({
            cardId: h,
            level: 3,
            video: 1
          });
          o--;
          this.spec_card_wait_count = 4;
        }
        n = true;
      }
    }
    if (e > 1 && i > 5 && s < 10 && this._getTotalViewADCount() < 100) {
      var l = this._getAllSpecLeveCards(2);
      if (l.length > 0) {
        if (this.spec_card_wait_count <= 0 && Utils.random(100) <= 10 - 3 * this.spec_card_wait_count) {
          var d = l[Utils.random(0, l.length - 1)];
          a.push({
            cardId: d,
            level: 2
          });
          o--;
          a.push({
            cardId: d,
            level: 3,
            video: 1
          });
          o--;
          this.spec_card_wait_count = 4;
        }
        n = true;
      }
    }
    if (2 == this.common_fresh_count && Utils.random(100) <= 10) {
      a.push(this._randomCardByType("GRID_3"));
      o--;
    }
    for (var u = 0; u < o; u++) {
      a.push(this._normalRefresh());
    }
    n && this.spec_card_wait_count--;
    return a;
  },
  firstRefresh() {
    var t = this.StageMgr.getCurrStage();
    if (1 == t) {
      return [{
        cardId: "card_hero_3",
        level: 1
      }, {
        cardId: "card_hero_4",
        level: 1
      }, {
        cardId: "card_hero_8",
        level: 1
      }];
    }
    var e = this.getRandomCount();
    var i = [];
    if (t >= 3) {
      if (Utils.random(100) <= 30) {
        i.push(this._randomCardByType("HERO_3")), e--;
      }
    } else {
      i.push(this._randomCardByType("TAG_weapon"));
      e--;
    }
    i.push(this._randomCardByType("TAG_weapon"));
    e--;
    for (var r = 0; r < e; r++) {
      i.push(this._normalRefresh());
    }
    return i;
  },
  refreshByVideo() {
    this.last_pick_count = this.current_pick_count;
    var t = [];
    t.push(this._randomCardByType("HERO_2"));
    for (var e = 0; e < 2; e++) {
      t.push(this._videoRefresh());
    }
    this.video_fresh_count++;
    return t;
  },
  _getBattleViewADCount() {
    return this.view_ad_count;
  },
  _getTotalViewADCount() {
    return 1;
  },
  _normalRefresh() {
    if (this.no_grid_count > 18) {
      if (BagMgr.getBagRestExtendCount() > 6) {
        return this._randomCardByType("GRID_3");
      } else {
        return this._randomCardByType("GRID_1");
      }
    }
    var t = this._randomCardType(i);
    return this._randomCardByType(t);
  },
  _videoRefresh() {
    if (this.no_grid_count > 18) {
      if (BagMgr.getBagRestExtendCount() > 6) {
        return this._randomCardByType("GRID_3");
      } else {
        return this._randomCardByType("GRID_2");
      }
    }
    var t = this._randomCardType(r);
    return this._randomCardByType(t);
  },
  _randomCardType(t) {
    var e = Utils.getRandomIndexByExistWeight(t);
    if (e < 0) {
      cc.console.error("随机商店牌类型错误");
      return "ERROR";
    }
    var i = t[e][0];
    switch (i) {
      case "GRID_3":
        if (BagMgr.getBagRestExtendCount() < 3) {
          i = "HERO_3";
        } else {
          0 == this.common_fresh_count && (i = "HERO_1");
        }
        break;
      case "HERO_3":
        this.spec_card_wait_count += 2;
      default:
        this.grid_3_wait_count--;
    }
    return i;
  },
  _generateCardByType(t) {
    if ("GRID_3" == t) {
      if (this.grid_3_wait_count > 0) {
        t = "HERO_3";
        this.grid_3_wait_count--;
      } else {
        this.grid_3_wait_count = 12;
      }
    }
    switch (t) {
      case "GRID_1":
        this.no_grid_count = Math.max(this.no_grid_count - 4, 0);
        return {
          cardId: "card_grid_1",
          level: 1
        };
      case "GRID_2":
        this.no_grid_count = Math.max(this.no_grid_count - 7, 0);
        return {
          cardId: "card_grid_2_" + Utils.random(1, 2),
          level: 1
        };
      case "GRID_3":
        this.no_grid_count = 0;
        return {
          cardId: "card_grid_3_" + Utils.random(1, 6),
          level: 1,
          video: 1
        };
      case "HERO_1":
      case "HERO_2":
      case "HERO_3":
        this.no_grid_count++;
        var e = Utils.parseIntParams(t.substring(5));
        var i = this._getAllSpecCards("card_hero_7");
        var r = this.heroWeightList;
        i.length >= 3 && (r = this.heroWeightListNoMoney);
        var o = Utils.getRandomIndexByExistWeight(r);
        var n = r[o][0];
        n == this.lastHeroId && (n = r[o = Utils.getRandomIndexByExistWeight(r)][0]);
        this.lastHeroId = n;
        var a = {
          cardId: n,
          level: e
        };
        e >= 3 && (a.video = 1);
        return a;
      case "TAG_weapon":
      case "TAG_assist":
        var s = t.substring(4);
        var c = this.tagList[s];
        var h = Utils.random(c.length) - 1;
        var l = c[h];
        l == this.lastHeroId && (l = c[h = Utils.random(c.length) - 1]);
        this.lastHeroId = l;
        return {
          cardId: l,
          level: 1
        };
      default:
        cc.error("_generateCardByType 未知的卡牌类型", t);
        var d = Utils.random(this.heroCount) - 1;
        return {
          cardId: this.heroList[d],
          level: 1
        };
    }
  },
  _randomCardByType(t) {
    t || (t = this._randomCardType(i));
    return this._generateCardByType(t);
  },
  _getAllSpecLeveCards(t) {
    var e = BattleCardMgr.cardList;
    var i = [];
    for (var r in e) {
      var o = e[r];
      o.level == t && i.push(o.cardId);
    }
    return i;
  },
  _getAllSpecCards(t) {
    var e = BattleCardMgr.cardList;
    var i = [];
    for (var r in e) {
      var o = e[r];
      o.cardId == t && i.push(o.level);
    }
    return i;
  },
  getSaveData() {
    return {
      last_pick_count: this.last_pick_count,
      current_pick_count: this.current_pick_count,
      no_grid_count: this.no_grid_count,
      grid_3_wait_count: this.grid_3_wait_count,
      spec_card_wait_count: this.spec_card_wait_count,
      common_fresh_count: this.common_fresh_count,
      video_fresh_count: this.video_fresh_count,
      view_ad_count: this.view_ad_count,
      video_grid_count: this.video_grid_count
    };
  },
  onWatchVideoSuccess() {
    this.view_ad_count++;
  },
  onDestroy() {
    GlobalEvent.off("WATCH_VIDEO_SUCCESS", this.onWatchVideoSuccess, this);
  }
});