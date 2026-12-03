var $z1BattleComponent = require("BattleComponent");
var $z1HpBar = require("HpBar");
cc.Class({
  extends: $z1BattleComponent,
  properties: {
    hpBarPrefab: cc.Prefab,
    hpBarParentNode: cc.Node,
    hpBar: $z1HpBar
  },
  init(t) {
    this._super(t);
    if (!this.hpBar) {
      var e = cc.instantiate(this.hpBarPrefab);
      e.parent = this.hpBarParentNode;
      this.hpBar = e.getComponent($z1HpBar);
    }
    
  },
  onBattleModeChanged() {
    this.updateActive();
    this.updateHpBar();
    this.updateArmorBar();
  },
  updateActive() {
    if (BattleMgr.isInBattle()) {
      this.hpBar.node.active = true;
    } else {
      this.hpBar.node.active = false;
    }
  },
  onInit() {
    this._super();
    if (BattleMgr.isSubBattle() && BattleMgr.stageType !== Define.STAGE_TYPE.MATCH3) {
      this.updateHpBar();
      return void this.updateActive();
    }
    if (this.owner.entityType == Define.ENTITY_TYPE.MONSTER) {
      this.hpBar.node.active = false;
    } else {
      this.updateActive();
    }
  },
  updateHpBar() {
    this.hpBar.updateHpBar(this.owner.getHpPercent(), this.owner.hp);
  },
  updateArmorBar() {
    this.hpBar.updateArmorBar(this.owner.getArmorPercent());
  },
  onUse() {
    GlobalEvent.on("SWITCH_BATTLE_MODE", this.onBattleModeChanged, this);
    GlobalEvent.on("SWITCH_BAG_MODE", this.onBattleModeChanged, this);
    this.onEvent("ON_HP_CHANGED", this.updateHpBar);
    this.onEvent("ON_ARMOR_CHANGED", this.updateArmorBar);
  },
  onUnuse() {
    GlobalEvent.off("SWITCH_BATTLE_MODE", this.onBattleModeChanged, this);
    GlobalEvent.off("SWITCH_BAG_MODE", this.onBattleModeChanged, this);
    this.offEvent("ON_HP_CHANGED", this.updateHpBar);
    this.offEvent("ON_ARMOR_CHANGED", this.updateArmorBar);
  }
});