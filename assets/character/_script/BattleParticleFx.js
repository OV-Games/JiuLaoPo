var $z1BattleFx = require("BattleFx");
cc.Class({
  extends: $z1BattleFx,
  properties: {
    particle: cc.ParticleSystem
  },
  onAddToScene() {
    if (this.playAnimOnLoad) {
      this.particle.resetSystem();
    } else {
      this.particle.stopSystem();
      this.hideEffect();
    }
  }
});