var $z1MagicUnit = require("MagicUnit");
var n = cc.Enum({
  Fly: 1,
  Idle: 2,
  OVER: 3
});
cc.Class({
  extends: $z1MagicUnit,
  flySpeed: null,
  _speedX: null,
  _speedY: null,
  _idleSpeed: null,
  _idleSpeedX: null,
  _idleSpeedY: null,
  _state: null,
  lifeTime: null,
  _attackInterval: null,
  attackTimer: null,
  hitList: null,
  properties: {
    flyAnim: "",
    overAnim: "",
    attackInterval: .5,
    idleSpeed: 10,
    idleSpeedAcc: 0,
    attackSound: "ammosaw_stay",
    hitFx: ""
  },
  init(t, e) {
    this._super(t, e);
    this.node.angle = 0;
    var i = (100 + (t.attackRangeMulti || 0)) / 100;
    this.node.scale = i;
    var o = (100 + (t.attackSpeedMulti || 0)) / 100;
    this._attackInterval = this.attackInterval / o;
    this.flySpeed = t.speed;
    var s = t.lifeTimeMulti || 0;
    this.lifeTime = t.lifeTime * (100 + s) / 100;
    var a = Utils.getSpeedByAngle(t.angle, t.speed);
    this._speedX = a.speedX;
    this._speedY = a.speedY;
    this._state = n.Fly;
    this.animation.play(this.flyAnim);
    this.attackTimer = 0;
    this.hitList = [];
    this.initCollider();
    this.idleCollider.enabled = true;
    this.attackCollider.enabled = false;
  },
  initCollider() {
    var t = this.getComponents(cc.Collider);
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      if (0 == i.tag) {
        this.idleCollider = i;
      } else {
        1 == i.tag && (this.attackCollider = i);
      }
    }
  },
  onAnimFinished() {
    switch (this._state) {
      case n.OVER:
        this.removeSelf();
    }
  },
  onFlyEnd() {
    this._state = n.Idle;
    this.idleCollider.enabled = false;
    if (this.idleSpeed <= 0) {
      this._idleSpeed = 0;
      this._idleSpeedX = 0;
      this._idleSpeedY = 0;
    } else {
      this._idleSpeed = this.idleSpeed;
      var t = this._idleSpeed / this.flySpeed;
      this._idleSpeedX = this._speedX * t;
      this._idleSpeedY = this._speedY * t;
    }
  },
  onOver() {
    this._state = n.OVER;
    this.animation.play(this.overAnim);
  },
  update(t) {
    if (BattleMgr && !BattleMgr.isPause && this._state != n.OVER) {
      this.hitList = [];
      this.checkLifeTime(t);
      if (this._state == n.Idle) {
        this.checkIdleMove(t), this.checkIdleSpeedAcc(t), this.checkAttack(t);
      } else {
        this.checkMove(t);
      }
      this.updateZIndex();
    }
  },
  checkIdleSpeedAcc(t) {
    if (!(this.idleSpeedAcc <= 0)) {
      this._idleSpeed -= this.idleSpeedAcc * t;
      if (this._idleSpeed <= 0) {
        this._idleSpeed = 0;
        this._idleSpeedX = 0;
        this._idleSpeedY = 0;
      } else {
        var e = this._idleSpeed / this.flySpeed;
        this._idleSpeedX = this._speedX * e;
        this._idleSpeedY = this._speedY * e;
      }
    }
  },
  checkLifeTime(t) {
    this.lifeTime -= t;
    this.lifeTime <= 0 && this.onOver();
  },
  checkIdleMove(t) {
    var e = t * this._idleSpeedX;
    var i = t * this._idleSpeedY;
    this.node.x += e;
    this.node.y += i;
  },
  checkMove(t) {
    var e = t * this._speedX;
    var i = t * this._speedY;
    this.node.x += e;
    this.node.y += i;
  },
  checkAttack(t) {
    this.attackTimer -= t;
    if (this.attackTimer <= 0) {
      this.attackTimer += this._attackInterval;
      this.onAttack();
    } else {
      this.attackCollider.enabled = false;
    }
  },
  onAttack() {
    this.attackCollider.enabled = true;
    AudioMgr.playEffect(this.attackSound);
  },
  onCollisionEnter(t, e) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    this._state == n.Fly && this.onFlyEnd();
    this.onHitEntity(t, e);
  },
  onCollisionStay(t, e) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    this.onHitEntity(t, e);
  },
  onHitEntity(t) {
    var e = t.node.getComponent("BattleEntityCollider");
    if (!(!e || this.hitList.indexOf(e.entity) >= 0)) {
      BattleAttackMgr.onBulletHitTarget(this, e.entity, t.node);
      this.hitList.push(e.entity);
      Utils.isStringNull(this.hitFx) || e.entity.showFx(this.hitFx);
    }
  }
});