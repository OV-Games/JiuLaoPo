var $z1TimerLabel = require("TimerLabel");
cc.Class({
  extends: $z1TimerLabel,
  EnergyMgr: null,
  properties: {
    valueLabel: cc.Label
  },
  onLoad() {
    this.EnergyMgr = Utils.getRootModel("EnergyMgr");
    GlobalEvent.on("PLAY_POINT_CHANGED", this.updateEnergy, this);
  },
  start() {
    this.updateEnergy();
  },
  updateEnergy() {
    if (this.EnergyMgr) {
      if (this.EnergyMgr.isEnergyFull()) {
        this.getTimerLabel().string = "";
      } else {
        this.startTimer(this.EnergyMgr.getNextEnergyTime() + 1);
      }
      this.valueLabel.setTargetNum(this.EnergyMgr.energy, this.EnergyMgr.max_energy);
    }
  },
  onDestroy() {
    GlobalEvent.off("PLAY_POINT_CHANGED", this.updateEnergy, this);
  }
});