cc.Class({
  extends: cc.Component,
  properties: {
    progressLabel: {
      displayName: "进度文本",
      type: cc.Label,
      default: null
    },
    progressBar: {
      displayName: "进度条",
      type: cc.ProgressBar,
      default: null
    }
  },
  setValue(t, e, i, n) {
    undefined === i && (i = 0);
    undefined === n && (n = null);
    if (e <= 0) {
      this.progressLabel.string = "MAX";
      return void (this.progressBar.progress = 1);
    }
    this.progressLabel && (this.progressLabel.string = Math.round(t) + " / " + e);
    var r;
    r = t >= e ? 1 : t <= 0 ? 0 : t / e;
    cc.Tween.stopAllByTarget(this.progressBar);
    if (i > 0) {
      cc.tween(this.progressBar).to(i, {
        progress: r
      }).call(function () {
        n && n();
      }).start();
    } else {
      this.progressBar.progress = r;
    }
  },
  setString(t, e) {
    this.progressLabel.string = t;
    this.progressBar.progress = e;
  }
});