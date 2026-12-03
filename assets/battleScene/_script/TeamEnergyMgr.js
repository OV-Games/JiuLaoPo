cc.Class({
  extends: cc.Component,
  _isEnergyOn: null,
  _energy: null,
  properties: {
    energy: {
      visible: false,
      get() {
        return this._energy;
      },
      set(t) {
        this._energy = t;
        GlobalEvent.emit("TEAM_ENERGY_CHANGE", t);
      }
    },
    isEnergyOn: {
      visible: false,
      get() {
        return this._isEnergyOn;
      },
      set(t) {
        this._isEnergyOn = t;
        GlobalEvent.emit("TEAM_ENERGY_STATE_CHANGED", t);
      }
    }
  },
  onLoad() {
    window.TeamEnergyMgr = this;
  },
  init(t) {
    undefined === t && (t = {});
    this.energy = t.energy || Math.floor(Define.BATTLE_TEAM_ENERGY_MAX / 2);
  },
  onStartBattle() {
    this.isEnergyOn = false;
  },
  update(t) {
    if (BattleMgr.isInBattle() && !BattleMgr.isPause) {
      if (this.isEnergyOn) {
        this.energy -= t * Define.BATTLE_TEAM_ENERGY_CONSUME_SPEED;
        this.energy = Math.max(this.energy, 0);
        if (this.energy <= 0) {
          this.stopUseEnergy(), GlobalEvent.emit("ON_TEAM_ENERGY_EMPTY");
        }
      } else {
        this.energy += t * Define.BATTLE_TEAM_ENERGY_RECOVER_SPEED;
        this.energy = Math.min(this.energy, Define.BATTLE_TEAM_ENERGY_MAX);
      }
    }
  },
  addEnergy(t) {
    var e = this._energy + t;
    this.energy = Math.min(e, Define.BATTLE_TEAM_ENERGY_MAX);
  },
  startUseEnergy() {
    this.isEnergyOn = true;
  },
  stopUseEnergy() {
    this.isEnergyOn = false;
  },
  isEnergyEffective() {
    return !!BattleMgr.isInBattle() && !(this.energy <= 0) && this.isEnergyOn;
  },
  isEnergyFull() {
    return this.energy >= Define.BATTLE_TEAM_ENERGY_MAX;
  },
  getEnergyPercent() {
    return this.energy / Define.BATTLE_TEAM_ENERGY_MAX;
  },
  getSaveData() {
    return {
      energy: this.energy
    };
  },
  onDestroy() {
    window.TeamEnergyMgr = null;
  }
});