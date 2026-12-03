var _n6;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__spreadArrays = __spreadArrays;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1PhysicsColliderCtrl = require("PhysicsColliderCtrl");
var $z1Result = require("Result");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_ProgressCtrl = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.MapRoot = null;
    e.mapConfig = {
      L1: "paowu1",
      L2: "paowu1",
      L3: "paowu1",
      L4: "paowu1",
      L5: "paowu1",
      L6: "paowu2",
      L7: "paowu2",
      L8: "paowu3"
    };
    e.mapList1 = ["L1", "L2", "L3", "L4", "L5"];
    e.mapList2 = ["L6", "L7"];
    e.mapList3 = ["L8"];
    e.mapListIndex = [];
    e.tempMapList = [];
    e.currentIndex = 0;
    e.bundleNameIndex = "paowu1";
    e.currentMapNode = null;
    return e;
  }
  var o;
  cc__extends(_ctor, t);
  o = _ctor;
  _ctor.prototype.onLoad = function () {
    o.instance = this;
  };
  _ctor.prototype.prepareMapList = function () {
    if (!(this.tempMapList.length > 0)) {
      var t = cc__spreadArrays(this.mapListIndex);
      var e = Object.keys(this.mapConfig);
      for (var o = new Set(t); t.length < 5;) {
        var n = e[Math.floor(Math.random() * e.length)];
        var r = this.mapConfig[n];
        if (!(o.has(n) || r === this.bundleNameIndex)) {
          t.push(n);
          o.add(n);
        }
      }
      this.tempMapList = t;
      this.currentIndex = 0;
    }
  };
  _ctor.prototype.deleteMap = function () {
    this.MapRoot.removeAllChildren();
  };
  _ctor.prototype.choseMap = function (t) {
    switch (t) {
      case 1:
        this.mapListIndex = this.mapList1;
        this.bundleNameIndex = "paowu1";
        break;
      case 2:
        this.mapListIndex = this.mapList2;
        this.bundleNameIndex = "paowu2";
        break;
      case 3:
        this.mapListIndex = this.mapList3;
        this.bundleNameIndex = "paowu3";
    }
    this.currentIndex = 0;
    this.tempMapList = [];
    console.log("选择地图", this.mapListIndex);
  };
  _ctor.prototype.nextMap = function () {
    if (!this.mapListIndex || 0 === this.mapListIndex.length) {
      console.warn("未选择地图包，请先调用 choseMap()");
      return false;
    }
    this.prepareMapList();
    this.currentIndex = this.currentIndex + 1;
    if (this.currentIndex >= this.tempMapList.length) {
      return false;
    }
    this.deleteMap();
    var t = this.tempMapList[this.currentIndex];
    var e = this.mapConfig[t];
    this.loadMap(e, t);
    return true;
  };
  _ctor.prototype.reloadMap = function () {
    this.tempMapList && 0 !== this.tempMapList.length || this.prepareMapList();
    var t = this.tempMapList[this.currentIndex];
    var e = this.mapConfig[t];
    console.log("重新加载地图", e, t);
    $z1Result.default.instance.isReSet(true);
    this.deleteMap();
    this.loadMap(e, t, function () {
      $z1PhysicsColliderCtrl.default.instance.resetGame();
    });
  };
  _ctor.prototype.loadMap = function (t, e, o) {
    var n = this;
    cc.assetManager.loadBundle(t, function (t, r) {
      if (t) {
        console.error("加载 Bundle 失败:", t);
      } else {
        r.load(e, cc.Prefab, function (t, r) {
          if (t) {
            console.error("加载 " + e + " 失败:", t);
          } else {
            n.currentMapNode && n.currentMapNode.destroy();
            var i = cc.instantiate(r);
            n.MapRoot.addChild(i);
            i.setPosition(0, 0);
            i.setAnchorPoint(cc.v2(.5, .5));
            n.currentMapNode = i;
            o && n.scheduleOnce(o, .05);
          }
        });
      }
    });
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "MapRoot", undefined);
  return o = cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_ProgressCtrl;