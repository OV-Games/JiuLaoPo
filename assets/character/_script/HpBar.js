cc.Class({
  extends: cc.Component,
  properties: {
    hpBar: cc.ProgressBar,
    armorBar: cc.Sprite,
    hpLabel: cc.Label
  },
  updateHpBar(t, e) {
    if (this.hpBar) {
      if (t > 0) {
        this.hpBar.progress = t;
        if (BattleMgr.isInBattle()) {
          this.hpBar.node.active = true;
        } else {
          this.hpBar.node.active = false;
        }
      } else {
        this.hpBar.node.active = false;
      }
    }
    if (this.hpLabel) {
      if (Utils.isNull(e)) {
        this.hpLabel.string = "";
      } else {
        e = Math.round(e);
        this.hpLabel.string = e;
      }
    }
  },
  updateArmorBar(t) {
    if (this.armorBar) {
      if (t > 0) {
        this.armorBar.node.active = true;
        this.armorBar.fillRange = t;
      } else {
        this.armorBar.node.active = false;
      }
    }
  }
});