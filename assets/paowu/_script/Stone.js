var _n8;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1PhysicsColliderCtrl = require("PhysicsColliderCtrl");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
cc__decorator.property;
var def_Stone = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  cc__extends(_ctor, t);
  _ctor.prototype.onBeginContact = function (t, e, o) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    if (o.node.name.startsWith("build")) {
      console.log("障碍物命中！");
      o.node.name.startsWith("build_0") || setTimeout(function () {
        $z1PhysicsColliderCtrl.default.instance && $z1PhysicsColliderCtrl.default.instance.convertChildrenRigidBodiesToDynamic();
      }, 0);
      this.destroyBlock(o.node);
    } else if (o.node.name.startsWith("enemy")) {
      console.log("敌人命中！");
      this.destroyBlock(o.node);
    } else if ("land" === o.node.group) {
      console.log("地面命中！");
      // 延迟销毁，避免在碰撞检测过程中销毁节点
      this.scheduleOnce(function() {
        if (this.node && this.node.isValid) {
          this.node.destroy();
        }
      }, 0);
    }
  };
  _ctor.prototype.destroyBlock = function (t) {
    // 检查目标节点是否仍然有效
    if (t && t.isValid) {
      t.destroy();
    }
    // 延迟销毁当前节点，避免在碰撞检测过程中销毁
    this.scheduleOnce(function() {
      if (this.node && this.node.isValid) {
        this.node.destroy();
      }
    }, 0);
  };
  _ctor.prototype.update = function () {
    var t = this.getComponent(cc.RigidBody);
    if (t) {
      var e = t.linearVelocity;
      if (!(e.mag() < 1)) {
        var o = Math.atan2(e.y, e.x);
        o = 180 * o / Math.PI;
        this.node.angle = o - 35;
      }
    }
  };
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Stone;