cc.Class({
  extends: cc.Component,
  running: null,
  isPause: null,
  timer: null,
  repeat: null,
  count: null,
  callback: null,
  properties: {
    interval: 1
  },
  onLoad() {
    this.running = false;
    this.isPause = true;
  },
  startTimer(t, e, i) {
    this.running = true;
    this.isPause = false;
    this.interval = e;
    this.timer = e;
    this.repeat = i;
    this.count = 0;
    this.callback = t;
  },
  update(t) {
    if (this.running && !this.isPause && (this.timer -= t, this.timer <= 0)) {
      this.count++;
      this.callback && this.callback(this.count);
      if (this.repeat && this.count >= this.repeat) {
        return void this.stopTimer();
      }
      this.timer += this.interval;
    }
  },
  pauseTimer() {
    this.isPause = true;
  },
  resumeTimer() {
    this.isPause = false;
  },
  stopTimer() {
    this.running = false;
  }
});