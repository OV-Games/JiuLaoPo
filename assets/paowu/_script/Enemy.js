var _n3;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1Result = require("Result");
var s = cc._decorator.ccclass;
var def_Enemy = function (t) {
  function _ctor() {
    return null !== t && t.apply(this, arguments) || this;
  }
  cc__extends(_ctor, t);
  _ctor.prototype.onBeginContact = function (t, e, o) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    if ("stone" === o.node.group) {
      console.log("敌人被击中！");
      this.destroySelf();
    } else if ("limbo" === o.node.group) {
      console.log("敌人掉出边界！");
      this.destroySelf();
    }
  };
  _ctor.prototype.destroySelf = function () {
    // 延迟销毁，避免在碰撞检测过程中销毁节点
    this.scheduleOnce(function() {
      if (this.node && this.node.isValid) {
        this.node.destroy();
        this.checkVictory();
      }
    }, 0);
  };
  _ctor.prototype.checkVictory = function () {
    console.log("敌人数量:", this.node.parent.childrenCount);
    if (!(this.node.parent.childrenCount > 1)) {
      console.log("敌人全部被消灭！");
      $z1Result.default.instance.win();
    }
  };
  return cc__decorate([s], _ctor);
}(cc.Component);
exports.default = def_Enemy;