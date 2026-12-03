var i;
var r = cc.Enum({
  INITED: 0,
  RUNNING: 1,
  OVER: 2,
  STOP: 3
});
cc.Class(((i = {
  extends: cc.Component,
  eventExecutor: null,
  callback: null,
  totalTime: null,
  state: null,
  properties: {},
  init(t, e, i) {
    this.eventExecutor = t;
    this.callback = i;
    this.state = r.INITED;
    this.isReady = false;
  },
  isOver() {
    return this.state == r.OVER;
  },
  onEventOver() {
    this.state = r.OVER;
    this.callback && this.callback();
  },
  update(t) {
    if (!(BattleMgr.isPause || BattleMgr.isOver() || this.isPause || this.state != r.RUNNING)) {
      t = Math.min(.05, t);
      this.step(t);
    }
  },
  step(t) {
    this.totalTime += t;
  },
  onPause() {
    this.pauseCount++;
    this.isPause = true;
  },
  onResume() {
    this.pauseCount--;
    this.pauseCount <= 0 && (this.isPause = false);
  },
  startReadyTimeLine() {
    this.offWaitEvent();
    this.resetData();
  },
  startTimeLine() {
    this.offWaitEvent();
    this.checkReady();
    this.runTimeLine();
    this.step(0);
  },
  checkReady() {
    this.isReady || this.resetData();
  },
  resetData() {
    this.pauseCount = 0;
    this.isPause = false;
    this.isReady = true;
  },
  runTimeLine() {
    this.state = r.RUNNING;
  },
  stopTimeLine() {
    this.state = r.STOP;
    this.resetData();
  },
  applyEvents() {},
  offWaitEvent() {
    if (this.waitEvent) {
      GlobalEvent.off(this.waitEvent, this.onWaitEvent, this);
      this.waitEvent = null;
    }
  },
  onWaitEvent() {
    this.offWaitEvent();
    this.onResume();
  }
}).applyEvents = function (t) {
  var e = this[t.func];
  var i = this;
  if (!e) {
    e = this.eventExecutor[t.func];
    i = this.eventExecutor;
  }
  if (e) {
    e.apply(i, t.params);
  } else {
    cc.error("No trigger func", t.func);
  }
}, i.pause = function () {
  this.onPause();
}, i.resume = function () {
  this.onResume();
}, i.waitForEvent = function (t) {
  this.waitEvent = t;
  GlobalEvent.on(t, this.onWaitEvent, this);
  this.onPause();
}, i));