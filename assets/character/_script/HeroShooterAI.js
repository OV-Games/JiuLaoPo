var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  magazine: null,
  stateComponent: null,
  target: null,
  attackRange: null,
  visualRange: null,
  gunBone: null,
  bulletAngleList: null,
  fireOffset: null,
  firePosition: null,
  properties: {
    controlRoot: cc.Node,
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    },
    fireOffsetX: 0,
    fireOffsetY: 0
  },//48,17
  onInit() {
    this._super();
    this.magazine = this.owner.getProperty("magazine");
    this.initAttackRange();
    this.gunBone = this.spineSkeleton.findBone("control");
    this.gunBone.rotation = 0;
    this.fireOffset = cc.v2(this.fireOffsetX, this.fireOffsetY);
    this.firePosition = cc.v2(0, 0);
    this.initBulletAngle();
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
  initBulletAngle() {
    var t = [];
    var e = this.owner.getProperty("bulletCount");
    if (1 == e) {
      t.push(0);
      return void (this.bulletAngleList = t);
    }
    var i = this.owner.getProperty("scatterAngle");
    var n = i / (e - 1);
    var o = -.5 * i;
    for (var s = 0; s < e; s++) {
      t.push(o);
      o += n;
    }
    this.bulletAngleList = t;
  },
  onBattleModeChanged() {
    this.aimToTarget(0);
    if (BattleMgr.isInBattle()) {
      this.attackProgress.node.active = true;
    } else {
      this.attackProgress.node.active = false;
    }
  },
  update(t) {
    if (!BattleMgr.isPause && (this.checkReloadCD(t), BattleMgr.isInBattle() && !this.owner.isDead() && (this.checkAttackCD(t), this.attackCD <= 0 && this.magazine > 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK)))) {
      this.target = MonsterMgr.getNearestMonster(this.owner.worldPosition, this.attackRange);
      if (this.target || TeamEnergyMgr.isEnergyEffective()) {
        var e = this.getAimAngle();
        this.aimToTarget(e);
        this.setToAttack();
      } else {
        this.setToIdle();
      }
    }
  },
  getAimAngle() {
    if (this.target) {
      return Utils.calcAngle(this.getControlPosition(), this.target.getShootAimPosition());
    } else {
      return 0;
    }
  },
  aimToTarget(t, e) {
    cc.Tween.stopAllByTarget(this.gunBone);
    if (e && e > 0) {
      cc.tween(this.gunBone).to(e, {
        rotation: t
      }).start();
    } else {
      this.gunBone.rotation = t;
    }
    this.spineSkeleton.updateWorldTransform();
  },
  onAnimAttack() {
    var t = this.getAimAngle();
    this.aimToTarget(t);
    this.shoot(t);
  },
  getControlPosition() {
    if (this.controlRoot) {
      return this.controlRoot.convertToWorldSpaceAR(cc.v2(0, 0));
    } else {
      return this.owner.worldPosition;
    }
  },
  setToIdle() {
    if (MonsterMgr.hasMonsterInRange(this.owner.worldPosition, this.visualRange)) {
      this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
    } else {
      this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
    }
  },
  shoot(t) {
    var e = this.owner.getProperty("bulletCount");
    e > 0 && this.fire(t, e);
  },
  fire(t, e) {
    var i = this.getBulletPosition(t);
    for (var n = 0; n < e; n++) {
      this.shootBullet(i, t + this.bulletAngleList[n]);
    }
    this.playFireFx(i, t);
    AudioMgr.playEffect(this.owner.config.fireSound);
    if (!TeamEnergyMgr.isEnergyEffective()) {
      this.magazine -= 1;
      this.updateAttackProgress();
    }
  },
  playFireFx(t, e) {
    var i = this.owner.config.fireFx;
    var n = {};
    n.templateId = i;
    n.launcher = this;
    n.position = t;
    n.angle = e;
    n.zIndex = this.node.zIndex + 1;
    BattleFxMgr.newBattleFx(i, n);
  },
  shootBullet(t, e) {
    var i = {
      templateId: this.owner.config.bullet,
      angle: e,
      position: t,
      extraData: {
        bulletSubCount: this.owner.getProperty(Define.BATTLE_PROPERTY.bulletSubCount)
      }
    };
    this.emitEvent("ON_SHOOT_BULLET", i);
    MagicUnitMgr.newMagicUnit(i, this.owner);
  },
  getBulletPosition(t) {
    var e = this.fireOffset.rotate(Utils.getRadianByAngle(t));
    return this.controlRoot.convertToWorldSpaceAR(cc.v2(0, 0)).add(e, this.firePosition);
  },
  reloadBullet() {
    this.aimToTarget(0, .2);
    this.stateComponent.switchState(Define.ROLE_STATE.RELOAD);
    this.reloadTime = this.owner.getProperty("reloadTime");
    this.reloadCD = this.reloadTime;
    this.attackProgress.node.active = true;
    this.updateAttackProgress();
    this.scheduleOnce(function () {
      AudioMgr.playEffect("reload");
    }, this.reloadCD - .6);
  },
  reloadOver() {
    this.setToIdle();
    this.magazine = this.owner.getProperty("magazine");
    this.updateAttackProgress();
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
  onDead() {
    this._super();
    this.attackProgress.node.active = false;
  },
  onRevive() {
    this._super();
    this.attackProgress.node.active = true;
  },
  onUse() {
    this._super();
    this.onEvent("ON_PROPERTY_CHANGED_bulletCount", this.initBulletAngle);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_PROPERTY_CHANGED_bulletCount", this.initBulletAngle);
  }
});