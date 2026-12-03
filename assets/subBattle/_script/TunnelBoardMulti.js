var $z1TunnelBoard = require("TunnelBoard");
cc.Class({
  extends: $z1TunnelBoard,
  properties: {
    showNumber: 3,
    realMulti: 3,
    bulletInterval: 12
  },
  onLoad() {
    this.label.string = "×" + this.showNumber;
  },
  onEndContact(t, e, i) {
    var n = i.node.getComponent("TunnelBullet");
    n && !n.isBoardEffect(this) && this.copyBullet(n);
  },
  copyBullet(t) {
    t.onBoardEffect(this);
    var e = t.node.getComponent(cc.RigidBody).linearVelocity;
    var i = t.node.position;
    for (var n = 1; n < this.realMulti; n++) {
      var o = cc.instantiate(t.node);
      o.parent = t.node.parent;
      var s = Math.ceil(n / 2) * this.bulletInterval;
      o.x = 1 == (1 & n) ? i.x - s : i.x + s;
      o.y = i.y;
      o.getComponent("TunnelBullet").boardList = this.copyBoardList(t.boardList);
      o.getComponent(cc.RigidBody).linearVelocity = e;
    }
  },
  copyBoardList(t) {
    var e = [];
    for (var i = 0; i < t.length; i++) {
      e.push(t[i]);
    }
    return e;
  }
});