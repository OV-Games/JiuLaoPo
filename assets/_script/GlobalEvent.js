var i = new cc.EventTarget();
var n = {
  on(t, e, n) {
    e || cc.error(t);
    i.on(t, e, n);
  },
  once(t, e, n) {
    i.once(t, e, n);
  },
  off(t, e, n) {
    i.off(t, e, n);
  },
  targetOff(t) {
    i.targetOff(t);
  },
  removeAll(t) {
    i.removeAll(t);
  },
  emit(t, e, n, r, o, a) {
    i.emit(t, e, n, r, o, a);
  },
  clear() {
    for (var t in i._callbackTable) {
      i.removeAll(t);
    }
  }
};
window.GlobalEvent = n;