var $z1GameItem = require("GameItem");
cc.Class({
  extends: $z1GameItem,
  properties: {},
  onLoad() {
    this.registClass(Define.ITEM_TYPE.RANDOM_ITEM);
  },
  onAdd(t, e, i, n) {
    if (!i || "string" != typeof i) {
      return [];
    }
    var r = i.split("|");
    var o = r[0];
    var a = parseInt(r[1] || 1) || 1;
    var s = parseInt(r[2] || 2) || 2;
    var c = 0;
    var u = [];
    for (var l = 0; l < e; l++) {
      c += Utils.normalDistribution(2.5, 1.5, a, s);
    }
    u.push({
      id: o,
      quantity: c
    });
    return ItemMgr.addItems(u, n);
  }
});