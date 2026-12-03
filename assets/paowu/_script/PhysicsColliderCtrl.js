var _n5;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1Result = require("Result");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_PhysicsColliderCtrl = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.launcher = null;
    e.stonePrefab = null;
    e.trajectoryGraphics = null;
    e.build = null;
    e.enemyCount = null;
    e.enemyLay = null;
    e.firePoint = null;
    e.trajectoryDotPrefab = null;
    e.trajectoryDotsParent = null;
    e.line = null;
    e.bulletIconsNode = null;
    e.bulletIcon = null;
    e.fireAngle = 0;
    e.launchPower = 1e3;
    e.bulletCount = 5;
    e._isAiming = false;
    e.gameOver = false;
    e._targetAngle = 0;
    e.bulletIcons = [];
    return e;
  }
  var o;
  cc__extends(_ctor, t);
  o = _ctor;
  _ctor.prototype.resetGame = function () {
    this.bulletCount = 5;
    this.gameOver = false;
    this._isAiming = false;
    this.line.active = false;
    console.log("游戏状态已重置");
  };
  _ctor.prototype.over = function (t) {
    this.gameOver = t;
  };
  _ctor.prototype.onLoad = function () {
    o.instance = this;
    this.initPhysics();
    this.initBulletIcons();
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.enemyCount.node.color = cc.Color.RED;
  };
  _ctor.prototype.initBulletIcons = function () {
    this.bulletIcons = [];
    for (var t = 0; t < this.bulletCount; t++) {
      var e = cc.instantiate(this.bulletIcon);
      this.bulletIconsNode.addChild(e);
      e.setPosition(cc.v2(40 * t, 0));
      this.bulletIcons.push(e);
    }
  };
  _ctor.prototype.initPhysics = function () {
    cc.director.getPhysicsManager().enabled = true;
    cc.director.getPhysicsManager().gravity = cc.v2(0, -320);
  };
  _ctor.prototype.onTouchStart = function (t) {
    this._isAiming = true;
    this.updateAim(t);
  };
  _ctor.prototype.onTouchMove = function (t) {
    if (this._isAiming) {
      this.updateAim(t);
      this.firePoint.getPosition();
      var e = this._targetAngle * Math.PI / 180;
      cc.v2(Math.cos(e), Math.sin(e)).mul(this.launchPower);
      this.line.active = true;
    }
  };
  _ctor.prototype.onTouchEnd = function () {
    if (this._isAiming) {
      this._isAiming = false;
      this.fireStone();
      this.line.active = false;
    }
  };
  _ctor.prototype.updateAim = function (t) {
    var e = this.node.convertToNodeSpaceAR(t.getLocation()).sub(this.launcher.getPosition());
    var o = 180 * Math.atan2(e.y, e.x) / Math.PI;
    o = Math.max(-30, Math.min(o, 90));
    console.log("发射角度：", this.fireAngle);
    this.launcher.angle = o - this.fireAngle;
    this._targetAngle = o;
  };
  _ctor.prototype.fireStone = function () {
    this.bulletCount--;
    if (this.bulletCount < 0) {
      console.log("子弹已用尽！");
    } else {
      if (this.bulletCount < this.bulletIcons.length) {
        var t = this.bulletIcons.length - 1 - this.bulletCount;
        var e = this.bulletIcons[t];
        e && (e.active = false);
      }
      var o = cc.instantiate(this.stonePrefab);
      this.node.addChild(o);
      var n = this.firePoint.convertToWorldSpaceAR(cc.v2(0, 0));
      var r = this.node.convertToNodeSpaceAR(n);
      o.setPosition(r);
      o.active = true;
      var i = this._targetAngle * Math.PI / 180;
      var c = cc.v2(Math.cos(i), Math.sin(i));
      var s = o.getComponent(cc.RigidBody);
      s.type = cc.RigidBodyType.Dynamic;
      s.linearVelocity = cc.v2(0, 0);
      var l = c.mul(this.launchPower);
      s.applyLinearImpulse(l, s.getWorldCenter(), true);
      console.log("发射冲量:", l);
    }
  };
  _ctor.prototype.convertChildrenRigidBodiesToDynamic = function () {
    if (this.build) {
      this.build.children.forEach(function (t) {
        var e = t.getComponent(cc.RigidBody);
        if (e) {
          e.type = cc.RigidBodyType.Dynamic;
          e.linearVelocity = cc.v2(0, 0);
          e.angularVelocity = 0;
        } else {
          console.warn(t.name + " 没有 RigidBody 组件");
        }
      });
    } else {
      console.warn("未指定 build 节点！");
    }
  };
  _ctor.prototype.update = function () {
    this.enemyCount.string = "敌人数：" + this.enemyLay.childrenCount;
    this.bulletCount <= 0 && this.enemyLay.childrenCount > 0 && !this.gameOver && $z1Result.default.instance.lose();
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "launcher", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "stonePrefab", undefined);
  cc__decorate([ccp_property(cc.Graphics)], _ctor.prototype, "trajectoryGraphics", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "build", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "enemyCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "enemyLay", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "firePoint", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "trajectoryDotPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "trajectoryDotsParent", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "line", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bulletIconsNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bulletIcon", undefined);
  cc__decorate([ccp_property()], _ctor.prototype, "fireAngle", undefined);
  return o = cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_PhysicsColliderCtrl;