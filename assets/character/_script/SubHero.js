var $z1BattleEntity = require("BattleEntity");
cc.Class({
  extends: $z1BattleEntity,
  properties: {},
  onInit() {
    this._super();
    this.node.scale = this.config.scale || 1;
    this.setHpFull();
  },
  checkDead() {
    this.isDead() && this.onDead();
  },
  onDeadEnd() {
    this._super();
    HeroMgr.onHeroDead(this);
  },
  showDamageNumFx(t, e) {
    this.showFx("damageNum_a", e);
  }
});