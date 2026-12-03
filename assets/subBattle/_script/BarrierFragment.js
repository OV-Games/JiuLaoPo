cc.Class({
  extends: cc.Component,
  originalX: null,
  properties: {
    sprite: cc.Sprite
  },
  onLoad() {
    this.originalX = this.node.x;
  },
  init(t) {
    this.sprite.spriteFrame = t;
  },
  onHit() {
    this.node.stopAllActions();
    this.node.x = this.originalX;
    cc.tween(this.node).by(.05, {
      x: -5
    }).by(.05, {
      x: 5
    }).start();
  }
});