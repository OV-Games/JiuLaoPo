var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  properties: {},
  onInit() {
    this._super();
    this.resetAttackCD();
    this.onBattleModeChanged();
  },
  onStartBattle() {
    this._super();
    this.resetAttackCD();
    this.updateState();
  },
  updateState() {
    if (TeamEnergyMgr.isEnergyFull()) {
      this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
    } else {
      this.stateComponent.switchState(Define.ROLE_STATE.ATTACK);
    }
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle() && !this.owner.isDead()) {
      if (TeamEnergyMgr.isEnergyFull()) {
        this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
        return void (this.attackProgress.node.active = false);
      }
      this.stateComponent.state != Define.ROLE_STATE.ATTACK && this.stateComponent.switchState(Define.ROLE_STATE.ATTACK);
      this.checkAttackCD(t);
      this.attackCD <= 0 && this.addEnergy();
    }
  },
  addEnergy() {
    this.attackInterval = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval);
    this.attackCD = this.attackInterval;
    var t = this.owner.getProperty(Define.BATTLE_PROPERTY.attack);
    this.playFireFx(function () {
      TeamEnergyMgr.addEnergy(t);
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
    this.attackProgress.node.active = true;
    if (this.attackCD <= 0) {
      this.attackProgress.progress = 1;
    } else {
      this.attackProgress.progress = 1 - this.attackCD / this.attackInterval;
    }
  },
  onAttackEnd() {
    this.updateState();
  },
  onRevive() {
    this.updateState();
  }
});