var i;
cc.Class(((i = {
  extends: cc.Component,
  _deltaPos: null,
  _touchId: null,
  gridArray: null,
  _gridPosition: null,
  gridValueArray: null,
  properties: {
    gridPosition: {
      visible: false,
      get() {
        return this._gridPosition;
      },
      set(t) {
        this.setGridPosition(t);
      }
    }
  },
  init() {
    this.gridArray = [];
    this.gridValueArray = [];
    var t = BagMgr.bagData;
    var e = [];
    for (var i = 0; i < t.length; i++) {
      var r = t[i];
      for (var o = 0; o < r.length; o++) {
        if ("off" !== r[o]) {
          this._gridPosition || (this._gridPosition = [i, o]);
          var n = BagMgr.bagGridArray[i][o];
          e.push(n);
          this.gridArray.push([i - this._gridPosition[0], o - this._gridPosition[1]]);
          this.gridValueArray.push(r[o]);
        }
      }
    }
    var a = BagMgr.getBagGridPosition(this._gridPosition);
    this.setWorldPosition(a);
    var s = 0;
    for (var c = e; s < c.length; s++) {
      var h = c[s];
      Utils.transformNodeParent(h.node, this.node);
    }
    BattleCardMgr.tranformAllHeroCardsToNode(this.node);
  },
  setPosition(t, e, i, r) {
    this.node.stopAllActions();
    if (!i || i <= 0) {
      this.node.x = t;
      this.node.y = e;
      return void (r && r());
    }
    cc.tween(this.node).to(i, {
      x: t,
      y: e
    }).call(function () {
      r && r();
    }).start();
  },
  setWorldPosition(t, e, i) {
    var r = this.node.parent.convertToNodeSpaceAR(t);
    this.setPosition(r.x, r.y, e, i);
  },
  getTouch(t) {
    var e = t.getTouches();
    for (var i = 0; i < e.length; i++) {
      var r = e[i];
      if (r.getID() == this._touchId) {
        return r;
      }
    }
  },
  onTouchItem(t) {
    var e = t.getTouches()[0];
    this._touchId = e.getID();
    var i = e.getLocation();
    this._deltaPos = this.node.convertToNodeSpaceAR(i);
    AudioMgr.playEffect("ui_syn_PickUp");
  },
  onMoveItem(t) {
    var e = this.getTouch(t);
    if (e) {
      var i = e.getLocation();
      var r = this.node.parent.convertToNodeSpaceAR(i);
      var o = r.x - this._deltaPos.x;
      var n = r.y - this._deltaPos.y;
      this.setPosition(o, n);
      BagMgr.checkCombineNodeMoveIn(this.node.convertToWorldSpaceAR(cc.Vec2.ZERO), this.gridArray);
    }
  }
}).getTouch = function (t) {
  var e = t.getTouches();
  for (var i = 0; i < e.length; i++) {
    var r = e[i];
    if (r.getID() == this._touchId) {
      return r;
    }
  }
}, i.onTouchEnd = function (t) {
  var e = this.getTouch(t);
  if (e) {
    var i = e.getLocation();
    var r = this.node.parent.convertToNodeSpaceAR(i);
    this.node.x = r.x - this._deltaPos.x;
    this.node.y = r.y - this._deltaPos.y;
    BagMgr.clearGridHintsColor();
    var o = this.node.convertToWorldSpaceAR(cc.Vec2.ZERO);
    var n = BagMgr.checkCombineNodeMoveEnd(o, this.gridArray);
    if (n) {
      BagMgr.clearBagData(this._gridPosition, this.gridArray);
      var a = [n[0] - this._gridPosition[0], n[1] - this._gridPosition[1]];
      this.setGridPosition(n);
      BagMgr.setBagGridsData(n, this.gridArray, this.gridValueArray);
      return void BattleCardMgr.moveAllBagHeroCards(a);
    }
    this.setGridPosition(this._gridPosition);
  }
}, i.setGridPosition = function (t) {
  this._gridPosition = t;
  if (t[0] >= 0) {
    var e = BagMgr.getBagGridPosition(t);
    this.setWorldPosition(e, .1);
  }
}, i.uninit = function () {
  this._gridPosition = null;
}, i));