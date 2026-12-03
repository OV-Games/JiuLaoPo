var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  neibourHeroList: null,
  properties: {},
  onInit() {
    this._super();
    this.resetAttackCD();
    this.neibourHeroList = [];
    this.onBattleModeChanged();
  },
  onStartBattle() {
    this._super();
    this.resetAttackCD();
    this.neibourHeroList = BattleCardMgr.getNeibourHeroList(this.owner.battleCard);
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && (this.canAddArmor() ? this.addArmor() : this.stateComponent.switchState(Define.ROLE_STATE.IDLE))));
  },
  canAddArmor() {
    for (var t = 0; t < this.neibourHeroList.length; t++) {
      var e = this.neibourHeroList[t];
      if (e && !e.isDead() && !e.isArmorFull()) {
        return true;
      }
    }
    return false;
  },
  addArmor() {
    this.setToAttack();
    var t = this.owner.getProperty(Define.BATTLE_PROPERTY.attack);
    for (var e = 0; e < this.neibourHeroList.length; e++) {
      var i = this.neibourHeroList[e];
      !i || i.isDead() || i.isArmorFull() || i.addArmorByPermillage(t);
    }
    this.playFireFx();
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