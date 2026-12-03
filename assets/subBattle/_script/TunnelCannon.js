var $z1PrefabPool = require("PrefabPool");
cc.Class({
  extends: cc.Component,
  _touchId: null,
  fireCD: null,
  _bulletCount: null,
  properties: {
    bulletPool: $z1PrefabPool,
    magazine: 400,
    fireInterval: .5,
    fireOffsetX: 0,
    fireOffsetY: 0,
    bulletSpeed: 500,
    ctrlNode: cc.Node,
    bulletParent: cc.Node,
    fireFx: "gunFire1",
    fireSound: "ammo12",
    bulletLabel: cc.Label,
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    },
    bulletCount: {
      visible: false,
      get() {
        return this._bulletCount || 0;
      },
      set(t) {
        this._bulletCount = t;
        this.updateBulletLabel();
      }
    }
  },
  onLoad() {
    if (this.ctrlNode) {
      this.ctrlNode.on(cc.Node.EventType.TOUCH_START, this.onTouchItem, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_MOVE, this.onMoveItem, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
      this.spineSkeleton.setCompleteListener(this.onAnimEnd.bind(this));
    }
  },
  init() {
    this.bulletCount = this.magazine;
    this.fireCD = this.fireInterval;
    this.spineSkeleton.setAnimation(0, "idle", true);
  },
  onTouchItem(t) {
    var e = t.getTouches()[0];
    this._touchId = e.getID();
    var i = e.getLocation().x;
    i = Math.max(i, Define.SUB_BATTLE_MIN_X);
    i = Math.min(i, Define.SUB_BATTLE_MAX_X);
    this.node.x = i;
  },
  getTouch(t) {
    var e = t.getTouches();
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (n.getID() == this._touchId) {
        return n;
      }
    }
  },
  onMoveItem(t) {
    var e = this.getTouch(t);
    if (e) {
      var i = e.getLocation().x;
      i = Math.max(i, Define.SUB_BATTLE_MIN_X);
      i = Math.min(i, Define.SUB_BATTLE_MAX_X);
      this.node.x = i;
    }
  },
  onTouchEnd() {},
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && this.checkFireCD(t);
  },
  checkFireCD(t) {
    this.fireCD -= t;
    if (this.fireCD <= 0) {
      this.fireCD += this.fireInterval;
      this.fire();
    }
  },
  fire() {
    if (!(this.bulletCount <= 0)) {
      this.spineSkeleton.setAnimation(0, "attack", false);
      var t = this.getFirePosition();
      var e = this.bulletPool.getObj();
      e.parent = this.bulletParent;
      e.setPosition(t);
      var i = e.getComponent("TunnelBullet");
      i.onUse();
      i.removeCallback = this.onBulletRemove.bind(this);
      i.getComponent(cc.RigidBody).linearVelocity = cc.v2(0, this.bulletSpeed);
      this.playFireFx(t);
      AudioMgr.playEffect(this.fireSound);
      this.bulletCount--;
    }
  },
  onBulletRemove(t) {
    this.bulletPool.putObj(t);
  },
  playFireFx(t) {
    var e = this.fireFx;
    if (e) {
      var i = {};
      i.templateId = e;
      i.launcher = this;
      i.position = t;
      i.angle = 90;
      i.zIndex = this.node.zIndex + 1;
      BattleFxMgr.newBattleFx(e, i);
    }
  },
  getFirePosition() {
    return cc.v2(this.node.x + this.fireOffsetX, this.node.y + this.fireOffsetY);
  },
  updateBulletLabel() {
    this.bulletLabel.string = this.bulletCount;
  },
  onAnimEnd() {
    this.spineSkeleton.setAnimation(0, "idle", true);
  }
});