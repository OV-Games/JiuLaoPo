var $z1RoomEventExecutor = require("RoomEventExecutor");
cc.Class({
  extends: $z1RoomEventExecutor,
  properties: {},
  onLoad() {
    this.loongStatisticsTab = {};
  },
  newLoongHead(t, e, i, r, o, n) {
    r = null == r || null == r ? Define.MONSTER_START_MAX_X - 40 : this.parseFloatParams(r);
    this.ChangeLoongCount(e, -1);
    MonsterMgr.newLoongHead(t, e, i, r, o, n);
  },
  newLoongNode(t, e, i, r, o, n, a, s, c) {
    n = null == n || null == n ? Define.MONSTER_START_MAX_X - 40 : this.parseFloatParams(n);
    this.ChangeLoongCount(r, -1);
    Utils.isInteger(a) && a > 0 && BattleMgr.setLoongSpeed(r, a, s);
    var h = MonsterMgr.loongRoot[r].children;
    h[h.length - 1];
    MonsterMgr.newLoongNode(t, e, i, r, o, n, c);
  },
  ChangeLoongCount(t, e) {
    this.loongStatisticsTab[t] = (this.loongStatisticsTab[t] || 0) + e;
  },
  isOver(t) {
    return (this.loongStatisticsTab[t] || 0) <= 0;
  }
});