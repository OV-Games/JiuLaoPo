var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  properties: {
    fxNode: cc.Node
  },
  update() {
    if (this.owner.isDead()) {
      this.fxNode.active = false;
    } else if (TeamEnergyMgr.isEnergyEffective()) {
      this.fxNode.active = true;
    } else {
      this.fxNode.active = false;
    }
  }
});