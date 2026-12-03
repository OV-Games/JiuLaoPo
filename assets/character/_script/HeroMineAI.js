var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  magazine: null,
  stateComponent: null,
  target: null,
  attackRange: null,
  isStartAttack: null,
  properties: {
    firePoint: cc.Node,
    minX: 610,
    maxX: 900,
    minY: 0,
    maxY: 600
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
      BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && this.magazine > 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK) && (this.isStartAttack = false, this.setToAttack())));
    }
  },
  onAnimAttack() {
    this.shoot();
  },
  setToIdle() {
    this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
  },
  shoot() {
    var t = this.owner.getProperty("bulletCount");
    this.isStartAttack && (t = this.owner.getProperty("startAttackCount"));
    t > 0 && this.fire(t);
  },
  fire(t) {
    var e = this.getBulletPosition();
    for (var i = 0; i < t; i++) {
      this.shootBullet(e);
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
  getRandomTargetPosition() {
    var t = Utils.random(this.minX, this.maxX);
    var e = Utils.random(this.minY, this.maxY);
    return MagicUnitMgr.getMagicUnitWorldPosition(cc.v2(t, e));
  },
  shootBullet(t) {
    var e = this.getRandomTargetPosition().sub(t);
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
  },
  onStartRoom() {
    if (this.owner.getProperty("startAttackCount") > 0) {
      this.isStartAttack = true;
      this.setToAttack();
    }
  },
  onUse() {
    this._super();
    GlobalEvent.on("ON_START_ROOM", this.onStartRoom, this);
  },
  onUnuse() {
    this._super();
    GlobalEvent.off("ON_START_ROOM", this.onStartRoom, this);
  }
});