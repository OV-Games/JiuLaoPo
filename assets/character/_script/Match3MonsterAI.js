var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  animationComponent: null,
  target: null,
  properties: {},
  onInit() {
    this._super();
    this.aiCd = 0;
    this.attackCD = 0;
    this.stateComponent = this.getComponent("StateComponent");
    this.animationComponent = this.getComponent("SpineAnimComponent");
    this.owner.dir = Utils.getLeftDir();
    this.owner.speedX = -this.owner.getProperty("speed");
    this.owner.speedY = 0;
    this.target = null;
    this.stateComponent.switchState(Define.ROLE_STATE.WALK);
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle() && this.canExecuteAi()) {
      this.attackCD -= t;
      (!this.target || this.target.hp <= 0) && (this.target = BarrierMgr.getNearestBarrier(this.node.x, this.owner.config.attackRange));
      if (this.target) {
        this.owner.speedX = 0, this.attackCD <= 0 ? this.stateComponent.switchState(Define.ROLE_STATE.ATTACK) && (this.attackCD = this.owner.config.attackInterval) : this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
      } else {
        this.owner.speedX = -this.owner.getProperty("speed"), this.stateComponent.switchState(Define.ROLE_STATE.WALK);
      }
    }
  },
  canExecuteAi() {
    switch (this.stateComponent.state) {
      case Define.ROLE_STATE.ATTACK:
      case Define.ROLE_STATE.HIT:
      case Define.ROLE_STATE.DEAD:
        return false;
    }
    return !this.owner.isAbnormalState(Define.BATTLE_ABNORMAL_STATE.STUN);
  },
  onAnimAttack() {
    this.target && this.target.onBeHit(this.node.y);
  },
  onAnimEnd() {
    switch (this.stateComponent.state) {
      case Define.ROLE_STATE.ATTACK:
      case Define.ROLE_STATE.HIT:
        this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
    }
  },
  onAbnormalStateChanged(t, e) {
    if (e > 0) {
      switch (t) {
        case Define.BATTLE_ABNORMAL_STATE.STUN:
          this.stateComponent.forceSetState(Define.ROLE_STATE.IDLE);
      }
    }
  },
  onUse() {
    this._super();
    this.onEvent("ON_ANIM_END", this.onAnimEnd);
    this.onEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.onEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
    this.offEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.offEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
  }
});