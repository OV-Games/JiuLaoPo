var $z1Rules = require("Rules");
cc.Class({
  extends: cc.Component,
  damageAnalytics: null,
  totalDamage: null,
  properties: {},
  onLoad() {
    window.BattleAttackMgr = this;
    this.damageAnalytics = {};
    this.totalDamage = 0;
  },
  init(t) {
    undefined === t && (t = {});
    this.damageAnalytics = t.damageAnalytics || {};
    this.totalDamage = t.totalDamage || 0;
  },
  onBulletHitTarget(t, e, r) {
    if (e.entityType === Define.ENTITY_TYPE.PROPERTY_BOARD) {
      t.onHitTarget(e, 0);
      return void e.onBeHit(t);
    }
    if (!e.isDead()) {
      var o = $z1Rules.calcDamage(t, e);
      var n = $z1Rules.calcCrit(t, e);
      n && (o *= 2);
      var a = $z1Rules.calcRepelSpeed(t, e);
      var s = e.onBeHit(t, o, n, a, t.node.position);
      t.onHitTarget(e, s, r);
    }
  },
  onAttackTarget(t, e) {
    var r = $z1Rules.calcDamage(t, e);
    var o = $z1Rules.calcCrit(t, e);
    o && (r *= 2);
    var n = $z1Rules.calcRepelSpeed(t, e);
    var a = e.onBeHit(t, r, o, n);
    t.onHitTarget(e, a);
  },
  addDamageAnalytics(t, e) {
    this.totalDamage += e;
    this.damageAnalytics[t] = this.damageAnalytics[t] || 0;
    this.damageAnalytics[t] += e;
    GlobalEvent.emit("ON_DAMAGE_ANALYTICS_CHANGE");
  },
  getSaveData() {
    return {
      damageAnalytics: this.damageAnalytics,
      totalDamage: this.totalDamage
    };
  },
  onDestroy() {
    window.BattleAttackMgr = null;
  }
});