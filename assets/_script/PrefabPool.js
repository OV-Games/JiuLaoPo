cc.Class({
  extends: cc.Component,
  nodePool: null,
  properties: {
    useCache: true,
    prefab: cc.Prefab
  },
  onLoad() {
    this.nodePool = new cc.NodePool();
  },
  getObj() {
    if (this.useCache) {
      var t = this.nodePool.get();
      t || (t = cc.instantiate(this.prefab));
      return t;
    }
    return cc.instantiate(this.prefab);
  },
  putObj(t) {
    if (t) {
      if (this.useCache) {
        this.nodePool.put(t);
      } else {
        t.destroy();
      }
    }
  },
  clearPool() {
    this.nodePool.clear();
  },
  onDestroy() {
    this.clearPool();
  }
});