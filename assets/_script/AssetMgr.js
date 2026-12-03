cc.Class({
  extends: cc.Component,
  loadedBundleList: null,
  properties: {},
  onLoad() {
    this.cachePrefabList = {};
    this.loadedBundleList = {};
    this.nessaseryBundleList = Define.NESSASERY_BUNDLES;
    this.delayLoadBundleList = Define.DELAY_BUNDLES;
    cc.game.addPersistRootNode(this.node);
    window.AssetMgr = this;
  },
  start() {
    this.loadNessaseryBundles();
  },
  getBundleCount() {
    return this.nessaseryBundleList.length;
  },
  isNessaseryBundleLoaded() {
    return this.nessaseryBundleList.length <= 0;
  },
  loadPrefab(t, e, i) {
    var n = cc.assetManager.getBundle(t);
    if (!n) {
      cc.error("分包尚未加载", t, e);
      return void (i && i("bundle not found", null));
    }
    n.load(e, cc.Prefab, function (t, e) {
      t && console.log(t);
      i && i(t, e);
    }.bind(this));
  },
  preloadPrefab(t, e, i) {
    var n = cc.assetManager.getBundle(t);
    if (!n) {
      cc.error("分包尚未加载", t, e);
      return void (i && i("bundle not found", null));
    }
    n.preload(e, cc.Prefab, function (t, e) {
      t && console.log(t);
      i && i(t, e);
    }.bind(this));
  },
  isMainSceneReady() {
    return this.isBundleLoaded(Define.BUNDLE.MAIN_SCENE) && this.isBundleLoaded(Define.BUNDLE.UI) && this.isBundleLoaded(Define.BUNDLE.ICON);
  },
  isBattleReady() {
    return this.isBundleLoaded(Define.BUNDLE.BATTLE_SCENE) && this.isBundleLoaded(Define.BUNDLE.SPINE) && this.isBundleLoaded(Define.BUNDLE.CHARACTER);
  },
  isSubBattleReady() {
    return this.isBundleLoaded(Define.BUNDLE.BATTLE_SCENE) && this.isBundleLoaded(Define.BUNDLE.SPINE) && this.isBundleLoaded(Define.BUNDLE.SUB_BATTLE) && this.isBundleLoaded(Define.BUNDLE.CHARACTER);
  },
  loadSpriteFrame(t, e, i) {
    var n = cc.assetManager.getBundle(t);
    if (!n) {
      cc.error("分包尚未加载", t, e);
      return void (i && i("bundle not found", null));
    }
    n.load(e, cc.SpriteFrame, function (t, e) {
      i && i(t, e);
    }.bind(this));
  },
  loadAsset(t, e, i, n) {
    var r = cc.assetManager.getBundle(t);
    if (!r) {
      cc.error("分包尚未加载", t, e);
      return void (n && n("bundle not found", null));
    }
    r.load(e, i, function (t, e) {
      n && n(t, e);
    }.bind(this));
  },
  loadNessaseryBundles() {
    var t = this;
    var e = this.nessaseryBundleList.shift();
    if (e) {
      this.loadBundle(e, function () {
        GlobalEvent.emit("NESSASERY_BUNDLE_LOADED");
        t.loadNessaseryBundles();
      });
    } else {
      this.onNessaseryBundlesLoaded();
    }
  },
  loadBundle(t, e) {
    var i = this;
    if (cc.assetManager.getBundle(t)) {
      this.onBundleLoaded(t, e);
    } else {
      cc.assetManager.loadBundle(t, null, function (n) {
        if (n) {
          i.loadBundle(t, e);
          return void cc.error("loadMainSceneBundle error", n);
        }
        i.onBundleLoaded(t, e);
      });
    }
  },
  onBundleLoaded(t, e) {
    var i = this;
    this.scheduleOnce(function () {
      i.loadedBundleList[t] = true;
      GlobalEvent.emit("BUNDLE_LOADED", t);
      GlobalEvent.emit("BUNDLE_LOADED_" + t);
      e && e(t);
      t === Define.BUNDLE.UI && UiMgr.onUiBundleLoaded();
    }, 0);
  },
  onNessaseryBundlesLoaded() {
    var t = this;
    this.scheduleOnce(function () {
      GlobalEvent.emit("NESSASERY_BUNDLES_LOADED");
      t.loadDelayBundles();
    });
  },
  checkDelayBundlesLoaded() {
    for (var t = 0; t < this.delayLoadBundleList.length; t++) {
      var e = this.delayLoadBundleList[t];
      if (!this.loadedBundleList[e]) {
        return;
      }
    }
    GlobalEvent.emit("ALL_BUNDLES_LOADED");
  },
  loadDelayBundles() {
    var t = this;
    for (var e = 0; e < this.delayLoadBundleList.length; e++) {
      var i = this.delayLoadBundleList[e];
      this.loadBundle(i, function () {
        t.checkDelayBundlesLoaded();
      });
    }
  },
  loadTexture(t, e, i, n) {
    this.loadSpriteFrame(e, i, function (e, i) {
      t && cc.isValid(t) && (t.spriteFrame = i);
      n && n(e, i);
    });
  },
  loadIconTexture(t, e, i) {
    this.loadSpriteFrame(Define.BUNDLE.ICON, e, function (e, n) {
      t && cc.isValid(t) && (t.spriteFrame = n);
      i && i(e, n);
    });
  },
  loadSpine(t, e, i) {
    this.loadAsset(Define.BUNDLE.SPINE, e, sp.SkeletonData, function (e, n) {
      if (e) {
        cc.error("loadSpine error", e);
      } else {
        t && cc.isValid(t) && (t.skeletonData = n);
        i && i(e, n);
      }
    });
  },
  loadScene(t, e, i) {
    var n = cc.assetManager.getBundle(t);
    if (!n) {
      cc.error("分包尚未加载", t, e);
      return void (i && i("bundle not found", null));
    }
    n.loadScene(e, function (t, e) {
      t || cc.director.runScene(e);
      i && i(t, e);
    });
  },
  isBundleLoaded(t) {
    return this.loadedBundleList[t];
  }
});