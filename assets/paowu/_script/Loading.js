var _n4;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1PhysicsColliderCtrl = require("PhysicsColliderCtrl");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Loading = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.camera = null;
    e.MapRoot = null;
    e.btnNode = null;
    e.PCtrl = new $z1PhysicsColliderCtrl.default();
    return e;
  }
  cc__extends(_ctor, t);
  _ctor.prototype.onLoad = function () {
    ["map1", "map2", "map3"].forEach(function (t) {
      cc.assetManager.loadBundle(t, function (e) {
        if (e) {
          console.error("加载 " + t + " 失败", e);
        } else {
          console.log(t + " 加载成功");
        }
      });
    });
    cc.game.setFrameRate(59);
    this.btnNode.active = true;
  };
  _ctor.prototype.GoClick = function (t, e) {
    var o = "map" + e;
    var n = "L1";
    switch (e) {
      case "1":
        n = "L1";
        break;
      case "2":
        n = "L6";
        break;
      case "3":
        n = "L8";
    }
    this.loadMap(o, n);
  };
  _ctor.prototype.loadMap = function (t, e) {
    var o = this;
    cc.assetManager.loadBundle(t, function (t, n) {
      if (t) {
        console.error("加载Bundle失败:", t);
      } else {
        n.load(e, cc.Prefab, function (t, e) {
          if (!t) {
            var n = cc.instantiate(e);
            o.MapRoot.addChild(n);
            n.setPosition(0, 0);
            n.setAnchorPoint(cc.v2(.5, .5));
          }
        });
      }
    });
  };
  cc__decorate([ccp_property(cc.Camera)], _ctor.prototype, "camera", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "MapRoot", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "btnNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Loading;