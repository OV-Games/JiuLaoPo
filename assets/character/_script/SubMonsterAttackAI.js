var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  animationComponent: null,
  aiCd: null,
  attackCD: null,
  properties: {},
  onInit() {
    this._super();
    this.aiCd = 0;
    this.attackCD = 0;
    this.stateComponent = this.getComponent("StateComponent");
    this.animationComponent = this.getComponent("SpineAnimComponent");
    var t = this.owner.worldPosition;
    this.owner.setTargetPosition(cc.v2(t.x, t.y - 2e3));
    this.stateComponent.switchState(Define.ROLE_STATE.WALK);
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle() && (this.aiCd -= t, this.attackCD -= t, !(this.aiCd > 0) && this.canExecuteAi())) {
      this.aiCd = this.owner.config.aiInterval || 0;
      if (this.node.y <= Define.SUB_BATTLE_MIN_Y) {
        var e = this.owner.worldPosition;
        this.owner.setTargetPosition(cc.v2(e.x, e.y));
        this.attackCD <= 0 && this.stateComponent.switchState(Define.ROLE_STATE.ATTACK) && (this.attackCD = this.owner.config.attackInterval || .5);
      } else {
        this.stateComponent.switchState(Define.ROLE_STATE.WALK);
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
  onAnimAttack() {
    BattleAttackMgr.onAttackTarget(this.owner, BattleMgr.getHero());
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