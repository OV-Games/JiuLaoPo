var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  properties: {},
  onLoad() {
    this._super();
    this.moduleVersion = 1;
  },
  onDataLoaded() {
    for (var t = 0; t < Define.ECONOMIC_RESOURCE_LIST.length; t++) {
      Define.ECONOMIC_RESOURCE_LIST[t];
    }
  },
  initDataKey() {
    this._super();
    for (var t = 0; t < Define.ECONOMIC_RESOURCE_LIST.length; t++) {
      var e = Define.ECONOMIC_RESOURCE_LIST[t];
      this.addDataKey(e);
    }
  },
  getResource(t) {
    return this.getIntData(t, 0);
  },
  setResource(t, e) {
    var i;
    this.setIntData(t, e, true);
    this.emit("UPDATE_ECONOMIC", ((i = {})[t] = e, i));
    this.emit("UPDATE_ECONOMIC_" + t, e);
    this.save();
  },
  addResource(t, e, i) {
    this.setResource(t, this.getResource(t) + e);
    this.emit("ON_RESOURCE_OBTAIN", t, e, i);
  },
  consumeResource(t, e, i) {
    e = Math.abs(e);
    var n = this.getResource(t);
    return !(e > n || (this.setResource(t, n - e), this.emit("ON_RESOURCE_CONSUME", t, e, i), 0));
  },
  canPay(t) {
    if (!t) {
      return false;
    }
    for (var e in t) {
      if (t.hasOwnProperty(e) && t[e] > this.getResource(e)) {
        return false;
      }
    }
    return true;
  },
  obtain(t) {
    for (var e in t) {
      if (t.hasOwnProperty(e)) {
        var i = t[e];
        this.addResource(e, i);
      }
    }
  },
  pay(t, e, i) {
    var n = {};
    for (var r in t) {
      if (t.hasOwnProperty(r)) {
        var o = t[r];
        if (!this.consumeResource(r, o, i)) {
          this.obtain(n);
          return void (e && e.fail && e.fail(r));
        }
        n[r] = o;
      }
    }
    e && e.success && e.success();
  }
});