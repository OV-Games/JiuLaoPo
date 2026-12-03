var _n7;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
var $z1PhysicsColliderCtrl = require("PhysicsColliderCtrl");
var $z1ProgressCtrl = require("ProgressCtrl");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var def_Result = function (t) {
  function _ctor() {
    var e = null !== t && t.apply(this, arguments) || this;
    e.winNd = null;
    e.loseNd = null;
    e.closeBtn = null;
    e.isWin = false;
    e.isRe = false;
    e.winTimer = null;
    e.loseTimer = null;
    return e;
  }
  var o;
  cc__extends(_ctor, t);
  o = _ctor;
  _ctor.prototype.onLoad = function () {
    o.instance = this;
    this.winNd.active = false;
    this.loseNd.active = false;
    this.closeBtn.active = false;
    this.nodeListener();
  };
  _ctor.prototype.nodeListener = function () {
    var t = this;
    this.loseNd.on(cc.Node.EventType.TOUCH_END, function () {
      console.log("重新开始");
      $z1ProgressCtrl.default.instance.deleteMap();
      t.scheduleOnce(function () {
        t.loseEnd();
      }, .05);
    });
  };
  _ctor.prototype.lose = function () {
    var t = this;
    console.log("游戏结束", this.isRe);
    if (this.winTimer) {
      this.unschedule(this.winTimer);
      this.winTimer = null;
      this.winNd.active = false;
    }
    $z1PhysicsColliderCtrl.default.instance.over(true);
    this.isWin = false;
    this.isRe = false;
    this.loseTimer = function () {
      t.loseNd.active = true;
      t.closeBtn.active = true;
    };
    this.scheduleOnce(this.loseTimer, 4);
  };
  _ctor.prototype.loseEnd = function () {
    this.loseNd.active = false;
  };
  _ctor.prototype.isReSet = function (t) {
    this.isRe = t;
    this.unschedule(this.loseTimer);
    this.unschedule(this.winTimer);
  };
  _ctor.prototype.win = function () {
    var t = this;
    if (this.loseTimer) {
      this.unschedule(this.loseTimer);
      this.loseTimer = null;
      this.loseNd.active = false;
    }
    $z1PhysicsColliderCtrl.default.instance.over(true);
    this.isWin = true;
    this.isRe = false;
    this.winTimer = function () {
      t.winNd.active = true;
      t.scheduleOnce(function () {
        if ($z1ProgressCtrl.default.instance.nextMap()) {
          t.winNd.active = false;
        } else {
          t.closeBtn.active = true;
        }
      }, 2);
    };
    this.scheduleOnce(this.winTimer, 1);
  };
  _ctor.instance = null;
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winNd", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "loseNd", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "closeBtn", undefined);
  return o = cc__decorate([ccp_ccclass], _ctor);
}(cc.Component);
exports.default = def_Result;