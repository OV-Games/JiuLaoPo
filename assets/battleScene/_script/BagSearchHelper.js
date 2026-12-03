cc.Class({
  extends: cc.Component,
  rowCount: null,
  colCount: null,
  searchRecord: null,
  searchPath: null,
  properties: {},
  init(t, e) {
    this.rowCount = t;
    this.colCount = e;
    this.searchRecord = [];
    for (var i = 0; i < t; i++) {
      this.searchRecord[i] = [];
      for (var r = 0; r < e; r++) {
        this.searchRecord[i][r] = false;
      }
    }
    this.searchPath = [];
    this.searchPath.push([0, -1]);
    this.searchPath.push([1, 0]);
    this.searchPath.push([0, 1]);
    this.searchPath.push([-1, 0]);
  },
  resetRecord() {
    for (var t = 0; t < this.searchRecord.length; t++) {
      for (var e = 0; e < this.searchRecord[t].length; e++) {
        this.searchRecord[t][e] = false;
      }
    }
  },
  startSearch(t, e) {
    this.resetRecord();
    return this.search(t, e);
  },
  search(t, e) {
    if (this.searchRecord[t][e]) {
      return false;
    }
    this.searchRecord[t][e] = true;
    for (var i = 0; i < this.searchPath.length; i++) {
      var r = this.searchPath[i];
      var o = t + r[0];
      var n = e + r[1];
      if (!(o < 0 || o >= this.rowCount || n < 0 || n >= this.colCount || this.searchRecord[o][n])) {
        var a = BagMgr.getBagGridValue(o, n);
        if (null != a) {
          if ("on" === a) {
            return true;
          }
          if ("off" !== a) {
            if (BattleCardMgr.getBattleCard(a).cardType === Define.BATTLE_CARD_TYPE.HERO) {
              return true;
            }
            if (this.search(o, n)) {
              return true;
            }
          }
        }
      }
    }
    return false;
  },
  getNeibourCardList(t, e) {
    var i = [];
    for (var r = 0; r < this.searchPath.length; r++) {
      var o = this.searchPath[r];
      var n = t + o[0];
      var a = e + o[1];
      if (!(n < 0 || n >= this.rowCount || a < 0 || a >= this.colCount)) {
        var s = BagMgr.getBagGridValue(n, a);
        null != s && "on" !== s && "off" !== s && i.indexOf(s) < 0 && i.push(s);
      }
    }
    return i;
  }
});