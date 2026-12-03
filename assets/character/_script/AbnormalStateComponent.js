var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateFxList: null,
  properties: {},
  update(t) {
    if (BattleMgr.isInBattle() && !BattleMgr.isPause) {
      for (var e in this.owner.abnormalStateList) {
        if (Object.prototype.hasOwnProperty.call(this.owner.abnormalStateList, e)) {
          var i = this.owner.abnormalStateList[e];
          if (i > 0) {
            this.owner.abnormalStateList[e] = i - t;
            this.owner.abnormalStateList[e] <= 0 && this.owner.removeAbnormalState(e);
          }
        }
      }
    }
  },
  onAbnormalStateChanged(t, e) {
    if (e > 0) {
      switch (t) {
        case Define.BATTLE_ABNORMAL_STATE.STUN:
          this.addStateFx(t, "FxStun");
      }
    } else if (this.stateFxList[t]) {
      this.stateFxList[t].removeSelf();
      delete this.stateFxList[t];
    }
  },
  addStateFx(t, e) {
    var i = this;
    this.stateFxList[t] || this.owner.showFx(e, {
      initCallback(e) {
        i.onFxInit(t, e);
      }
    });
  },
  onFxInit(t, e) {
    this.stateFxList[t] && this.stateFxList[t].removeSelf();
    if (this.owner.isDead()) {
      e.removeSelf();
    } else {
      this.stateFxList[t] = e;
    }
  },
  onUse() {
    this._super();
    this.onEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
    this.stateFxList = [];
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_ABNORMAL_STATE_CHANGED", this.onAbnormalStateChanged);
    for (var t in this.stateFxList) {
      Object.prototype.hasOwnProperty.call(this.stateFxList, t) && this.stateFxList[t].removeSelf();
    }
    this.stateFxList = [];
  }
});