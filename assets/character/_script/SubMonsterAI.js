var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  animationComponent: null,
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
  update() {
    if (!BattleMgr.isPause && BattleMgr.isInBattle() && this.node.y <= Define.SUB_BATTLE_MIN_Y) {
      BattleAttackMgr.onAttackTarget(this.owner, BattleMgr.getHero());
      this.owner.killSelf();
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
  onUse() {
    this._super();
    this.onEvent("ON_ANIM_END", this.onAnimEnd);
    this.onEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
    this.offEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
  }
});