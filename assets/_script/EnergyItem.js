var $z1GameItem = require("GameItem");
cc.Class({
  extends: $z1GameItem,
  EnergyMgr: null,
  properties: {},
  onLoad() {
    this.EnergyMgr = Utils.getRootModel("EnergyMgr");
    this.registClass(Define.ITEM_TYPE.ENERGY);
  },
  onAdd(t, e, i) {
    this.EnergyMgr.addEnergy(e);
    return [{
      id: t,
      quantity: e,
      params: i
    }];
  },
  getQuantity() {
    return this.EnergyMgr.energy;
  }
});