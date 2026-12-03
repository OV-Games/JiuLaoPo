var $z1BattleComponent = require("BattleComponent");
var $z1HpBar = require("HpBar");
cc.Class({
  extends: $z1BattleComponent,
  properties: {
    hpBarPrefab: cc.Prefab,
    hpBarPosition: cc.v2(0, 100),
    hpBar: $z1HpBar
  },
  init(t) {
    this._super(t);
    if (!this.hpBar) {
      var e = cc.instantiate(this.hpBarPrefab);
      e.parent = BattleMgr.hpBarLayer;
      this.hpBar = e.getComponent($z1HpBar);
    }
    this.hpBar.node.x = this.node.x + this.hpBarPosition.x;
    this.hpBar.node.y = this.node.y + this.hpBarPosition.y;
  },
  onInit() {
    this._super();
    this.updateHpBar();
    this.hpBar.node.active = true;
    this.updatePosition();
  },
  update() {
    BattleMgr.isPause || this.updatePosition();
  },
  updatePosition() {
    if (this.hpBar) {
      this.hpBar.node.x = this.node.x + this.hpBarPosition.x;
      this.hpBar.node.y = this.node.y + this.hpBarPosition.y;
    }
  },
  updateHpBar() {
    this.hpBar.updateHpBar(this.owner.getHpPercent(), this.owner.hp);
  },
  onUse() {
    this.hpBar.node.active = true;
    this.onEvent("ON_HP_CHANGED", this.updateHpBar);
  },
  onUnuse() {
    this.hpBar.node.active = false;
    this.hpBar.node.y = 1800;
    this.offEvent("ON_HP_CHANGED", this.updateHpBar);
  }
});