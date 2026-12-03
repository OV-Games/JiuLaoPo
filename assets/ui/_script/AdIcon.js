cc.Class({
  extends: cc.Component,
  properties: {
    adIcon: cc.Sprite
  },
  onLoad() {
    this.adIcon || (this.adIcon = this.getComponent(cc.Sprite));
    this.updateIcon();
    GlobalEvent.on("UPDATE_ECONOMIC_" + Define.ITEM.AD_TICKET, this.updateIcon, this);
  },
  updateIcon() {
    if (ItemMgr.getItemQuantity(Define.ITEM.AD_TICKET) > 0) {
      AssetMgr.loadIconTexture(this.adIcon, ItemMgr.getItemIcon(Define.ITEM.AD_TICKET));
      this.adIcon.node.setScale(.8);
    } else {
      AssetMgr.loadIconTexture(this.adIcon, "ui_n_ad");
      this.adIcon.node.setScale(1);
    }
  },
  setIcon(t) {
    if (t) {
      this.updateIcon();
    } else {
      AssetMgr.loadIconTexture(this.adIcon, "ui_n_ad");
      this.adIcon.node.setScale(1);
    }
  }
});