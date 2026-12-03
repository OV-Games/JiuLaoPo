cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    this.node.zIndex = cc.macro.MAX_ZINDEX;
  }
});