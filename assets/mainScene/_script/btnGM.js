cc.Class({
  extends: cc.Component,
  interval: null,
  pressedCount: null,
  properties: {},
  onLoad() {
    this.interval = 0;
    this.pressedCount = 0;
    this.node.zIndex = cc.macro.MAX_ZINDEX;
  },
  onPressed(t, e) {
    if (DataMgr.isGameMgr() && (this.interval = 3, this.pressedCount++, this.pressedCount >= 5)) {
      var i = e;
      Utils.isStringNull(i) && (i = "GMPanel");
      this.openPanel(i);
      this.interval = 0;
      this.pressedCount = 0;
    }
  },
  update(t) {
    if (this.interval > 0) {
      this.interval -= t;
      this.interval <= 0 && (this.pressedCount = 0);
    }
  },
  openPanel(t) {
    UiMgr.openPanel(t, {
      zIndex: Define.UI_MAX_ZINDEX
    });
  }
});