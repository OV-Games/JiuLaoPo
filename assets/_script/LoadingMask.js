cc.Class({
  extends: cc.Component,
  showTime: null,
  properties: {
    maskNode: cc.Node
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    this.node.zIndex = cc.macro.MAX_ZINDEX;
    window.LoadingMask = this;
    this.showTime = 0;
    this.hide();
  },
  show() {
    this.maskNode.active = true;
    this.showTime = 10;
  },
  update(t) {
    if (this.showTime > 0) {
      this.showTime -= t;
      this.showTime <= 0 && this.hide();
    }
  },
  hide() {
    this.maskNode.active = false;
  },
  onDestroy() {
    cc.game.removePersistRootNode(this.node);
    window.LoadingMask = null;
  }
});