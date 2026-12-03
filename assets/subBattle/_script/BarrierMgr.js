var $z1Barrier = require("Barrier");
cc.Class({
  extends: cc.Component,
  properties: {
    barrierList: [$z1Barrier]
  },
  onLoad() {
    window.BarrierMgr = this;
  },
  init() {
    for (var t = 0; t < this.barrierList.length; t++) {
      this.barrierList[t].init();
    }
  },
  getNearestBarrier(t, e) {
    var i = null;
    var n = Number.MAX_VALUE;
    for (var o = 0; o < this.barrierList.length; o++) {
      var s = this.barrierList[o];
      if (s.hp > 0) {
        var r = Math.abs(s.node.x - t);
        if (r < n && r < e) {
          n = r;
          i = s;
        }
      }
    }
    return i;
  },
  onBarrierRuin() {
    for (var t = 0; t < this.barrierList.length; t++) {
      if (this.barrierList[t].hp > 0) {
        return;
      }
    }
    BattleMgr.onHeroDead();
  },
  onDestroy() {
    window.BarrierMgr = null;
  }
});