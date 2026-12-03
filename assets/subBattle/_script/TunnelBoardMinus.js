var $z1TunnelBoard = require("TunnelBoard");
cc.Class({
  extends: $z1TunnelBoard,
  _minusLeft: null,
  properties: {
    minusCount: 120,
    minusLeft: {
      visible: false,
      get() {
        return this._minusLeft || 0;
      },
      set(t) {
        this._minusLeft = t;
        this.updateLabel();
      }
    }
  },
  onLoad() {
    this.label.string = "×" + this.showNumber;
    this.minusLeft = this.minusCount;
  },
  onBeginContact(t, e, i) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    if (!(this.minusLeft <= 0)) {
      var n = i.node.getComponent("TunnelBullet");
      if (n) {
        n.removeSelf();
        this.minusLeft--;
        this.minusLeft <= 0 && this.remvoeSelf();
      }
    }
  },
  remvoeSelf() {
    // 延迟销毁，避免在碰撞检测过程中销毁节点
    this.scheduleOnce(function() {
      if (this.node && this.node.isValid) {
        this.node.destroy();
      }
    }, 0);
  },
  updateLabel() {
    this.label.string = "-" + this.minusLeft;
  }
});