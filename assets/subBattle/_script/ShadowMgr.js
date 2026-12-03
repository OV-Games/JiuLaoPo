cc.Class({
  extends: cc.Component,
  shadowPool: null,
  properties: {
    shadowPrefab: cc.Prefab,
    shadowRoot: cc.Node
  },
  onLoad() {
    window.ShadowMgr = this;
    this.shadowPool = new cc.NodePool();
  },
  newShadow() {
    var t = this.shadowPool.get();
    t || (t = cc.instantiate(this.shadowPrefab));
    t.parent = this.shadowRoot;
    return t;
  },
  removeShadow(t) {
    this.shadowPool.put(t);
  }
});