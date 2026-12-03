var $z1MonsterAICommon = require("MonsterAICommon");
cc.Class({
  extends: $z1MonsterAICommon,
  bulletAngleList: null,
  properties: {
    firePoint: cc.Node
  },
  onInit() {
    this._super();
    this.initBulletAngle();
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
  onAnimAttack() {
    var t = this.getAimAngle();
    this.shoot(t);
  },
  shoot(t) {
    var e = this.owner.getProperty("bulletCount");
    e > 0 && this.fire(t, e);
  },
  fire(t, e) {
    var i = this.getFirePosition();
    for (var n = 0; n < e; n++) {
      this.shootBullet(i, t + this.bulletAngleList[n]);
    }
    AudioMgr.playEffect(this.owner.config.fireSound);
  },
  shootBullet(t, e) {
    var i = {
      templateId: this.owner.config.bullet,
      angle: e,
      position: t
    };
    MagicUnitMgr.newMagicUnit(i, this.owner);
  },
  getAimAngle() {
    if (this.target) {
      return Utils.calcAngle(this.getFirePosition(), this.target.getShootAimPosition());
    } else {
      return 0;
    }
  },
  getFirePosition() {
    return this.firePoint.convertToWorldSpaceAR(cc.Vec2.ZERO);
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