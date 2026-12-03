cc.Class({
  extends: cc.Component,
  properties: {},
  on(t, e) {
    return GlobalEvent.on(t, e, this);
  },
  off(t, e) {
    return GlobalEvent.off(t, e, this);
  },
  emit() {
    return GlobalEvent.emit.apply(GlobalEvent, arguments);
  },
  offAll() {
    GlobalEvent.targetOff(this);
  },
  onDestroy() {
    this.offAll();
  }
});