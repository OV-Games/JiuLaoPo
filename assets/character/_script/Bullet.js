var $z1MagicUnit = require("MagicUnit");
cc.Class({
  extends: $z1MagicUnit,
  _speed: null,
  _speedX: null,
  _speedY: null,
  penetrate: null,
  hitList: null,
  _state: null,
  flyOver: null,
  critRate: null,
  lifeTime: null,
  ignoreTarget: null,
  flyTime: null,
  properties: {
    blastX: 0,
    subBullet: ""
  },
  init(t, e) {
    this._super(t, e);
    this.lifeTime = t.lifeTime;
    this.node.zIndex = t.zIndex || t.launcher.node.zIndex;
    this._speed = t.speed;
    this.penetrate = this.getProperty("penetrate");
    this.hitList = [];
    if (t.launcher.entityType === Define.ENTITY_TYPE.HERO || t.launcher.entityType === Define.ENTITY_TYPE.SUB_HERO || t.launcher.entityType === Define.ENTITY_TYPE.LOONG_HERO) {
      this.node.setGroup("hero_bullet");
    } else {
      t.launcher.entityType === Define.ENTITY_TYPE.MONSTER && this.node.setGroup("monster_bullet");
    }
    t.extraData && (this.ignoreTarget = t.extraData.ignoreTarget);
    var i = Utils.getSpeedByAngle(t.angle, t.speed);
    this._speedX = i.speedX;
    this._speedY = i.speedY;
    this.canCollid = true;
    this._state = "fly";
    this.flyTime = 0;
    this.flyOver = false;
  },
  onFlyEnd() {
    this._state = "blast";
    this.canCollid = false;
    this.flyOver = true;
    this.checkOver();
  },
  checkOver() {
    this.flyOver && this.over();
  },
  over() {
    this._state = "over";
    this.hitList = [];
    this.removeSelf();
  },
  checkSubBullet(t) {
    if (!Utils.isStringNull(this.subBullet)) {
      var e = this.getProperty(Define.BATTLE_PROPERTY.bulletSubCount);
      if (!(e <= 0)) {
        var i;
        var n = this.worldPosition;
        if (i = this.launcher.entityType === Define.ENTITY_TYPE.HERO ? MonsterMgr.getNearestMonster(n, 9999, t) : HeroMgr.getNearestHero(n, 9999, t)) {
          var o = Utils.calcAngle(n, i.worldPosition);
          var s = {
            templateId: this.subBullet,
            angle: o,
            position: n,
            extraData: {
              bulletSubCount: e - 1,
              ignoreTarget: t
            }
          };
          MagicUnitMgr.newMagicUnit(s, this.launcher);
        }
      }
    }
  },
  update(t) {
    if (BattleMgr.isPause) {
      return false;
    }
    if ("fly" != this._state) {
      return false;
    }
    var e = t * this._speedX;
    var i = t * this._speedY;
    this.node.x += e;
    this.node.y += i;
    this.updateZIndex();
    this.checkLifeTime(t);
    this.updateRepel(t);
    return true;
  },
  checkLifeTime(t) {
    this.lifeTime -= t;
    this.lifeTime <= 0 && this.onFlyEnd();
  },
  onCollisionEnter(t) {
    if ("fly" != this._state) {
      return false;
    }
    var e = t.node.getComponent("BattleEntityCollider");
    if (!(!e || e.entity === this.ignoreTarget || this.hitList.indexOf(e.entity) >= 0)) {
      this.node.zIndex = e.entity.node.zIndex + 1;
      BattleAttackMgr.onBulletHitTarget(this, e.entity, t.node);
    }
  },
  onHitTarget(t, e) {
    this.onPenetrate(t.getProperty("antiPenetrate", 1));
    var i = t.config.hitFx;
    if (i) {
      var n = this.getBlastPosition();
      var o = {};
      o.position = n;
      o.angle = this.node.angle;
      o.zIndex = this.node.zIndex + 1;
      this.showFx(i, o);
    }
    this.checkSubBullet(t);
    this.launcher.onHitTarget(t, e);
    this.hitList.push(t);
  },
  onPenetrate(t) {
    this.penetrate -= t;
    if (this.penetrate <= 0) {
      this.onFlyEnd();
    } else {
      var e = this.getBaseProperty("attack");
      var i = this.getBaseProperty("repel");
      this.setBaseProperty("attack", e);
      this.setBaseProperty("repel", i * (1 - Define.BULLET_PENETRATE_REPEL_RATE));
    }
  },
  updateRepel(t) {
    if (!(this.getBaseProperty("repel") <= 0)) {
      this.flyTime += t;
      this.addBuffProperty("repel", -this.flyTime * Define.BULLET_REPEL_DECREASE_RATE);
    }
  },
  getBlastPosition() {
    return this.node.convertToWorldSpaceAR(cc.v2(this.blastX, 0));
  }
});