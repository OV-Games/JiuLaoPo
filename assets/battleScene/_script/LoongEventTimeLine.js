var $z1EventTimeLineBase = require("EventTimeLineBase");
cc.Enum({
  INITED: 0,
  RUNNING: 1,
  OVER: 2,
  STOP: 3
});
cc.Class({
  extends: $z1EventTimeLineBase,
  multiEventList: null,
  nextIndexArray: null,
  properties: {},
  init(t, e, i) {
    this.multiEventList = e;
    this._super(t, e, i);
  },
  step(t) {
    this.totalTime += t;
    var e = 0;
    for (var i = 0; i < this.multiEventList.length; i++) {
      var r = this.multiEventList[i];
      var o = this.nextIndexArray[i] || 0;
      var n = BattleMgr.getLoongTimeScale(i);
      this.setTotalTime(i, t * n);
      if (o >= r.length) {
        e++;
      } else {
        for (var a = o; a < r.length; a++) {
          var s = r[a];
          if (!(s.frame <= this.getTotalTime(i))) {
            break;
          }
          this.applyEvents(s);
          this.nextIndexArray[i] = a + 1;
          if (this.isPause || BattleMgr.isPause) {
            break;
          }
        }
      }
    }
    e >= this.multiEventList.length && this.onEventOver();
  },
  startReadyTimeLine() {
    this._super();
    var t = 0;
    for (var e = 0; e < this.multiEventList.length; e++) {
      var i = this.multiEventList[e];
      var r = this.nextIndexArray[e] || 0;
      if (r >= i.length) {
        t++;
      } else {
        for (var o = r; o < i.length; o++) {
          var n = i[o];
          if (!(n.frame < 0)) {
            break;
          }
          this.applyEvents(n);
          this.nextIndexArray[e] = o + 1;
          if (this.isPause || BattleMgr.isPause) {
            break;
          }
        }
      }
    }
    t >= this.multiEventList.length && this.onEventOver();
  },
  resetData() {
    this._super();
    this.totalTime = 0;
    this.totalTimeArray = [];
    this.nextIndexArray = [];
  },
  getTotalTime(t) {
    return this.totalTimeArray[t] || 0;
  },
  setTotalTime(t, e) {
    this.totalTimeArray[t] || (this.totalTimeArray[t] = 0);
    this.totalTimeArray[t] += e;
  },
  getNextEventFrame(t) {
    var e = this.nextIndexArray[t];
    var i = this.multiEventList[t];
    if (!i) {
      return 0;
    }
    if (e >= i.length) {
      return 0;
    }
    var r = i[e].frame - this.getTotalTime(t);
    return Math.max(r, 0);
  }
});