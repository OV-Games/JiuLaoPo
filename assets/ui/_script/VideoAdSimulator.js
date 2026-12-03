var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  callbackObj: null,
  properties: {
    countDownTimer: {
      visible: false,
      get() {
        return this._countDownTimer;
      },
      set(t) {
        this._countDownTimer = t;
        this.updateTimerLabel();
      }
    },
    timerLabel: cc.Label,
    videoTime: 15
  },
  update(t) {
    this.countDownTimer <= 0 || (this.countDownTimer -= t);
  },
  onInit(t) {
    this.callbackObj = t.callbackObj;
    this.countDownTimer = this.videoTime;
    this.node.zIndex = cc.macro.MAX_ZINDEX;
  },
  updateTimerLabel() {
    if (this.countDownTimer <= 0) {
      this.timerLabel.string = "已获得奖励";
    } else {
      this.timerLabel.string = Math.ceil(this.countDownTimer) + "秒后获得奖励";
    }
  },
  onClosed() {
    if (this.callbackObj) {
      if (this.countDownTimer > 0) {
        this.callbackObj.fail && this.callbackObj.fail();
      } else {
        this.callbackObj.success && this.callbackObj.success();
      }
    }
  }
});