cc.Class({
  extends: cc.Component,
  properties: {
    contentLabel: cc.Label,
    animation: cc.Animation
  },
  onLoad() {
    this.animation.on(cc.Animation.EventType.FINISHED, this.onAnimFinished, this);
  },
  init(t, e) {
    this.contentLabel.string = t;
    this.animation.play();
    this.callback = e;
  },
  onAnimFinished() {
    this.callback && this.callback(this.node);
  }
});