var i;
var $z1BattleComponent = require("BattleComponent");
cc.Class(((i = {
  extends: $z1BattleComponent,
  attackInterval: null,
  attackCD: null,
  gunBone: null,
  bulletAngleList: null,
  properties: {
    controlRoot: cc.Node,
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    },
    fireOffsetX: 0,
    fireOffsetY: 0,
    magazine: {
      visible: false,
      get() {
        return this._magazine;
      },
      set(t) {
        t = Math.max(t, 0);
        this._magazine = t;
        this.onMagazineChanged(t);
      }
    },
    noMagazinTip: cc.Node
  },
  onInit() {
    this._super();
    this.stateComponent = this.getComponent("StateComponent");
    this.spineAnimComponent = this.getComponent("SpineAnimComponent");
    this.spineSkinComponent = this.getComponent("SpineSkinComponent");
    this.gunBone = this.spineSkeleton.findBone("control");
    this.gunBone.rotation = 0;
    this.fireOffset = cc.v2(this.fireOffsetX, this.fireOffsetY);
    this.firePosition = cc.v2(0, 0);
    this.initBulletAngle();
    this.attackCD = 0;
    this.magazine = 0;
    this.attackRange = this.owner.config.attackRange;
    this.visualRange = this.owner.config.visualRange;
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
  resetAttackCD() {
    this.attackInterval = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval);
    this.attackCD = this.attackInterval;
  },
  checkAttackCD(t) {
    if (this.attackCD > 0) {
      var e = t;
      var i = this.owner.getProperty(Define.BATTLE_PROPERTY.attackSpeed) + this.owner.getProperty(Define.BATTLE_PROPERTY.actionSpeed);
      0 !== i && (e *= i / 100);
      this.attackCD -= e;
    }
  },
  reloadOver() {},
  onDead() {
    this.stateComponent.switchState(Define.ROLE_STATE.DEAD);
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle() && !this.owner.isDead() && (this.checkAttackCD(t), this.attackCD <= 0 && this.magazine > 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK))) {
      this.target = MonsterMgr.getNearestMonster(this.owner.worldPosition, this.attackRange);
      if (this.target) {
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
  onAttackEnd() {
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  onDeadEnd() {
    this.owner.onDeadEnd();
  },
  onAnimEnd() {
    if (BattleMgr.isInBattle()) {
      switch (this.stateComponent.state) {
        case Define.ROLE_STATE.ATTACK:
          this.onAttackEnd();
          break;
        case Define.ROLE_STATE.DEAD:
          this.onDeadEnd();
      }
    }
  },
  setToAttack() {
    this.resetAttackCD();
    this.emitEvent("ON_START_ATTACK");
    this.stateComponent.switchState(Define.ROLE_STATE.ATTACK);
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
    this.magazine -= 1;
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
  addMagazine(t) {
    this.magazine += t;
    this.owner.showFx("Fxmatch");
  },
  onMagazineChanged() {
    if (this.magazine <= 0) {
      this.noMagazinTip.active = true;
    } else {
      this.noMagazinTip.active = false;
    }
  }
}).onDead = function () {
  this.owner.onDeadEnd();
}, i.setSkin = function (t) {
  this.spineSkeleton.setSkin(t);
}, i.onUse = function () {
  this._super();
  this.onEvent("ON_ANIM_END", this.onAnimEnd);
  this.onEvent("ON_ANIM_ATTACK", this.onAnimAttack);
  this.onEvent("ON_DEAD", this.onDead);
  this.onEvent("ON_PROPERTY_CHANGED_bulletCount", this.initBulletAngle);
}, i.onUnuse = function () {
  this._super();
  this.offEvent("ON_ANIM_END", this.onAnimEnd);
  this.offEvent("ON_ANIM_ATTACK", this.onAnimAttack);
  this.offEvent("ON_DEAD", this.onDead);
  this.offEvent("ON_PROPERTY_CHANGED_bulletCount", this.initBulletAngle);
}, i));