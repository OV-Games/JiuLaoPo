cc.Class({
  extends: cc.Component,
  tcoIconList: null,
  properties: {
    energyBar: cc.Sprite,
    energyTipAnimation: cc.Animation,
    tcoIconPrefab: cc.Prefab,
    tcoIconListPanel: cc.Node
  },
  onLoad() {
    this.tcoIconList = {};
    GlobalEvent.on("TEAM_ENERGY_CHANGE", this.onTeamEnergyChanged, this);
    GlobalEvent.on("ON_BATTLE_TCO_INIT", this.onBattleTcoInit, this);
    GlobalEvent.on("ON_BATTLE_TCO_CHOSEN", this.onBattleTcoChosen, this);
    GlobalEvent.on("ON_TEAM_ENERGY_EMPTY", this.onTeamEnergyEmpty, this);
    this.energyTipAnimation.on("finished", this.onEnergyTipAnimFinished, this);
    this.energyTipAnimation.node.active = false;
  },
  onBattleTcoInit() {
    for (var t in BattleTcoMgr.tcoChosenList) {
      if (Object.prototype.hasOwnProperty.call(BattleTcoMgr.tcoChosenList, t)) {
        var e = BattleTcoMgr.tcoChosenList[t];
        this.addTcoIcon(t, e);
      }
    }
  },
  onBattleTcoChosen(t, e) {
    this.addTcoIcon(t, e);
  },
  addTcoIcon(t, e) {
    if (BattleMgr.stageType != Define.STAGE_TYPE.ENDLESS) {
      var i = this.getTcoIcon(t);
      i.getComponent("BattleTcoIcon").init(t, e);
      i.parent = this.tcoIconListPanel;
      i.scale = .6;
      this.tcoIconList[t] = i;
    }
  },
  getTcoIcon(t) {
    if (this.tcoIconList[t]) {
      return this.tcoIconList[t];
    }
    var e = cc.instantiate(this.tcoIconPrefab);
    this.tcoIconList[t] = e;
    return e;
  },
  onTeamEnergyChanged() {
    this.updateEnergyBar();
  },
  updateEnergyBar() {
    this.energyBar.fillRange = TeamEnergyMgr.getEnergyPercent();
  },
  onTeamEnergyEmpty() {
    this.energyTipAnimation.node.active = true;
    this.energyTipAnimation.play();
  },
  onEnergyTipAnimFinished() {
    this.energyTipAnimation.node.active = false;
  },
  onDestroy() {
    GlobalEvent.off("ON_TEAM_ENERGY_EMPTY", this.onTeamEnergyEmpty, this);
    GlobalEvent.off("ON_BATTLE_TCO_CHOSEN", this.onBattleTcoChosen, this);
    GlobalEvent.off("TEAM_ENERGY_CHANGE", this.onTeamEnergyChanged, this);
    GlobalEvent.off("ON_BATTLE_TCO_INIT", this.onBattleTcoInit, this);
  }
});