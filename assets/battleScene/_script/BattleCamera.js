cc.Class({
  extends: cc.Component,
  properties: {
    camera: cc.Camera
  },
  shake(t) {
    this.camera.node.stopActionByTag(11);
    t = t || 1;
    var e = [];
    this.camera.node.y = 0;
    for (var i = 0; i < t; i++) {
      e.push(cc.moveBy(.05, 0, 5));
      e.push(cc.moveBy(.05, 0, -5));
    }
    var r = cc.sequence(e);
    r.setTag(11);
    this.camera.node.runAction(r);
  },
  moveBy(t, e, i, r) {
    var o = this.camera.node.x + t;
    var n = this.camera.node.y + e;
    cc.Tween.stopAllByTarget(this.camera.node);
    cc.tween(this.camera.node).to(i, {
      x: o,
      y: n
    }).call(function () {
      r && r();
      GlobalEvent.emit("BATTLE_CAMERA_MOVE_OVER");
    }).start();
  },
  getOffset() {
    return this.camera.node.getPosition();
  },
  changeX(t) {
    this.camera.node.x += t;
  },
  reset() {
    var t = this.camera.node.getPosition();
    this.camera.node.setPosition(0, 0);
    GlobalEvent.emit("BATTLE_CAMERA_RESET", t);
    return t;
  },
  setScale(t, e, i) {
    cc.Tween.stopAllByTarget(this.camera);
    if (!e || e <= 0) {
      this.camera.zoomRatio = t;
      i && i();
    } else {
      cc.tween(this.camera).to(e, {
        zoomRatio: t
      }).call(function () {
        i && i();
      }).start();
    }
  },
  getScale() {
    return this.camera.zoomRatio;
  }
});