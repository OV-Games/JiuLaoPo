var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  data: null,
  closeCallback: null,
  itemIconList: null,
  properties: {
    rewardNode1: cc.Node,
    rewardNode2: cc.Node
  },
  onLoad() {
    this.ItemMgr = Utils.getRootModel("ItemMgr");
    this.itemIconList = [];
  },
  onInit(t) {
    this.data = t;
    var e = t.itemList;
    if (e) {
      AudioMgr.playEffect("ui_main_reward");
      this.updateRewardNode(e);
      this.updateItemList(e);
    }
  },
  updateItemList(t) {
    var e = this;
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      this.ItemMgr.generateItemIcon(n, null, function (t) {
        t.setParent(e.rewardNode);
        e.itemIconList.push(t.getComponent("ItemIcon"));
      });
    }
  },
  updateRewardNode(t) {
    if (t.length > 5) {
      this.rewardNode = this.rewardNode2;
    } else {
      this.rewardNode = this.rewardNode1;
    }
  },
  onClosed() {
    for (var t = 0; t < this.itemIconList.length; t++) {
      this.itemIconList[t].removeSelf();
    }
    this.itemIconList = [];
  },
  onPressedClaim() {
    this.closePanel();
  }
});