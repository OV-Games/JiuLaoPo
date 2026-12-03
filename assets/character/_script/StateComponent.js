var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  _state: null,
  targetState: null,
  properties: {
    state: {
      visible: false,
      get() {
        return this._state;
      },
      set(t) {
        this.switchState(t);
      }
    }
  },
  init(t) {
    this._super(t);
    this._state = Define.ROLE_STATE.DOWN;
  },
  switchState(t) {
    return !!this.canSwitchState(t) && (this.targetState = t, true);
  },
  update() {
    if (this.targetState) {
      var t = this._state;
      this._state = this.targetState;
      this.targetState = null;
      this.emitEvent("ON_STATE_CHANGED", t, this._state);
    }
  },
  canSwitchState(t) {
    return !(this.targetState && Define.ROLE_STATE_WEIGHT[this.targetState] > Define.ROLE_STATE_WEIGHT[t]) && ConfigMgr.canChangeCharacterState(this._state, t);
  },
  forceSetState(t) {
    var e = this._state;
    this._state = t;
    this.targetState = null;
    this.emitEvent("ON_STATE_CHANGED", e, t);
  }
});