var _n2;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1Result = require("Result");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Enemy2 = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.toxicant = null;
    e.enemyLay = null;
    return e;
  }
  cc__extends(_ctor, t);
  _ctor.prototype.onBeginContact = function (t, e, o) {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    if ("stone" === o.node.group) {
      if (this.toxicant && 0 == this.toxicant.active) {
        return void this.layToxicant();
      }
      console.log("敌人被击中！");
    } else if ("limbo" === o.node.group) {
      console.log("敌人掉出边界！");
      this.destroySelf();
    }
  };
  _ctor.prototype.layToxicant = function () {
    var t = this;
    this.toxicant.active = true;
    setTimeout(function () {
      t.enemyLay.removeAllChildren();
      t.checkVictory();
    }, 1e3);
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
    $z1Result.default.instance.win();
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "toxicant", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "enemyLay", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Enemy2;