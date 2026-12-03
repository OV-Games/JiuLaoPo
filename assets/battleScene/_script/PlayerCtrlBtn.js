cc.Class({
  extends: cc.Component,
  _touchId: null,
  properties: {
    sprite: cc.Sprite,
    normalSprite: cc.SpriteFrame,
    pressedSprite: cc.SpriteFrame
  },
  onLoad() {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    this.sprite.spriteFrame = this.normalSprite;
  },
  getTouch(t) {
    var e = t.getTouches();
    for (var i = 0; i < e.length; i++) {
      var r = e[i];
      if (r.getID() == this._touchId) {
        return r;
      }
    }
  },
  onTouchStart(t) {
    var e = t.getTouches()[0];
    this._touchId = e.getID();
    this.sprite.spriteFrame = this.pressedSprite;
    TeamEnergyMgr.startUseEnergy();
  },
  onTouchEnd(t) {
    if (this.getTouch(t)) {
      this.sprite.spriteFrame = this.normalSprite;
      TeamEnergyMgr.stopUseEnergy();
    }
  }
});