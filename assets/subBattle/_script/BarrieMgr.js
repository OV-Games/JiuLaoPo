var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  barrierList: null,
  properties: {
    pool: $z1ObjPool,
    modelRoot: cc.Node
  },
  onLoad() {
    window.BarrierMgr = this;
  },
  newBarrier(t, e, i) {
    var n = this;
    if (e && i) {
      var o = cc.v2(i, e);
      this.pool.getObj(t, function (t) {
        t.parent = n.modelRoot;
        t.position = o;
      });
    }
  },
  onDestroy() {
    window.BarrierMgr = null;
    GlobalEvent.targetOff(this);
  }
});