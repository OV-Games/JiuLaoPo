cc.Class({
  extends: cc.Component,
  isLeftDown: null,
  isADown: null,
  isRightDown: null,
  isDDown: null,
  properties: {},
  onLoad() {
    cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    this.isLeftDown = false;
    this.isADown = false;
    this.isRightDown = false;
    this.isDDown = false;
  },
  onKeyDown(t) {
    switch (t.keyCode) {
      case cc.macro.KEY.left:
        this.isLeftDown = true;
        break;
      case cc.macro.KEY.right:
        this.isRightDown = true;
        break;
      case cc.macro.KEY.a:
        this.isADown = true;
        break;
      case cc.macro.KEY.d:
        this.isDDown = true;
    }
  },
  onKeyUp(t) {
    switch (t.keyCode) {
      case cc.macro.KEY.left:
        this.isLeftDown = false;
        break;
      case cc.macro.KEY.right:
        this.isRightDown = false;
        break;
      case cc.macro.KEY.a:
        this.isADown = false;
        break;
      case cc.macro.KEY.d:
        this.isDDown = false;
    }
  },
  getDir() {
    var t = 0;
    (this.isLeftDown || this.isADown) && (t -= 1);
    (this.isRightDown || this.isDDown) && (t += 1);
    return t;
  },
  onDestroy() {
    cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
  }
});