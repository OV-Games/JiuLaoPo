cc.Class({
  extends: cc.Component,
  properties: {
    bgNode: cc.Node,
    iconNode: cc.Node,
    gridNode: cc.Node
  },
  onLoad() {
    this.gridNode.on(cc.Node.EventType.TOUCH_START, this.onTouchItem, this);
    this.gridNode.on(cc.Node.EventType.TOUCH_MOVE, this.onMoveItem, this);
    this.gridNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.gridNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
  },
  setColor(t) {
    if (t) {
      this.bgNode.active = true;
      this.bgNode.color = t;
    } else {
      this.bgNode.active = false;
    }
  },
  setIconState(t) {
    this.iconNode.active = t;
  },
  onTouchItem(t) {
    BagMgr.isGridEditMode && BagMgr.onCombineNodeTouch(t);
  },
  onMoveItem(t) {
    BagMgr.isGridEditMode && BagMgr.onCombineNodeMove(t);
  },
  onTouchEnd(t) {
    BagMgr.isGridEditMode && BagMgr.onCombineNodeMoveEnd(t);
  },
  onTouchCancel(t) {
    this.onTouchEnd(t);
  }
});