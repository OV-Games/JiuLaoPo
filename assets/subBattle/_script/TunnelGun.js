cc.Class({
  extends: cc.Component,
  properties: {
    maxY: 1030,
    speedUpY: 800,
    heroId: "tunnelhero_2",
    rigidBody: {
      default: null,
      type: cc.RigidBody
    }
  },
  onLoad() {
    GlobalEvent.on("CLEAR_BATTLE", this.onClearBattle, this);
    this.rigidBody.gravityScale = 1;
  },
  update() {
    this.node.y > this.speedUpY && this.rigidBody.gravityScale < 10 && (this.rigidBody.gravityScale = 10);
    if (this.node.y > this.maxY) {
      this.node.destroy();
      this.changeHero();
    }
  },
  onClearBattle() {
    this.node.destroy();
  },
  changeHero() {
    var t = ConfigMgr.getCharacterConfig(this.heroId);
    if (!t) {
      return null;
    }
    BattleMgr.hero.setBaseProperty(Define.BATTLE_PROPERTY.attackInterval, t.attackInterval);
    BattleMgr.hero.setBaseProperty(Define.BATTLE_PROPERTY.bulletCount, t.bulletCount);
    BattleMgr.hero.setBaseProperty(Define.BATTLE_PROPERTY.penetrate, t.penetrate);
    BattleMgr.heroAI.setSkin(t.skin);
  },
  onDestroy() {
    GlobalEvent.off("CLEAR_BATTLE", this.onClearBattle, this);
  }
});