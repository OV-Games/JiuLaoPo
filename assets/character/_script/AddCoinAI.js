var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  stateComponent: null,
  properties: {},
  onInit() {
    this._super();
    this.resetAttackCD();
    this.onBattleModeChanged();
  },
  onStartBattle() {
    this._super();
    this.resetAttackCD();
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && this.makeCoin()));
  },
  makeCoin() {
    this.setToAttack();
    var t = this.owner.getProperty(Define.BATTLE_PROPERTY.attack);
    var e = this.owner.getProperty(Define.BATTLE_PROPERTY.critRate);
    e > 0 && Utils.random(1e4) <= 100 * e && (t *= 2);
    this.playFireFx(function () {
      BattleCoinMgr.addCoin(t);
    });
  },
  playFireFx(t) {
    var e = this.owner.config.fireFx;
    if (e) {
      var i = {};
      i.templateId = e;
      i.launcher = this.owner;
      i.position = this.owner.worldPosition.sub(BattleMgr.getCameraOffset());
      i.zIndex = 999;
      i.removeCallback = t;
      BattleFxMgr.newBattleFx(e, i);
    }
  },
  checkAttackCD(t) {
    this._super(t);
    this.updateProgress();
  },
  updateProgress() {
    if (this.attackCD <= 0) {
      this.attackProgress.progress = 1;
    } else {
      this.attackProgress.progress = 1 - this.attackCD / this.attackInterval;
    }
  }
});