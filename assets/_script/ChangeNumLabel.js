cc.Class({
  extends: cc.Label,
  changeSpeed: null,
  displayNum: null,
  targetNum: null,
  maxNum: null,
  isInited: null,
  flyIndex: null,
  flyChangeValue: null,
  properties: {
    isTransKMG: {
      tooltip: "当数字过大时会使用字母去显示",
      displayName: "缩略显示",
      default: false
    },
    changeTime: {
      tooltip: "数字越小速度越大，不可小于0",
      displayName: "滚动速度",
      default: .5
    },
    flyLabelList: {
      displayName: "飘字预制体",
      default: [],
      type: [cc.Node]
    }
  },
  onLoad() {
    if (!this.isInited) {
      this.changeSpeed = 0;
      this.displayNum = 0;
      this.targetNum = 0;
      this.flyIndex = 0;
    }
  },
  reset() {
    this.changeSpeed = 0;
    this.displayNum = 0;
    this.targetNum = 0;
    this.flyIndex = 0;
    this.string = "0";
    this.isInited = false;
  },
  _setTargetNum(t, e) {
    this.displayNum = t;
    this.targetNum = t;
    this.maxNum = e;
    this._displayContent();
  },
  setTargetNum(t, e, i) {
    this.maxNum = e;
    if (!this.isInited || i) {
      this.displayNum = t;
      this.targetNum = t;
      this.flyIndex = 0;
      this._displayContent();
      this.isInited = true;
    } else {
      this.targetNum = t;
      var n = t - this.displayNum;
      if (0 == n) {
        this.flyChangeValue = null;
        return void this._displayContent();
      }
      this.changeSpeed = n / this.changeTime;
      this.flyChangeValue = n;
    }
  },
  addNum(t) {
    this.targetNum = this.displayNum + t;
    if (0 == t) {
      this.flyChangeValue = null;
      return void this._displayContent();
    }
    this.changeSpeed = t / this.changeTime;
    this.flyChangeValue = t;
  },
  flyNum(t) {
    var e = this.flyLabelList.length;
    if (!(e <= 0)) {
      var i = this.flyLabelList[this.flyIndex];
      var n = i.getComponent(cc.Label);
      var r = i.getComponent(cc.Animation);
      n.string = t > 0 ? "+" + Utils.getNumStrWithUnit(t) : Utils.getNumStrWithUnit(t);
      r.play("CommonFlyNum" + this.flyIndex);
      this.flyIndex++;
      this.flyIndex %= e;
    }
  },
  update(t) {
    if (this.changeSpeed) {
      if (this.flyChangeValue) {
        this.flyNum(this.flyChangeValue);
        this.flyChangeValue = null;
      }
      var e;
      e = this.changeSpeed < 0 ? Math.floor(this.changeSpeed * t) : Math.ceil(this.changeSpeed * t);
      this.displayNum += e;
      (this.changeSpeed > 0 && this.displayNum > this.targetNum || this.changeSpeed < 0 && this.displayNum < this.targetNum) && (this.displayNum = this.targetNum);
      this.displayNum == this.targetNum && (this.changeSpeed = 0);
      this._displayContent();
    }
  },
  _displayContent() {
    if (this.isTransKMG) {
      if (this.maxNum) {
        this.string = Utils.getNumStrWithUnit(this.displayNum, 2) + " / " + this.maxNum;
      } else {
        this.string = Utils.getNumStrWithUnit(this.displayNum, 2);
      }
    } else if (this.maxNum) {
      this.string = this.displayNum + " / " + this.maxNum;
    } else {
      this.string = this.displayNum;
    }
  }
});