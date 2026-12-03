var $z1BattleComponent = require("BattleComponent");
var $z1DirectCtrl = require("DirectCtrl");
cc.Class({
  extends: $z1BattleComponent,
  attackInterval: null,
  attackCD: null,
  _touchId: null,
  _deltaPos: null,
  bulletPositionList: null,
  properties: {
    firePoint: cc.Node,
    bulletInterval: 15,
    moveSpeed: 300,
    directCtrl: $z1DirectCtrl
  },
  onInit() {
    this._super();
    this.stateComponent = this.getComponent("StateComponent");
    this.spineAnimComponent = this.getComponent("SpineAnimComponent");
    var t = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval);
    var e = this.owner.data.attackDelay || 0;
    this.attackCD = Math.min(t, 1) + e;
    this.updateBulletPositionList();
  },
  updateBulletPositionList() {
    this.bulletPositionList = [];
    var t = this.owner.getProperty("bulletCount");
    t = Math.max(t, 1);
    var e = this.firePoint.position;
    if (t <= 1) {
      this.bulletPositionList.push(e);
    } else {
      var i = this.bulletInterval;
      var n = e.x - (t - 1) * i * .5;
      for (var o = 0; o < t; o++) {
        this.bulletPositionList.push(cc.v2(n, e.y));
        n += i;
      }
    }
  },
  resetAttackCD() {
    this.attackInterval = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval);
    this.attackCD = this.attackInterval;
  },
  checkAttackCD(t) {
    if (this.attackCD > 0) {
      var e = t;
      var i = this.owner.getProperty(Define.BATTLE_PROPERTY.attackSpeed) + this.owner.getProperty(Define.BATTLE_PROPERTY.actionSpeed);
      0 !== (i = Math.min(Define.ATTACK_SPEED_MAX_VALUE, i)) && (e *= i / 100);
      this.attackCD -= e;
    }
  },
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK) && this.setToAttack()));
  },
  onDead() {
    BattleMgr.onHeroDead(this.owner);
  },
  onBulletCountChanged() {
    this.updateBulletPositionList();
  },
  onAnimAttack() {},
  shoot(t) {
    var e = this.owner.getProperty("bulletCount");
    (e = Math.max(e, 1)) > 0 && this.fire(t, e);
  },
  fire(t, e) {
    for (var i = 0; i < e; i++) {
      var n = this.getBulletPosition(i);
      this.shootBullet(n, t);
    }
    this.playFireFx(this.getFirePosition(), t);
    AudioMgr.playEffect(this.owner.config.fireSound);
  },
  playFireFx(t, e) {
    var i = this.owner.config.fireFx;
    if (i) {
      var n = {};
      n.templateId = i;
      n.launcher = this;
      n.position = t;
      n.angle = e;
      n.zIndex = this.node.zIndex + 1;
      BattleFxMgr.newBattleFx(i, n);
    }
  },
  shootBullet(t, e) {
    var i = {
      templateId: this.owner.getProperty(Define.BATTLE_PROPERTY.bullet),
      angle: e,
      position: t,
      attackRangeMulti: this.owner.getProperty(Define.BATTLE_PROPERTY.sawRangeMulti),
      attackSpeedMulti: this.owner.getProperty(Define.BATTLE_PROPERTY.sawAttackSpeedMulti),
      lifeTimeMulti: this.owner.getProperty(Define.BATTLE_PROPERTY.sawLifeTimeMulti),
      extraData: {
        bulletSubCount: this.owner.getProperty(Define.BATTLE_PROPERTY.bulletSubCount)
      }
    };
    this.emitEvent("ON_SHOOT_BULLET", i);
    MagicUnitMgr.newMagicUnit(i, this.owner);
  },
  getBulletPosition(t) {
    var e = this.bulletPositionList[t];
    return this.node.convertToWorldSpaceAR(e);
  },
  getFirePosition() {
    return this.firePoint.convertToWorldSpaceAR(cc.v2(0, 0));
  },
  onAttackEnd() {
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  onRevive() {
    this.attackProgress.node.active = true;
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
    this.shoot(90);
  },
  onUse() {
    this._super();
    this.onEvent("ON_ANIM_END", this.onAnimEnd);
    this.onEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.onEvent("ON_DEAD", this.onDead);
    this.onEvent("ON_PROPERTY_CHANGED_" + Define.BATTLE_PROPERTY.bulletCount, this.onBulletCountChanged);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
    this.offEvent("ON_ANIM_ATTACK", this.onAnimAttack);
    this.offEvent("ON_DEAD", this.onDead);
    this.offEvent("ON_PROPERTY_CHANGED_" + Define.BATTLE_PROPERTY.bulletCount, this.onBulletCountChanged);
  }
});