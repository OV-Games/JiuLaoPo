cc.Class({
  extends: cc.Component,
  canvas: null,
  isFullScreen: null,
  properties: {},
  onLoad() {
    this.canvas = this.node.getComponent(cc.Canvas);
    if (cc.sys.isMobile) {
      window.addEventListener("resize", this.onResized.bind(this));
    } else {
      cc.view.on("canvas-resize", this.onResized, this);
    }
    this.updateFitMode();
  },
  onResized() {
    this.updateFitMode();
  },
  start() {},
  updateFitMode() {
    var t = cc.view.getFrameSize();
    var e = t.width;
    var i = t.height / e;
    this.isFullScreen = false;
    if (i < 1.7777777777777777) {
      this.canvas.fitHeight = true;
      this.canvas.fitWidth = true;
    } else {
      this.canvas.fitHeight = false;
      this.canvas.fitWidth = true;
      i >= Define.FULL_SCREEN_MIN_RATE && (this.isFullScreen = true);
    }
  },
  setFitHeight() {
    cc.Canvas.instance.fitHeight = true;
    cc.Canvas.instance.fitWidth = false;
  },
  setFitWidth() {
    cc.Canvas.instance.fitHeight = false;
    cc.Canvas.instance.fitWidth = true;
  }
});