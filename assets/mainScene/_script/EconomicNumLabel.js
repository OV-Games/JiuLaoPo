cc.Class({
  extends: cc.Component,
  properties: {
    label: cc.Label,
    resourceType: ""
  },
  onLoad() {
    if (!Utils.isStringNull(this.resourceType)) {
      GlobalEvent.on("UPDATE_ECONOMIC_" + this.resourceType, this.onEconomicUpdate, this);
      this.onEconomicUpdate(ItemMgr.getItemQuantity(this.resourceType));
    }
  },
  onEconomicUpdate(t) {
    this.label.setTargetNum(t);
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});