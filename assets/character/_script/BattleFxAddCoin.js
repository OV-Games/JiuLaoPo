var $z1BattleFx = require("BattleFx");
cc.Class({
  extends: $z1BattleFx,
  properties: {},
  onAnimFinished() {
    var t = this;
    var e = BattleCoinMgr.getCoinIconPosition();
    var i = this.node.convertToNodeSpaceAR(e);
    this.spriteNode.stopAllActions();
    cc.tween(this.spriteNode).to(.5, {
      x: i.x,
      y: i.y
    }, {
      easing: "sineOut"
    }).call(function () {
      t.removeSelf();
    }).start();
  }
});