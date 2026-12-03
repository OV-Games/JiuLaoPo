var i = {
  waitForOpenUI: {},
  currOpenedUiList: {},
  uiList: {},
  init() {
    this.currOpenedUiList = {};
    this.uiList = {};
  },
  cachePanel(t) {
    var e = this.uiList[t];
    e && cc.isValid(e) || this.loadPrefab(Define.UI_PREFAB_PATH + t, function (e, i) {
      if (e) {
        cc.error(e.message || e);
      } else {
        var n = cc.instantiate(i);
        n.name = t;
        this.uiList[t] = n;
      }
    }.bind(this));
  },
  openPanel(t, e, i) {
    undefined === i && (i = false);
    e = e || {};
    if (AssetMgr.isBundleLoaded(Define.BUNDLE.UI)) {
      if (!this.isUiOpened(t) || i) {
        this.currOpenedUiList[t] = true;
        var n = this.uiList[t];
        GlobalEvent.emit("SHOW_MASK_ALL", true);
        if (n && cc.isValid(n)) {
          this.showUI(n, e);
        } else {
          this.loadPrefab(Define.UI_PREFAB_PATH + t, function (i, n) {
            if (i) {
              cc.error(i.message || i);
              GlobalEvent.emit("HIDE_MASK_ALL");
              return void (this.currOpenedUiList[t] = false);
            }
            var r = cc.instantiate(n);
            r.name = t;
            e.do_not_cache || (this.uiList[t] = r);
            e.justLoad = true;
            this.showUI(r, e);
          }.bind(this));
        }
      } else {
        this.addToWaitOpenList(t, e);
      }
    } else {
      this.addToWaitOpenList(t, e);
    }
  },
  showUI(t, e) {
    t.parent = e.parent || cc.director.getScene();
    e.zIndex = e.zIndex || Define.UI_PANEL_ZINDEX;
    t.zIndex = e.zIndex;
    var i = t.getComponent("UiPanel");
    if (i) {
      e.justLoad && i.panel && (i.panel.scale = 0);
      i.open(e);
    } else {
      GlobalEvent.emit("HIDE_MASK_ALL");
    }
  },
  addToWaitOpenList(t, e) {
    this.waitForOpenUI[t] = this.waitForOpenUI[t] || [];
    this.waitForOpenUI[t].push(e);
  },
  checkWaitOpenUi(t) {
    if (this.waitForOpenUI[t]) {
      var e = this.waitForOpenUI[t].shift();
      e && this.openPanel(t, e);
    }
  },
  isUiOpened(t) {
    return this.currOpenedUiList[t];
  },
  onUiPanelClosed(t) {
    this.clearFromOpenedList(t);
    this.checkWaitOpenUi(t);
  },
  clearFromOpenedList(t) {
    this.currOpenedUiList[t] = false;
  },
  clearUI() {
    this.uiList = {};
    this.currOpenedUiList = {};
  },
  closeAllPanel() {
    GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
  },
  closePanel(t) {
    if (this.isUiOpened(t)) {
      var e = this.uiList[t];
      if (e) {
        var i = e.getComponent("UiPanel");
        i && i.close();
      }
    }
  },
  loadPrefab(t, e) {
    AssetMgr.loadPrefab(Define.BUNDLE.UI, t, function (t, i) {
      e && e(t, i);
    }.bind(this));
  },
  showTip(t) {
    window.CommonTipMgr.instance && window.CommonTipMgr.instance.showTip(t);
  },
  onUiBundleLoaded() {
    this.checkWaitOpenUi("CommonDialog");
    this.checkWaitOpenUi("CommonDialogTip");
    this.checkWaitOpenUi("UserInfoProtectGuide");
    this.checkWaitOpenUi("UserAgreementPanel");
    this.checkWaitOpenUi("RealNamePanel");
    this.checkWaitOpenUi("LoginPlatformChosePanel");
  }
};
window.UiMgr = i;