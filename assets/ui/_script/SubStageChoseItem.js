cc.Class({
  extends: cc.Component,
  index: null,
  isLock: null,
  callback: null,
  properties: {
    label: cc.Label,
    lockNode: cc.Node
  },
  init(t, e, i, n) {
    this.index = t;
    this.isLock = e;
    this.callback = i;
    n = n || "第${0}关";
    this.label.string = Utils.stringFormat(n, t + 1);
    if (this.isLock) {
      this.lockNode.active = true;
    } else {
      this.lockNode.active = false;
    }
  },
  onPressed() {
    if (this.isLock) {
      Utils.showTip("通关前置关卡解锁");
    } else {
      this.callback && this.callback(this.index);
    }
  }
});