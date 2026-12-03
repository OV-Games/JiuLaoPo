var $z1MagicUnit = require("MagicUnit");
cc.Class({
  extends: $z1MagicUnit,
  properties: {},
  onCollisionEnter(t) {
    var e = t.node.getComponent("BattleEntityCollider");
    if (e) {
      this.node.zIndex = e.entity.node.zIndex + 1;
      BattleAttackMgr.onBulletHitTarget(this, e.entity, t.node);
    }
  }
});