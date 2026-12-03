var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  properties: {
    anim: cc.Animation
  },
  onLoad() {
    this.onEvent("ON_PAUSE", this.onPause);
    this.onEvent("ON_RESUME", this.onResume);
  },
  onInit() {
    this._super();
    this.anim.play();
  },
  onPause() {
    this.anim.pause();
  },
  onResume() {
    this.anim.resume();
  }
});