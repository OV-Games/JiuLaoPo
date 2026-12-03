cc.Class({
  extends: cc.Component,
  leftTime: null,
  endTime: null,
  countDownCB: null,
  isRunning: null,
  str: null,
  properties: {
    isBigTime: false,
    timerLabel: cc.Label,
    timerRichText: cc.RichText
  },
  onLoad() {
    this.isRunning = false;
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.LanguageMgr = Utils.getRootModel("LanguageMgr");
    GlobalEvent.on("ON_GAME_SHOW", this.updateLeftTime, this);
  },
  onEnable() {
    this.isRunning && this.updateLeftTime();
  },
  updateLeftTime() {
    var t = this.PlatformUtils.getRealServerTime();
    this.leftTime = this.endTime - t;
    this.checkOver();
  },
  startTimer(t, e) {
    this.leftTime = t;
    this.PlatformUtils || (this.PlatformUtils = Utils.getRootModel("PlatformUtils"));
    this.isRunning = true;
    this.endTime = this.PlatformUtils.getRealServerTime() + t;
    this.countDownCB = e;
    this.updateTimerLabel();
    this.unschedule(this.updateTimer);
    this.schedule(this.updateTimer, 1);
  },
  stopTimer() {
    this.isRunning = false;
    this.unschedule(this.updateTimer);
    this.endTimerLabel();
  },
  checkOver() {
    return this.leftTime <= 0 && (this.leftTime = 0, this.unschedule(this.updateTimer), this.updateTimerLabel(), this.countDownCB && this.countDownCB(), this.isRunning = false, true);
  },
  updateTimer() {
    this.leftTime--;
    this.checkOver() || this.updateTimerLabel();
  },
  getTimerLabel() {
    if (this.timerLabel) {
      return this.timerLabel;
    } else {
      if (this.timerRichText) {
        return this.timerRichText;
      } else {
        return undefined;
      }
    }
  },
  updateTimerLabel() {
    var t;
    var e = this.getTimerLabel();
    if (e) {
      t = this.isBigTime ? Utils.getAdvanceTimerStr(this.leftTime) : Utils.getTimerStr(this.leftTime);
      this.formatId && (t = this.LanguageMgr.getLocalizedString(this.formatId, [t]));
      e && (e.string = t);
      this.leftTime <= 0 && this.endTimerLabel();
    }
  },
  setStr(t) {
    this.str = t;
  },
  endTimerLabel() {
    var t = this.getTimerLabel();
    this.str && t && (t.string = this.str);
  },
  lessTimer(t) {
    this.leftTime -= t;
    this.checkOver() || this.updateTimerLabel();
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  },
  setFormat(t) {
    this.formatId = t;
  }
});