var _n;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1ProgressCtrl = require("ProgressCtrl");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Boom = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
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
      console.log("爆炸");
      this.destroyAll();
    }
  };
  _ctor.prototype.destroyAll = function () {
    // 延迟销毁，避免在碰撞检测过程中销毁节点
    this.scheduleOnce(function() {
      if (this.node && this.node.isValid) {
        this.node.destroy();
        $z1ProgressCtrl.default.instance.nextMap();
      }
    }, 0);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "enemyLay", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Boom;