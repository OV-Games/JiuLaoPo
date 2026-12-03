var $z1EventTimeLineBase = require("EventTimeLineBase");
cc.Enum({
  INITED: 0,
  RUNNING: 1,
  OVER: 2,
  STOP: 3
});
cc.Class({
  extends: $z1EventTimeLineBase,
  eventList: null,
  nextIndex: null,
  properties: {},
  init(t, e, i) {
    this.eventList = e;
    this._super(t, e, i);
  },
  step(t) {
    this.totalTime += t;
    var e = this.nextIndex;
    if (e >= this.eventList.length) {
      this.onEventOver();
    } else {
      for (var i = e; i < this.eventList.length; i++) {
        var r = this.eventList[i];
        if (!(r.frame <= this.totalTime)) {
          break;
        }
        this.applyEvents(r);
        this.nextIndex = i + 1;
        if (this.isPause || BattleMgr.isPause) {
          break;
        }
      }
    }
  },
  startReadyTimeLine() {
    this._super();
    var t = this.nextIndex;
    if (t >= this.eventList.length) {
      this.onEventOver();
    } else {
      for (var e = t; e < this.eventList.length; e++) {
        var i = this.eventList[e];
        if (!(i.frame < 0)) {
          break;
        }
        this.applyEvents(i);
        this.nextIndex = e + 1;
        if (this.isPause || BattleMgr.isPause) {
          break;
        }
      }
    }
  },
  resetData() {
    this._super();
    this.totalTime = 0;
    this.nextIndex = 0;
  }
});