var $z1MagicUnit = require("MagicUnit");
cc.Class({
  extends: $z1MagicUnit,
  properties: {
    attackRange: 100
  },
  onAttack() {
    var t;
    var e = this.worldPosition;
    var i = this.attackRange;
    var n = this.launcher.getProperty(Define.BATTLE_PROPERTY.bombRangeMulti);
    n > 0 && (i *= 1 + n / 100);
    if ((t = this.launcher.entityType == Define.ENTITY_TYPE.HERO || this.launcher.entityType == Define.ENTITY_TYPE.LOONG_HERO ? MonsterMgr.getMonsterList(e, i) : HeroMgr.getHeroList(e, i)).length > 0) {
      for (var o = 0; o < t.length; o++) {
        var s = t[o];
        BattleAttackMgr.onBulletHitTarget(this, s);
      }
    }
  }
});