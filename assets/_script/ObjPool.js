cc.Class({
  extends: cc.Component,
  _pool_list: null,
  prefabList: null,
  poolMinSize: null,
  preloadCheckCd: null,
  properties: {
    useCache: true,
    bundleName: "",
    prefabPath: ""
  },
  onLoad() {
    this._pool_list = {};
    this._obj_count = 0;
    this.prefabList = {};
    this.poolMinSize = {};
    this.preloadCheckCd = .1;
  },
  loadPrefab(t, e) {
    AssetMgr.loadPrefab(this.bundleName, this.prefabPath + t, e);
  },
  getObj(t, e) {
    if (this.useCache) {
      this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
      var i = this._pool_list[t].get();
      if (i) {
        e && e(i);
      } else {
        if (this.prefabList[t]) {
          var n = cc.instantiate(this.prefabList[t]);
          e && e(n);
          return n;
        }
        this.loadPrefab(t, function (i, n) {
          if (i) {
            console.error(i);
          } else {
            this.prefabList[t] = n;
            var r = cc.instantiate(n);
            e && e(r);
          }
        }.bind(this));
      }
    } else {
      this.loadPrefab(t, function (t, i) {
        if (t) {
          console.error(t);
        } else {
          var n = cc.instantiate(i);
          e && e(n);
        }
      }.bind(this));
    }
    this._obj_count++;
  },
  putObj(t, e) {
    if (e) {
      if (this.useCache) {
        this._putObj(t, e);
      } else {
        e.destroy();
      }
      this._obj_count--;
    }
  },
  _putObj(t, e) {
    this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
    this._pool_list[t].put(e);
  },
  preloadObj(t) {
    if (this.prefabList[t]) {
      var e = cc.instantiate(this.prefabList[t]);
      this._putObj(t, e);
    } else {
      this.loadPrefab(t, function (e, i) {
        if (e) {
          console.error(e);
        } else {
          this.prefabList[t] = i;
          var n = cc.instantiate(i);
          this._putObj(t, n);
        }
      }.bind(this));
    }
  },
  update(t) {
    if (this.preloadCheckCd > 0) {
      this.preloadCheckCd -= t;
      if (this.preloadCheckCd <= 0) {
        this.checkPreloadPool(), this.preloadCheckCd += .1;
      }
    }
  },
  checkPreloadPool() {
    for (var t in this.poolMinSize) {
      if (Object.prototype.hasOwnProperty.call(this.poolMinSize, t)) {
        var e = this.poolMinSize[t];
        this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
        this._pool_list[t].size() < e && this.preloadObj(t);
      }
    }
  },
  setPoolMinSize(t) {
    undefined === t && (t = {});
    this.poolMinSize = t;
  },
  isEmpty() {
    return 0 == this._obj_count;
  },
  clearPool() {
    for (var t in this._pool_list) {
      this._pool_list.hasOwnProperty(t) && this._pool_list[t].clear();
    }
    this._pool_list = {};
    this.prefabList = {};
    this.poolMinSize = {};
  },
  onDestroy() {
    this.clearPool();
  }
});