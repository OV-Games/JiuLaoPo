var $z1BagCombineNode = require("BagCombineNode");
var $z1BagSearchHelper = require("BagSearchHelper");
cc.Class({
  extends: cc.Component,
  rowCount: null,
  colCount: null,
  gridSize: null,
  halfGridSize: null,
  bagData: null,
  gridHintArray: null,
  bagGridArray: null,
  coloredBagGrids: null,
  coloredGridHints: null,
  isGridEditMode: null,
  properties: {
    gridHintPrefab: cc.Prefab,
    gridHintPanel: cc.Node,
    bagGridPrefab: cc.Prefab,
    bagGridPanel: cc.Node,
    normalColor: cc.color(0, 0, 0, 128),
    greenColor: cc.color(0, 255, 0, 128),
    redColor: cc.color(255, 0, 0, 128),
    btnConformGridEdit: cc.Node,
    bagCombineNode: $z1BagCombineNode,
    bagSearchHelper: $z1BagSearchHelper
  },
  onLoad() {
    window.BagMgr = this;
    this.node.x = Define.BATTLE_BAG_GRID_START_X;
    this.node.y = Define.BATTLE_BAG_GRID_START_Y;
  },
  init(t, e, i) {
    this.rowCount = t;
    this.colCount = e;
    this.gridSize = i;
    this.halfGridSize = .5 * i;
    this.isGridEditMode = false;
    this.btnConformGridEdit.active = false;
    this.gridHintArray = [];
    this.bagGridArray = [];
    for (var r = 0; r < t; r++) {
      this.gridHintArray[r] = [];
      this.bagGridArray[r] = [];
      for (var o = 0; o < e; o++) {
        var n = cc.v2(o * i + this.halfGridSize, r * i + this.halfGridSize);
        var a = cc.instantiate(this.gridHintPrefab);
        a.parent = this.gridHintPanel;
        a.setPosition(n);
        a.active = false;
        var s = a.getComponent("GridHint");
        s.setColor();
        this.gridHintArray[r][o] = s;
        var c = cc.instantiate(this.bagGridPrefab);
        c.parent = this.bagGridPanel;
        c.setPosition(n);
        c.active = false;
        var h = c.getComponent("BagGrid");
        h.setColor();
        h.setIconState(true);
        this.bagGridArray[r][o] = h;
      }
    }
    this.bagSearchHelper.init(t, e);
  },
  getBagSpaceCount() {
    if (!this.bagData) {
      return 0;
    }
    var t = 0;
    for (var e = 0; e < this.bagData.length; e++) {
      for (var i = 0; i < this.bagData[e].length; i++) {
        "off" !== this.bagData[e][i] && t++;
      }
    }
    return t;
  },
  getBagRestExtendCount() {
    return 35 - this.getBagSpaceCount();
  },
  setBagData(t) {
    this.bagData = t || [["off", "off", "off", "off", "off"], ["off", "off", "off", "off", "off"], ["off", "on", "on", "on", "off"], ["off", "on", "on", "on", "off"], ["off", "on", "on", "on", "off"], ["off", "off", "off", "off", "off"], ["off", "off", "off", "off", "off"]];
    this.resetAllBagGrids();
  },
  resetAllBagGrids() {
    for (var t = 0; t < this.bagData.length; t++) {
      var e = this.bagData[t];
      for (var i = 0; i < e.length; i++) {
        var r = cc.v2(i * this.gridSize + this.halfGridSize, t * this.gridSize + this.halfGridSize);
        var o = this.bagGridArray[t][i];
        o.node.parent = this.bagGridPanel;
        o.node.setPosition(r);
        if ("off" !== e[i]) {
          o.node.active = true;
          o.setColor();
          if ("on" === e[i]) {
            o.setIconState(true);
          } else {
            o.setIconState(false);
          }
        } else {
          o.node.active = false;
        }
      }
    }
  },
  getBagIndex(t) {
    var e = this.node.convertToNodeSpaceAR(t);
    return [Math.floor(e.y / this.gridSize), Math.floor(e.x / this.gridSize)];
  },
  getBagGridPosition(t) {
    var e = t[0];
    var i = t[1];
    var r = cc.v2(i * this.gridSize + this.halfGridSize, e * this.gridSize + this.halfGridSize);
    return this.node.convertToWorldSpaceAR(r);
  },
  checkHeroCardMoveIn(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      var r = [];
      var o = true;
      for (var n = 0; n < e.length; n++) {
        var a = e[n];
        var s = a[0] + i[0];
        var c = a[1] + i[1];
        if (s < 0 || s >= this.rowCount || c < 0 || c >= this.colCount) {
          o = false;
        } else if ("off" !== this.bagData[s][c]) {
          r.push([s, c]);
        } else {
          o = false;
        }
      }
      if (o) {
        this.setBagGridsColor(r, this.greenColor);
      } else {
        this.setBagGridsColor(r, this.redColor);
      }
    } else {
      this.clearBagGridsColor();
    }
  },
  onHeroCardMoveEnd(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      var r = [];
      for (var o = 0; o < e.length; o++) {
        var n = e[o];
        var a = n[0] + i[0];
        var s = n[1] + i[1];
        if (a < 0 || a >= this.rowCount || s < 0 || s >= this.colCount) {
          return;
        }
        if ("off" === this.bagData[a][s]) {
          return;
        }
        r.push([a, s]);
      }
      return i;
    }
  },
  setBagGridsColor(t, e) {
    this.clearBagGridsColor();
    this.coloredBagGrids = t;
    if (this.coloredBagGrids) {
      for (var i = 0; i < this.coloredBagGrids.length; i++) {
        var r = this.coloredBagGrids[i];
        this.setBagGridColor(r, e);
      }
    }
  },
  clearBagGridsColor() {
    if (this.coloredBagGrids) {
      for (var t = 0; t < this.coloredBagGrids.length; t++) {
        var e = this.coloredBagGrids[t];
        this.setBagGridColor(e);
      }
      this.coloredBagGrids = null;
    }
  },
  setBagGridColor(t, e) {
    var i = t[0];
    var r = t[1];
    i < 0 || i >= this.rowCount || r < 0 || r >= this.colCount || "off" !== this.bagData[i][r] && this.bagGridArray[i][r].setColor(e);
  },
  checkGridCardMoveIn(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      var r = [];
      var o = true;
      for (var n = 0; n < e.length; n++) {
        var a = e[n];
        var s = a[0] + i[0];
        var c = a[1] + i[1];
        if (s < 0 || s >= this.rowCount || c < 0 || c >= this.colCount) {
          o = false;
        } else if ("off" === this.bagData[s][c]) {
          r.push([s, c]);
        } else {
          o = false;
        }
      }
      if (o) {
        this.setGridHintsColor(r, this.greenColor);
      } else {
        this.setGridHintsColor(r, this.redColor);
      }
    } else {
      this.clearGridHintsColor();
    }
  },
  onGridCardMoveEnd(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      for (var r = 0; r < e.length; r++) {
        var o = e[r];
        var n = o[0] + i[0];
        var a = o[1] + i[1];
        if (n < 0 || n >= this.rowCount || a < 0 || a >= this.colCount) {
          return;
        }
        if ("off" !== this.bagData[n][a]) {
          return;
        }
      }
      return i;
    }
  },
  setGridHintsColor(t, e) {
    this.clearGridHintsColor();
    this.coloredGridHints = t;
    if (this.coloredGridHints) {
      for (var i = 0; i < this.coloredGridHints.length; i++) {
        var r = this.coloredGridHints[i];
        this.setGridHintColor(r, e);
      }
    }
  },
  clearGridHintsColor() {
    if (this.coloredGridHints) {
      for (var t = 0; t < this.coloredGridHints.length; t++) {
        var e = this.coloredGridHints[t];
        this.setGridHintColor(e);
      }
      this.coloredGridHints = null;
    }
  },
  setGridHintColor(t, e) {
    var i = t[0];
    var r = t[1];
    i < 0 || i >= this.rowCount || r < 0 || r >= this.colCount || this.gridHintArray[i][r].setColor(e);
  },
  onAddInitHeroCard(t, e, i) {
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = o[0] + t[0];
      var a = o[1] + t[1];
      this.bagData[n][a] = e;
      this.bagGridArray[n][a].setIconState(false);
    }
  },
  onAddHeroCardToGrid(t, e, i) {
    var r = {};
    for (var o = 0; o < i.length; o++) {
      var n = i[o];
      var a = n[0] + t[0];
      var s = n[1] + t[1];
      "on" !== this.bagData[a][s] && this.bagData[a][s] !== e && (r[this.bagData[a][s]] = true);
      this.bagData[a][s] = e;
      this.bagGridArray[a][s].setIconState(false);
    }
    return Object.keys(r);
  },
  onAddGridCardToBag(t, e, i) {
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = o[0] + t[0];
      var a = o[1] + t[1];
      this.bagData[n][a] = e;
    }
  },
  onRemoveHeroCardFromBag(t, e, i) {
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = o[0] + t[0];
      var a = o[1] + t[1];
      if (this.bagData[n][a] === e) {
        this.bagData[n][a] = "on";
        this.bagGridArray[n][a].setIconState(true);
      }
    }
  },
  onRemoveGridCardFromBag(t, e, i) {
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = o[0] + t[0];
      var a = o[1] + t[1];
      this.bagData[n][a] === e && (this.bagData[n][a] = "off");
    }
  },
  showAllGridHint() {
    for (var t = 0; t < this.rowCount; t++) {
      for (var e = 0; e < this.colCount; e++) {
        this.gridHintArray[t][e].node.active = true;
      }
    }
  },
  hideAllGridHint() {
    for (var t = 0; t < this.rowCount; t++) {
      for (var e = 0; e < this.colCount; e++) {
        this.gridHintArray[t][e].node.active = false;
      }
    }
  },
  setToGridEditMode() {
    if (!this.isGridEditMode) {
      this.isGridEditMode = true;
      this.btnConformGridEdit.active = true;
      BattleShopMgr.hideShopBtns();
      BattleCardMgr.setAllHeroCardToDark();
      this.showAllGridHint();
      this.bagCombineNode.init();
    }
  },
  exitGridEditMode() {
    if (this.isGridEditMode) {
      this.isGridEditMode = false;
      this.btnConformGridEdit.active = false;
      BattleShopMgr.showShopBtns();
      BattleCardMgr.setAllHeroCardToBright();
      this.resetAllBagGrids();
      this.hideAllGridHint();
      AudioMgr.playEffect("ui_syn_Button");
    }
  },
  onAddBagGrid(t, e, i) {
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      var n = o[0] + e[0];
      var a = o[1] + e[1];
      if (this.bagData[n][a] === t) {
        this.bagData[n][a] = "on";
        var s = this.bagGridArray[n][a];
        s.node.active = true;
        s.setColor();
        s.setIconState(true);
      }
    }
  },
  onConfirmGridEdit() {
    this.exitGridEditMode();
    BattleCardMgr.applyGridCardToBag();
    BattleCardMgr.resetAllBagCardsToCardPanel();
    GlobalEvent.emit("ON_BAG_EXIT_GRID_EDIT");
  },
  onCombineNodeTouch(t) {
    this.isGridEditMode && this.bagCombineNode.onTouchItem(t);
  },
  onCombineNodeMove(t) {
    this.isGridEditMode && this.bagCombineNode.onMoveItem(t);
  },
  onCombineNodeMoveEnd(t) {
    this.isGridEditMode && this.bagCombineNode.onTouchEnd(t);
  },
  checkCombineNodeMoveIn(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      var r = [];
      var o = true;
      for (var n = 0; n < e.length; n++) {
        var a = e[n];
        var s = a[0] + i[0];
        var c = a[1] + i[1];
        if (s < 0 || s >= this.rowCount || c < 0 || c >= this.colCount) {
          o = false;
        } else {
          var h = this.bagData[s][c];
          if ("on" !== h && "off" !== h && BattleCardMgr.getBattleCard(h).cardType === Define.BATTLE_CARD_TYPE.GRID) {
            o = false;
            continue;
          }
          r.push([s, c]);
        }
      }
      if (o) {
        this.setGridHintsColor(r, this.greenColor);
      } else {
        this.setGridHintsColor(r, this.redColor);
      }
    } else {
      this.clearGridHintsColor();
    }
  },
  checkCombineNodeMoveEnd(t, e) {
    var i = this.getBagIndex(t);
    if (i) {
      for (var r = 0; r < e.length; r++) {
        var o = e[r];
        var n = o[0] + i[0];
        var a = o[1] + i[1];
        if (n < 0 || n >= this.rowCount || a < 0 || a >= this.colCount) {
          return;
        }
        var s = this.bagData[n][a];
        if ("on" !== s && "off" !== s && BattleCardMgr.getBattleCard(s).cardType === Define.BATTLE_CARD_TYPE.GRID) {
          return;
        }
      }
      return i;
    }
  },
  clearBagData(t, e) {
    for (var i = 0; i < e.length; i++) {
      var r = e[i];
      var o = r[0] + t[0];
      var n = r[1] + t[1];
      if (o < 0 || o >= this.rowCount || n < 0 || n >= this.colCount) {
        return;
      }
      this.bagData[o][n] = "off";
    }
  },
  setBagGridsData(t, e, i) {
    for (var r = 0; r < e.length; r++) {
      var o = e[r];
      var n = o[0] + t[0];
      var a = o[1] + t[1];
      if (n < 0 || n >= this.rowCount || a < 0 || a >= this.colCount) {
        return;
      }
      this.bagData[n][a] = i[r];
    }
  },
  getBagGridValue(t, e) {
    if (t < 0 || t >= this.rowCount || e < 0 || e >= this.colCount) {
      return null;
    } else {
      return this.bagData[t][e];
    }
  },
  hasHeroOrBagGridAround(t) {
    return this.bagSearchHelper.startSearch(t[0], t[1]);
  },
  getNeibourCardList(t) {
    return this.bagSearchHelper.getNeibourCardList(t[0], t[1]);
  },
  getAllGridCardsPosition() {},
  onDestroy() {
    window.BagMgr = null;
  }
});