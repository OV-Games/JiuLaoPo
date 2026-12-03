var $z1TimerLabel = require("TimerLabel");
cc.Class({
  extends: $z1TimerLabel,
  format: null,
  properties: {},
  startTimerWithFormat(t, e, i) {
    this.format = e;
    this.startTimer(t, i);
  },
  updateTimerLabel() {
    var t = this.getTimerLabel();
    if (t) {
      this.format;
      if (this.isBigTime) {
        t.string = Utils.stringFormat(this.format, Utils.getAdvanceTimerStr(this.leftTime));
      } else {
        t.string = Utils.stringFormat(this.format, Utils.getTimerStr(this.leftTime));
      }
      this.leftTime <= 0 && this.endTimerLabel();
    }
  }
});