var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  reloadCD: null,
  reloadTime: null,
  attackInterval: null,
  attackCD: null,
  properties: {
    attackProgress: cc.ProgressBar
  },
  onInit() {
    this._super();
    this.attackProgress.node.active = false;
    this.stateComponent = this.getComponent("StateComponent");
    this.spineAnimComponent = this.getComponent("SpineAnimComponent");
    this.attackCD = 0;
    this.reloadCD = 0;
  },
  initAttackRange() {
    this.attackRange = this.owner.config.attackRange;
    this.visualRange = this.owner.config.visualRange;
    var t = this.owner.getAttackRangeModify();
    if (t > 0) {
      this.attackRange += t;
      this.visualRange += t;
    }
  },
  resetAttackCD() {
    this.attackInterval = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval);
    this.attackCD = this.attackInterval;
    this.updateAttackProgress();
  },
  checkAttackCD(t) {
    if (this.attackCD > 0) {
      var e = t;
      var i = this.owner.getProperty(Define.BATTLE_PROPERTY.attackSpeed) + this.owner.getProperty(Define.BATTLE_PROPERTY.actionSpeed);
      0 !== i && (e *= i / 100);
      TeamEnergyMgr.isEnergyEffective() && (e *= 2);
      this.attackCD -= e;
    }
  },
  checkReloadCD(t) {
    if (this.reloadCD > 0) {
      var e = t;
      var i = this.owner.getProperty(Define.BATTLE_PROPERTY.reloadSpeed) + this.owner.getProperty(Define.BATTLE_PROPERTY.actionSpeed);
      0 !== i && (e *= i / 100);
      TeamEnergyMgr.isEnergyEffective() && (e *= 2);
      this.reloadCD -= e;
      this.updateAttackProgress();
      return void (this.reloadCD <= 0 && this.reloadOver());
    }
  },
  updateAttackProgress() {},
  reloadOver() {},
  onDead() {
    this.stateComponent.switchState(Define.ROLE_STATE.DEAD);
    this.attackProgress.node.active = false;
  },
  onBattleModeChanged() {
    if (BattleMgr.isInBattle()) {
      this.attackProgress.node.active = true;
    } else {
      this.attackProgress.node.active = false;
    }
  },
  onAnimAttack() {},
  onAttackEnd() {
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  onRevive() {
    this.attackProgress.node.active = true;
  },
  onDeadEnd() {
    this.owner.onDeadEnd();
  },
  onAnimEnd() {
    if (BattleMgr.isInBattle()) {
      switch (this.stateComponent.state) {
        case Define.ROLE_STATE.ATTACK:
          this.onAttackEnd();
          break;
        case Define.ROLE_STATE.DEAD:
          this.onDeadEnd();
      }
    }
  },
  setToAttack() {
    this.resetAttackCD();
    this.emitEvent("ON_START_ATTACK");
    this.stateComponent.switchState(Define.ROLE_STATE.ATTACK);
  },
  onUse() {
    this._super();
    this.onEvent("ON_ANIM_END", this.onAnimEnd);
    this.onEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.onEvent("ON_DEAD", this.onDead);
    this.onEvent("ON_REVIVE", this.onRevive);
    GlobalEvent.on("SWITCH_BATTLE_MODE", this.onBattleModeChanged, this);
    GlobalEvent.on("SWITCH_BAG_MODE", this.onBattleModeChanged, this);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
    this.offEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.offEvent("ON_DEAD", this.onDead);
    this.offEvent("ON_REVIVE", this.onRevive);
    GlobalEvent.off("SWITCH_BATTLE_MODE", this.onBattleModeChanged, this);
    GlobalEvent.off("SWITCH_BAG_MODE", this.onBattleModeChanged, this);
  }
});