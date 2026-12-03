var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  cardIndex: null,
  CardMgr: null,
  cardList: null,
  shownSynthesisList: null,
  properties: {
    cardPool: $z1ObjPool,
    cardPanel: cc.Node,
    totalHpLabel: cc.Label
  },
  onLoad() {
    window.BattleCardMgr = this;
    this.CardMgr = Utils.getRootModel("CardMgr");
  },
  init(t) {
    var e = this;
    undefined === t && (t = {});
    this.cardIndex = t.cardIndex || 0;
    this.cardList = {};
    BagMgr.init(7, 5, 100);
    BagMgr.setBagData(t.bagData);
    if (t.cardList) {
      var i = function i(_i) {
        var r = t.cardList[_i];
        e.newCard(r.cardId, r.level, r.video, function (t) {
          t.gridPosition = r.gridPosition;
          r.gridPosition[0] >= 0 && BagMgr.onAddInitHeroCard(r.gridPosition, t.cardIndex, t.gridArray);
        });
      };
      for (var r = 0; r < t.cardList.length; r++) {
        i(r);
      }
    }
    this.updateTotalHp();
  },
  getNewCardIndex() {
    this.cardIndex++;
    return "c" + this.cardIndex;
  },
  getBattleCard(t) {
    return this.cardList[t];
  },
  newCard(t, e, i, r) {
    var o = this;
    var n = ConfigMgr.getCardConfig(t);
    if (n) {
      var a = this.getNewCardIndex();
      var s = n.prefab;
      this.cardPool.getObj(s, function (s) {
        s.parent = o.cardPanel;
        s.setGroup("card");
        s.x = 1e3;
        s.y = -240;
        var c = {
          cardIndex: a,
          cardId: t,
          cardType: n.type,
          video: i,
          level: e,
          config: n,
          gridPosition: [-1, -1]
        };
        var h = s.getComponent("BattleCard");
        h.init(c);
        o.cardList[a] = h;
        r && r(h);
      });
    }
  },
  getCardIndexByGridIndex(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        if (i && i.gridPosition && i.gridPosition[0] === t[0] && i.gridPosition[1] === t[1]) {
          return e;
        }
      }
    }
    return null;
  },
  checkCardSynthesis(t, e, i) {
    if (!e.canUpgrade()) {
      return false;
    }
    for (var r in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, r)) {
        var o = this.cardList[r];
        if (t !== r && o.cardId == e.cardId && o.level === e.level && o.isPointIn(i)) {
          this.synthesisCard(t, r);
          return true;
        }
      }
    }
    return false;
  },
  checkMoveHeroCardToBag(t, e, i) {
    var r = BagMgr.onHeroCardMoveEnd(i, e.gridArray);
    if (r) {
      e.gridPosition = r;
      AudioMgr.playEffect("ui_syn_EnterWar");
      var o = BagMgr.onAddHeroCardToGrid(r, t, e.gridArray);
      if (o.length > 0) {
        for (var n = 0; n < o.length; n++) {
          var a = o[n];
          this.moveCardToShop(a);
        }
      }
      return true;
    }
    return false;
  },
  onHeroCardMoveEnd(t, e) {
    var i = this;
    var r = this.cardList[t];
    r && r.checkVideo(function (o) {
      if (o) {
        if (i.checkCardSynthesis(t, r, e)) {
          return;
        }
        if (i.checkMoveHeroCardToBag(t, r, e)) {
          return;
        }
        i.moveCardToShop(t);
      } else {
        i.moveCardToShop(t);
      }
    });
  },
  checkMoveGridCardToBag(t, e, i) {
    var r = BagMgr.onGridCardMoveEnd(i, e.gridArray);
    return !!r && (e.gridPosition = r, BagMgr.onAddGridCardToBag(r, t, e.gridArray), AudioMgr.playEffect("ui_syn_Occupy"), true);
  },
  onGridCardMoveEnd(t, e) {
    var i = this;
    var r = this.cardList[t];
    r && r.checkVideo(function (o) {
      if (o) {
        if (i.checkMoveGridCardToBag(t, r, e)) {
          return;
        }
        i.moveCardToShop(t);
      } else {
        i.moveCardToShop(t);
        BagMgr.onConfirmGridEdit();
      }
    });
  },
  onCombineNodeMoveEnd(t, e) {
    return BagMgr.onCombineNodeMoveEnd(t, e);
  },
  isCardInBag(t) {
    var e = this.cardList[t];
    return !(!e || e.gridPosition[0] < 0);
  },
  moveCardToShop(t) {
    var e = this.cardList[t];
    if (e) {
      e.gridPosition = [-1, -1];
      AudioMgr.playEffect("ui_syn_PutDown");
    }
  },
  removeAllShopCards() {
    for (var t in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, t)) {
        var e = this.cardList[t];
        e && e.gridPosition && e.gridPosition[0] < 0 && this.removeCard(t);
      }
    }
  },
  removeCard(t) {
    var e = this.cardList[t];
    if (e) {
      e.onRemove();
      var i = e.config.prefab;
      this.cardPool.putObj(i, e.node);
      delete this.cardList[t];
      GlobalEvent.emit("BATTLE_CARD_REMOVE", t);
    }
  },
  upgradeCard(t) {
    var e = this.cardList[t];
    e && e.upgrade();
  },
  synthesisCard(t, e) {
    var i = this.cardList[t];
    if (!i) {
      return false;
    }
    var r = this.cardList[e];
    if (!r) {
      return false;
    }
    if (i.cardId !== r.cardId) {
      return false;
    }
    if (i.level !== r.level) {
      return false;
    }
    var o = this.CardMgr.getCardMaxSynthesisLevel(i.cardId);
    return !(i.level >= o || (this.upgradeCard(e), this.removeCard(t), AudioMgr.playEffect("ui_syn_LvUp"), GlobalEvent.emit("ON_CARD_SYNTHESIS", e), 0));
  },
  getCanSynthesisCardList(t) {
    var e = this.cardList[t];
    var i = [];
    if (!e.canUpgrade()) {
      return i;
    }
    for (var r in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, r)) {
        var o = this.cardList[r];
        var n = this.CardMgr.getCardMaxSynthesisLevel(o.cardId);
        e.cardId === o.cardId && e.level === o.level && t !== r && e.level < n && i.push(o);
      }
    }
    return i;
  },
  showCanSynthesisCard(t) {
    for (var e = 0; e < t.length; e++) {
      t[e].setToJump();
    }
    this.shownSynthesisList = t;
  },
  hideCanSynthesisCard() {
    if (this.shownSynthesisList) {
      for (var t = 0; t < this.shownSynthesisList.length; t++) {
        this.shownSynthesisList[t].setToDown();
      }
      this.shownSynthesisList = null;
    }
  },
  applyGridCardToBag() {
    var t = [];
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.config.type === Define.BATTLE_CARD_TYPE.GRID && i.gridPosition[0] >= 0 && t.push(e);
      }
    }
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      var n = this.cardList[o];
      if (n) {
        if (BagMgr.hasHeroOrBagGridAround(n.gridPosition)) {
          BagMgr.onAddBagGrid(o, n.gridPosition, n.gridArray);
          this.removeCard(o);
        } else {
          this.moveCardToShop(o);
        }
      }
    }
  },
  canApplyGridCardToBag() {
    var t = [];
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.config.type === Define.BATTLE_CARD_TYPE.GRID && i.gridPosition[0] >= 0 && t.push(e);
      }
    }
    if (t.length <= 0) {
      return false;
    }
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      var n = this.cardList[o];
      if (n && !BagMgr.hasHeroOrBagGridAround(n.gridPosition)) {
        return false;
      }
    }
    return true;
  },
  moveAllBagHeroCards(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.cardType === Define.BATTLE_CARD_TYPE.HERO && i.isInBag() && i.moveGridByOffset(t);
      }
    }
  },
  isAllCardInBag() {
    for (var t in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, t) && !this.cardList[t].isInBag()) {
        return false;
      }
    }
    return true;
  },
  tranformAllHeroCardsToNode(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        if (i.isInBag()) {
          i.transformGridToSelf();
          Utils.transformNodeParent(i.node, t);
        }
      }
    }
  },
  resetAllBagCardsToCardPanel() {
    for (var t in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, t)) {
        var e = this.cardList[t];
        if (e.isInBag()) {
          Utils.transformNodeParent(e.node, this.cardPanel);
          e.transformGridToGround();
        }
      }
    }
  },
  setAllHeroCardToDark() {
    for (var t in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, t)) {
        var e = this.cardList[t];
        e.cardType === Define.BATTLE_CARD_TYPE.HERO && e.setToDark();
      }
    }
  },
  setAllHeroCardToBright() {
    for (var t in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, t)) {
        var e = this.cardList[t];
        e.cardType === Define.BATTLE_CARD_TYPE.HERO && e.setToBright();
      }
    }
  },
  setAllHeroCardGroup(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.cardType === Define.BATTLE_CARD_TYPE.HERO && i.node.setGroup(t);
      }
    }
  },
  getAllBagHeroCards() {
    var t = [];
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.cardType === Define.BATTLE_CARD_TYPE.HERO && i.isInBag() && t.push(i);
      }
    }
    return t;
  },
  getAllBagHeroList() {
    var t = [];
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        i.cardType === Define.BATTLE_CARD_TYPE.HERO && i.isInBag() && t.push(i.getComponent("Hero"));
      }
    }
    return t;
  },
  getNeibourHeroList(t) {
    var e = [];
    var i = BagMgr.getNeibourCardList(t.gridPosition);
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = this.cardList[o];
      n && o !== t.cardIndex && e.push(n.getComponent("Hero"));
    }
    return e;
  },
  updateTotalHp() {
    var t = 0;
    var e = this.getAllBagHeroList();
    for (var i = 0; i < e.length; i++) {
      t += e[i].hp;
    }
    this.totalHpLabel && (this.totalHpLabel.string = Math.ceil(t));
  },
  getSaveData() {
    var t = [];
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        t.push(i.getSaveData());
      }
    }
    return {
      cardIndex: this.cardIndex,
      cardList: t,
      bagData: BagMgr.bagData
    };
  },
  getShopCardPosition(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        if (t == i.cardId && i.isInShop()) {
          return i.getWorldPosition();
        }
      }
    }
  },
  getBagCardPosition(t) {
    for (var e in this.cardList) {
      if (Object.prototype.hasOwnProperty.call(this.cardList, e)) {
        var i = this.cardList[e];
        if (t == i.cardId && i.isInBag()) {
          return i.getWorldPosition();
        }
      }
    }
  },
  onDestroy() {
    window.BattleCardMgr = null;
  }
});