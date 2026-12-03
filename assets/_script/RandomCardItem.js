var $z1GameItem = require("GameItem");
cc.Class({
  extends: $z1GameItem,
  properties: {},
  onLoad() {
    this.registClass(Define.ITEM_TYPE.RANDOM_CARD);
  },
  onAdd(t, e, i, n) {
    var r = i;
    var o = [];
    var a = Utils.getRootModel("StageMgr").getCurrStage();
    var s = ConfigMgr.CardConfig;
    for (var c in s) {
      var u = s[c];
      "hero" == u.type && u.quality == r && u.chapter <= a && o.push(u.item);
    }
    var l = o.length;
    var h = {};
    for (var d = 0; d < e; d++) {
      var f = o[Utils.random(1, l) - 1];
      h[f] || (h[f] = 0);
      h[f] += 1;
    }
    var g = [];
    for (var p in h) {
      g.push({
        id: p,
        quantity: h[p]
      });
    }
    return ItemMgr.addItems(g, n);
  },
  getIconPrefab() {
    return "CardItemIcon";
  }
});