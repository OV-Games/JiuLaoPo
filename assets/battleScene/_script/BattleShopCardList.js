cc.Class({
  extends: cc.Component,
  cardList: null,
  cardPositionXList: null,
  properties: {
    cardPositionY: 360,
    listWidth: 720
  },
  onLoad() {
    this.cardList = [];
    GlobalEvent.on("BATTLE_CARD_REMOVE", this.onCardRemove, this);
  },
  getCardNodeIndex(t) {
    for (var e = 0; e < this.cardList.length; e++) {
      if (this.cardList[e].cardIndex == t) {
        return e;
      }
    }
    return -1;
  },
  onCardRemove(t, e) {
    for (var i = 0; i < this.cardList.length; i++) {
      if (this.cardList[i].cardIndex == t) {
        this.cardList.splice(i, 1);
        e && this.sortCard(.1);
        break;
      }
    }
  },
  onCardRemoveFromBag(t, e) {
    this.addCard(e, .1);
  },
  onCardMoveToGrid(t) {
    this.onCardRemove(t);
  },
  getPositionIndex(t) {
    for (var e = 0; e < this.cardPositionXList.length; e++) {
      if (this.cardPositionXList[e] >= t) {
        return e;
      }
    }
    return this.cardPositionXList.length;
  },
  resortCards() {
    this.cardList.sort(function (t, e) {
      return t.node.x - e.node.x;
    });
    this.sortCard(.1);
  },
  getAllCardWidth() {
    var t = 0;
    for (var e = 0; e < this.cardList.length; e++) {
      var i = this.cardList[e];
      t += i.leftWidth;
      t += i.rightWidth;
    }
    return t;
  },
  sortCard(t) {
    this.cardPositionXList = [];
    var e = this.cardList.length;
    if (!(i <= 0)) {
      var i = this.getAllCardWidth();
      var r = this.listWidth - i;
      var o = this.listWidth / i;
      o = Math.min(1, o);
      o = Math.max(.8, o);
      var n = r / (e + 1);
      var a = 0;
      for (var s = 0; s < e; s++) {
        var c = this.cardList[s];
        a += n;
        a += c.leftWidth;
        this.cardPositionXList.push(a);
        c.setPosition(a, this.cardPositionY, o, t);
        a += c.rightWidth;
      }
    }
  },
  getCardPosition(t) {
    var e = this.getCardNodeIndex(t);
    if (!(e < 0)) {
      var i = this.cardPositionXList[e];
      return cc.v2(i, this.cardPositionY);
    }
  },
  addCard(t, e) {
    if (this.cardList.findIndex(function (e) {
      return e.cardIndex == t.cardIndex;
    }) >= 0) {
      this.resortCards(e);
    } else {
      this.cardList.push(t);
      this.resortCards(e);
    }
  },
  onDestroy() {
    GlobalEvent.off("BATTLE_CARD_REMOVE", this.onCardRemove, this);
  }
});