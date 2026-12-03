var $z1BattleEntity = require("BattleEntity");
cc.Class({
  extends: $z1BattleEntity,
  battleCard: null,
  properties: {},
  init(t, e) {
    this._super(t, e);
    this.cardId = t.cardId;
  },
  onInit() {
    this.setHpFull();
    this.armor = 0;
    this._super();
    if (this.data.buffList) {
      for (var t = 0; t < this.data.buffList.length; t++) {
        var e = this.data.buffList[t];
        this.addBuff(e);
      }
    }
  },
  onStartBattle() {
    this.setHpFull();
    this.armor = 0;
    for (var t = 0; t < this.battleComponents.length; t++) {
      this.battleComponents[t].onStartBattle();
    }
  },
  onBattleEnd() {
    for (var t = 0; t < this.battleComponents.length; t++) {
      this.battleComponents[t].onBattleEnd();
    }
  },
  checkDead() {
    this.isDead() && this.emitEvent("ON_DYING", this);
    this.isDead() && this.onDead();
  },
  onDead() {
    this._super();
    this.battleCard && this.battleCard.hideGrid();
  },
  onDeadEnd() {
    this._super();
    BattleMgr.onHeroDead(this);
  },
  showDamageNumFx(t, e) {
    this.showFx("damageNum_a", e);
  },
  onMaxHpChanged(t, e) {
    this._super(t, e);
    window.TeamHpMgr && TeamHpMgr.onHeroMaxHpChanged(t, e);
  },
  onHpChanged(t, e) {
    this._super(t, e);
    window.TeamHpMgr && TeamHpMgr.onHeroHpChanged(t, e);
  },
  onArmorChanged(t, e) {
    this._super(t, e);
    window.TeamHpMgr && TeamHpMgr.onHeroArmorChanged(t, e);
  },
  onHitTarget(t, e) {
    this._super(t, e);
    BattleAttackMgr.addDamageAnalytics(this.cardId, e);
  },
  setToDown() {
    this.getComponent("StateComponent").forceSetState(Define.ROLE_STATE.DOWN);
  }
});