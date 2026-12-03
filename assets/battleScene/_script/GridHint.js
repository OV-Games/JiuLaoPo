cc.Class({
  extends: cc.Component,
  properties: {
    bgNode: cc.Node
  },
  setColor(t) {
    if (t) {
      this.bgNode.active = true;
      this.bgNode.color = t;
    } else {
      this.bgNode.active = false;
    }
  }
});