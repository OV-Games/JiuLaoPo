var $z1BattleCard = require("BattleCard");
cc.Class({
  extends: $z1BattleCard,
  properties: {},
  onTouchItem(t) {
    if (!BattleMgr.isInBattle()) {
      this._super(t);
      BagMgr.setToGridEditMode();
    }
  },
  onMoveItem(t) {
    if (!BattleMgr.isInBattle() && BagMgr.isGridEditMode) {
      var e = this.getTouch(t);
      if (e) {
        var i = e.getLocation();
        var n = this.node.parent.convertToNodeSpaceAR(i);
        var o = n.x - this._deltaPos.x;
        var s = n.y - this._deltaPos.y;
        this.setPosition(o, s);
        BagMgr.checkGridCardMoveIn(this.node.convertToWorldSpaceAR(cc.Vec2.ZERO), this.gridArray);
      }
    }
  },
  onTouchEnd(t) {
    if (!BattleMgr.isInBattle()) {
      if (BagMgr.isGridEditMode) {
        var e = this.getTouch(t);
        if (e) {
          var i = e.getLocation();
          var n = this.node.parent.convertToNodeSpaceAR(i);
          this.node.x = n.x - this._deltaPos.x;
          this.node.y = n.y - this._deltaPos.y;
          BagMgr.clearGridHintsColor();
          BattleCardMgr.onGridCardMoveEnd(this.cardIndex, this.node.convertToWorldSpaceAR(cc.Vec2.ZERO));
        }
      } else {
        BattleShopMgr.addCard(this);
      }
    }
  },
  setGridPosition(t) {
    var e = this;
    if (this.isInBag()) {
      BagMgr.onRemoveGridCardFromBag(this._gridPosition, this.cardIndex, this.gridArray);
    } else {
      t[0] >= 0 && BattleShopMgr.removeCard(this.cardIndex, true);
    }
    this._gridPosition = t;
    if (t[0] >= 0) {
      var i = BagMgr.getBagGridPosition(t);
      this.setWorldPosition(i, .1, function () {
        GlobalEvent.emit("ON_GRID_CARD_MOVE_TO_BAG", e.cardIndex);
      });
    } else {
      -1 == t[0] && BattleShopMgr.addCard(this, .1);
    }
    -1 !== this._gridPosition[0] && (this.node.scale = 1);
  },
  getVideoTip() {
    return "是否观看视频获取额外格子？";
  }
});