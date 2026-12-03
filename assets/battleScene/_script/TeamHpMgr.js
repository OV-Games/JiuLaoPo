cc.Class({
  extends: cc.Component,
  totalMaxHp: null,
  totalHp: null,
  totalArmor: null,
  properties: {
    hpLabel: cc.Label,
    hpBar: cc.ProgressBar,
    armorLabel: cc.Label,
    armorIcon: cc.Node,
    armorBar: cc.Sprite,
    hpImg: cc.Sprite
  },
  onLoad() {
    window.TeamHpMgr = this;
  },
  init() {
    this.totalMaxHp = 0;
    this.totalHp = 0;
    this.totalArmor = 0;
    for (var t = 0; t < HeroMgr.heroList.length; t++) {
      var e = HeroMgr.heroList[t];
      var i = e.getProperty("maxHp");
      this.totalMaxHp += i;
      this.totalHp += e.hp;
      this.totalArmor += e.armor;
    }
    this.updateHpBar();
    this.updateArmorBar();
  },
  onHeroArmorChanged(t, e) {
    var i = e - t;
    this.totalArmor += i;
    this.updateArmorBar();
  },
  onHeroHpChanged(t, e) {
    var i = e - t;
    this.totalHp += i;
    this.updateHpBar();
  },
  onHeroMaxHpChanged(t, e) {
    var i = e - t;
    this.totalMaxHp += i;
    this.updateHpBar();
    this.updateArmorBar();
  },
  updateHpBar() {
    if (this.totalHp <= 0) {
      this.hpBar.progress = 0;
      this.hpImg.fillRange=0;
      return void (this.hpLabel.string = "0/" + Math.ceil(this.totalMaxHp));
    }
    var t = this.totalHp / this.totalMaxHp;
    this.hpBar.progress = t;
    this.hpImg.fillRange=t;
    this.hpLabel.string = Math.ceil(this.totalHp) + "/" + Math.ceil(this.totalMaxHp);
  },
  updateArmorBar() {
    if (this.totalArmor <= 0) {
      this.armorIcon.active = false;
      return void (this.armorBar.fillRange = 0);
    }
    this.armorIcon.active = true;
    var t = this.totalArmor / this.totalMaxHp;
    this.armorBar.fillRange = t;
    this.armorLabel.string = "+" + Math.ceil(this.totalArmor);
  },
  isTeamOver() {
    return this.totalHp <= 0;
  },
  onDestroy() {
    window.TeamHpMgr = null;
  }
});