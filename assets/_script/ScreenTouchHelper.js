(function () {
  var t = window.cc;
  var e = t.internal.inputManager.handleTouchesBegin;
  t.internal.inputManager.handleTouchesBegin = function (t) {
    e.call(this, t);
    this.currTouchCount = this.currTouchCount || 0;
    this.currTouchCount += t.length;
    GlobalEvent.emit("ON_SCREEN_TOUCH_BEGIN", t);
  };
  var i = t.internal.inputManager.handleTouchesMove;
  t.internal.inputManager.handleTouchesMove = function (t) {
    i.call(this, t);
    GlobalEvent.emit("ON_SCREEN_TOUCH_MOVE", t);
  };
  var n = t.internal.inputManager.handleTouchesEnd;
  t.internal.inputManager.handleTouchesEnd = function (t) {
    n.call(this, t);
    this.currTouchCount -= t.length;
    GlobalEvent.emit("ON_SCREEN_TOUCH_END", t);
  };
  var r = t.internal.inputManager.handleTouchesCancel;
  t.internal.inputManager.handleTouchesCancel = function (t) {
    r.call(this, t);
    this.currTouchCount -= t.length;
    GlobalEvent.emit("ON_SCREEN_TOUCH_CANCEL", t);
  };
  t.internal.inputManager.getTouchCount = function () {
    return this.currTouchCount || 0;
  };
})();