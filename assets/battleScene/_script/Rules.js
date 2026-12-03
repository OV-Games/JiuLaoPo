var i = {
  calcDamage(t, e) {
    var i = t.getProperty(Define.BATTLE_PROPERTY.attack) - e.getProperty(Define.BATTLE_PROPERTY.defence);
    var r = t.getProperty(Define.BATTLE_PROPERTY.damageMulti);
    var o = e.getTag();
    Utils.isStringNull(o) || (r += t.getProperty(o + "DamageMulti"));
    0 !== r && (i *= (100 + r) / 100);
    var n = e.getProperty(Define.BATTLE_PROPERTY.damageDeepen);
    0 !== n && (i *= (100 + n) / 100);
    if (Define.DAMAGE_RANDOM_RANGE && i > 1 / Define.DAMAGE_RANDOM_RANGE) {
      var a = i * Define.DAMAGE_RANDOM_RANGE;
      i += Utils.random(2 * a) - a;
    }
    return Math.max(Define.ATTACK_MIN_DAMAGE, i);
  },
  calcRepelSpeed(t, e) {
    return t.getProperty(Define.BATTLE_PROPERTY.repel) - e.getProperty(Define.BATTLE_PROPERTY.antiRepel);
  },
  calcCrit(t) {
    var e = t.getProperty(Define.BATTLE_PROPERTY.critRate);
    return !(e <= 0) && Utils.random(1e4) <= 100 * e;
  }
};
module.exports = i;