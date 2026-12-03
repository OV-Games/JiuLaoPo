cc.Class({
  extends: cc.Component,
  properties: {
    energyNode: cc.Node,
    gemNode: cc.Node,
    coinNode: cc.Node,
    adTicketNode: cc.Node
  },
  onLoad() {
    this.node.on("ON_NAVIGATE_TO_MODULE", this.onSwitchNavigationItem, this);
  },
  onSwitchNavigationItem(t) {
    switch (t.getUserData().item.node.name) {
      case "NavigationCard":
        this.shoNodes(false, true, true, false);
        break;
      case "NavigationShop":
        this.shoNodes(false, true, true, true);
        break;
      case "NavigationStage":
        this.shoNodes(true, false, false, false);
        break;
      case "NavigationEndless":
        this.shoNodes(false, false, false, false);
    }
  },
  shoNodes(t, e, i, o) {
    this.energyNode.active = t;
    this.coinNode.active = e;
    this.gemNode.active = i;
    this.adTicketNode.active = o;
  }
});