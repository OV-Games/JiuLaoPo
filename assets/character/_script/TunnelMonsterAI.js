var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  animationComponent: null,
  target: null,
  attackCD: null,
  aiCd: null,
  properties: {},
  onInit() {
    this._super();
    this.aiCd = 0;
    this.attackCD = 0;
    this.stateComponent = this.getComponent("StateComponent");
    this.animationComponent = this.getComponent("SpineAnimComponent");
    var t = this.owner.worldPosition;
    this.owner.setTargetPosition(cc.v2(t.x - 1e3, t.y));
    this.updateTarget();
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.aiCd -= t;
      this.attackCD -= t;
      if (!(this.aiCd > 0 || !this.canExecuteAi())) {
        this.aiCd = this.owner.config.aiInterval || 0, this.updateTarget(), this.isTargetInAttackRange() ? this.attackCD <= 0 ? this.stateComponent.switchState(Define.ROLE_STATE.ATTACK) && (this.attackCD = this.owner.config.attackInterval) : this.stateComponent.switchState(Define.ROLE_STATE.IDLE) : this.stateComponent.switchState(Define.ROLE_STATE.WALK), this.checkOutOfView();
      }
    }
  },
  checkOutOfView() {
    this.node.x < 100 && this.owner.killSelf();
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
  updateTarget() {
    if ((!this.target || this.target.isDead()) && !this.target) {
      var t = BattleMgr.hero.worldPosition;
      var e = this.owner.worldPosition;
      if (Math.abs(t.x - e.x) <= this.owner.config.visualRange) {
        this.owner.setTargetPosition(cc.v2(t.x, t.y));
        this.target = BattleMgr.hero;
      }
    }
  },
  onAnimAttack() {
    this.isTargetInAttackRange() && BattleAttackMgr.onAttackTarget(this.owner, this.target);
  },
  isTargetInAttackRange() {
    if (!this.target || this.target.isDead()) {
      return false;
    }
    var t = this.owner.worldPosition;
    var e = this.target.worldPosition.sub(t);
    var i = this.owner.config.attackRange;
    return e.x * e.x + e.y * e.y <= i * i;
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
    this.target = null;
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
    this.offEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.offEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
  }
});