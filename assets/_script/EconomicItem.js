var $z1GameItem = require("GameItem");
cc.Class({
  extends: $z1GameItem,
  EconomicMgr: null,
  properties: {},
  onLoad() {
    this.registClass(Define.ITEM_TYPE.ECONOMIC);
    this.EconomicMgr = Utils.getRootModel("EconomicMgr");
  },
  onAdd(t, e, i) {
    var n = t;
    this.EconomicMgr.addResource(n, e);
    return [{
      id: t,
      quantity: e,
      params: i
    }];
  },
  canAdd(t, e) {
    return e;
  },
  canDeduct(t, e) {
    var i = {};
    i[t] = e;
    return this.EconomicMgr.canPay(i);
  },
  onDeduct(t, e) {
    var i = t;
    return this.EconomicMgr.consumeResource(i, e);
  },
  getQuantity(t) {
    var e = t;
    return this.EconomicMgr.getResource(e);
  }
});