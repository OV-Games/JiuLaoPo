cc.Class({
  extends: cc.Component,
  tipPool: null,
  properties: {
    tipPrefab: cc.Prefab
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    this.node.zIndex = cc.macro.MAX_ZINDEX;
    window.UiTipMgr = this;
    this.tipPool = new cc.NodePool();
  },
  showTip(t) {
    var e = this.getTipNode();
    e.parent = this.node;
    e.getComponent("UiTip").init(t, this.putTip.bind(this));
  },
  getTipNode() {
    var t = this.tipPool.get();
    t || (t = cc.instantiate(this.tipPrefab));
    return t;
  },
  putTip(t) {
    this.tipPool.put(t);
  },
  onDestroy() {
    window.UiTipMgr = null;
  }
});