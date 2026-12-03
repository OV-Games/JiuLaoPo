var $z1MonsterMgr$$1 = require("MonsterMgr");
cc.Class({
  extends: $z1MonsterMgr$$1,
  properties: {},
  getMonsterProperties(t) {
    var e = RoomMgr.currRoomConfig;
    var i = {};
    i.maxHp = this.calculateMaxHp(t.maxHp, e.maxHp);
    i.attack = this.calculateAttack(t.attack, e.attack);
    i.defence = Math.round(t.defence * e.defence);
    i.repel = t.repel;
    i.antiRepel = t.antiRepel;
    i.penetrate = t.penetrate;
    i.antiPenetrate = t.antiPenetrate;
    i.speed = t.speed;
    i.attackInterval = t.attackInterval;
    i.bulletCount = t.bulletCount;
    return i;
  },
  calculateMaxHp(t) {
    var e = 100 + 200 * BattleMgr.currRoomIndex + 100 * Math.floor(BattleMgr.currRoomIndex / 5);
    return Math.round(t * e);
  },
  calculateAttack(t) {
    var e = 20 + 15 * BattleMgr.currRoomIndex + 10 * Math.floor(BattleMgr.currRoomIndex / 5);
    return Math.round(t * e);
  },
  calculateDefence(t, e) {
    var i = BattleMgr.currRoomIndex + 1;
    return Math.round(t * e * i);
  }
});