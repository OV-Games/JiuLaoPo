cc.Class({
  extends: cc.Component,
  data: null,
  pressedCallback: null,
  properties: {
    bgSprite: cc.Sprite,
    iconSprite: cc.Sprite,
    quantityLabel: cc.Label,
    checkedNode: cc.Node
  },
  init(t, e) {
    this.pressedCallback = e;
    this.data = t;
    this.node.active = true;
    this.updateIcon();
    this.updateQuantity(t.quantity);
    this.updateBtnActive();
    if (this.checkedNode) {
      if (t.checked) {
        this.checkedNode.active = true;
      } else {
        this.checkedNode.active = false;
      }
    }
  },
  updateIcon() {
    AssetMgr.loadIconTexture(this.iconSprite, ItemMgr.getItemIcon(this.data.id, this.data.params));
    AssetMgr.loadIconTexture(this.bgSprite, ItemMgr.getItemQualityBg(this.data.id, this.data.params));
  },
  updateQuantity(t) {
    if (this.quantityLabel) {
      if (t) {
        this.quantityLabel.node.active = true;
        this.quantityLabel.string = "×" + Utils.getNumStrWithUnit(t, 1, 1e4);
      } else {
        this.quantityLabel.node.active = false;
      }
    }
  },
  updateBtnActive() {
    this.node.getComponent(cc.Button).enabled = null != this.pressedCallback;
  },
  getItemType() {
    return ItemMgr.getItemType(this.data.id);
  },
  onPressed(t) {
    this.pressedCallback && this.pressedCallback(this.data, t);
  },
  setChecked(t) {
    this.checkedNode && (this.checkedNode.active = t);
  },
  removeSelf() {
    ItemMgr.removeItemIcon(this.data, this.node);
  }
});