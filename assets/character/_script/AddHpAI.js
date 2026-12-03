var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  heroList: null,
  reviveAllyCount: null,
  properties: {},
  onInit() {
    this._super();
    this.resetAttackCD();
    this.heroList = [];
    this.onBattleModeChanged();
  },
  onStartBattle() {
    this._super();
    this.reviveAllyCount = 0;
    this.resetAttackCD();
    this.heroList = BattleCardMgr.getAllBagHeroList();
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && (this.canAddHp() ? this.addHp() : this.stateComponent.switchState(Define.ROLE_STATE.IDLE))));
  },
  canAddHp() {
    for (var t = 0; t < this.heroList.length; t++) {
      var e = this.heroList[t];
      if (e && !e.isDead() && !e.isHpFull()) {
        return true;
      }
    }
    return false;
  },
  addHp() {
    this.setToAttack();
    var t = this.owner.getProperty(Define.BATTLE_PROPERTY.attack);
    var e = Number.MAX_VALUE;
    var i = null;
    for (var n = 0; n < this.heroList.length; n++) {
      var o = this.heroList[n];
      !o || o.isDead() || o.isHpFull() || o.hp <= e && (i = o);
    }
    if (i) {
      i.addHp(t);
      this.playFireFx();
    }
  },
  playFireFx() {
    var t = this.owner.config.fireFx;
    if (t) {
      var e = {};
      e.templateId = t;
      e.launcher = this;
      e.zIndex = this.node.zIndex + 1;
      BattleFxMgr.newBattleFx(t, e);
    }
  },
  checkAttackCD(t) {
    this._super(t);
    this.updateProgress();
  },
  updateProgress() {
    if (this.attackCD <= 0) {
      this.attackProgress.progress = 1;
    } else {
      this.attackProgress.progress = 1 - this.attackCD / this.attackInterval;
    }
  }
});