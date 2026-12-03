var $z1BattleFx = require("BattleFx");
cc.Class({
  extends: $z1BattleFx,
  properties: {
    targetPosition: cc.v2(360, 305)
  },
  onAnimFinished() {
    var t = this;
    var e = this.node.convertToNodeSpaceAR(this.targetPosition);
    this.spriteNode.stopAllActions();
    cc.tween(this.spriteNode).to(.6, {
      x: e.x,
      y: e.y
    }, {
      easing: "sineOut"
    }).call(function () {
      t.removeSelf();
    }).start();
  }
});