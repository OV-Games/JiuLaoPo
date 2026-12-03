var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  magazine: null,
  stateComponent: null,
  target: null,
  attackRange: null,
  properties: {
    firePoint: cc.Node
  },
  onInit() {
    this._super();
    this.magazine = this.owner.getProperty("magazine");
    this.initAttackRange();
    this.updateAttackProgress();
  },
  onStartBattle() {
    this._super();
    this.initAttackRange();
    this.magazine = this.owner.getProperty("magazine");
    this.attackCD = 0;
    this.reloadCD = 0;
    this.updateAttackProgress();
  },
  getFirePosition() {
    if (this.firePoint) {
      return this.firePoint.convertToWorldSpaceAR(cc.v2(0, 0));
    } else {
      return this.owner.worldPosition;
    }
  },
  update(t) {
    if (!BattleMgr.isPause) {
      this.checkReloadCD(t);
      BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && this.magazine > 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK) && (this.target = MonsterMgr.getNearestMonster(this.owner.worldPosition, this.attackRange), this.target || TeamEnergyMgr.isEnergyEffective() ? this.setToAttack() : this.setToIdle())));
    }
  },
  onAnimAttack() {
    if (this.target) {
      this.shoot(this.target.worldPosition);
    } else {
      var t = this.owner.worldPosition;
      var e = cc.v2(t.x + 600, t.y);
      this.shoot(e);
    }
  },
  setToIdle() {
    this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
  },
  shoot(t) {
    var e = this.getFirePosition();
    var i = t.sub(e);
    var n = this.owner.getProperty("bulletCount");
    n > 0 && this.fire(i, n);
  },
  fire(t, e) {
    var i = this.getBulletPosition();
    for (var n = 0; n < e; n++) {
      this.shootBullet(i, t);
    }
    this.playFireFx();
    AudioMgr.playEffect(this.owner.config.fireSound);
    if (!TeamEnergyMgr.isEnergyEffective()) {
      this.magazine -= 1;
      this.updateAttackProgress();
    }
  },
  playFireFx() {
    var t = this.owner.config.fireFx;
    var e = {};
    e.templateId = t;
    e.launcher = this;
    e.parent = this.firePoint;
    e.zIndex = this.node.zIndex + 1;
    BattleFxMgr.newBattleFx(t, e);
  },
  shootBullet(t, e) {
    var i = {
      templateId: this.owner.config.bullet,
      offset: e,
      position: t
    };
    MagicUnitMgr.newMagicUnit(i, this.owner);
  },
  getBulletAngle() {
    var t = 10 * this.owner.getProperty("scatterAngle");
    return (Utils.random(0, 2 * t) - t) / 10;
  },
  getBulletPosition() {
    return this.firePoint.convertToWorldSpaceAR(cc.v2(0, 0));
  },
  reloadBullet() {
    this.stateComponent.switchState(Define.ROLE_STATE.RELOAD);
    this.reloadTime = this.owner.getProperty("reloadTime");
    this.reloadCD = this.reloadTime;
    this.updateAttackProgress();
  },
  reloadOver() {
    this.setToIdle();
    this.magazine = this.owner.getProperty("magazine");
  },
  updateAttackProgress() {
    if (this.reloadCD <= 0) {
      this.attackProgress.progress = this.magazine / this.owner.getProperty("magazine");
    } else {
      this.attackProgress.progress = 1 - this.reloadCD / this.reloadTime;
    }
  },
  onAttackEnd() {
    if (this.magazine <= 0) {
      this.reloadBullet();
    } else {
      this.setToIdle();
    }
  }
});