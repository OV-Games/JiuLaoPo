var i = cc.Enum({
  Scale: 0,
  Fade: 1,
  Direct: 2
});
cc.Class({
  extends: cc.Component,
  beforeCloseCallback: null,
  closeCallback: null,
  openCallback: null,
  originalBgm: null,
  properties: {
    openAnim: {
      type: i,
      default: i.Scale,
      displayName: "打开方式",
      tooltip: "Scale为缩放弹出，Fade为渐显，Direct为直接打开"
    },
    closeAnim: {
      type: i,
      default: i.Scale,
      displayName: "关闭方式",
      tooltip: "Scale为缩放关闭，Fade为渐隐，Direct为直接关闭"
    },
    panel: cc.Node,
    isPanelSound: true,
    openSound: "ui_panel_open",
    closeSound: "ui_panel_open",
    bgm: ""
  },
  onLoad() {
    this.node.on("CLOSE_PANEL", this.closePanel, this);
  },
  init(t) {
    this.getComponents("UiComponent").forEach(function (e) {
      e.onInit && e.onInit(t);
    });
    GlobalEvent.on("CLOSE_ALL_UI_PANEL", this.close, this);
  },
  resetPanel() {
    if (this.panel) {
      this.panel.scale = 1;
      this.panel.x = 0;
      this.panel.y = 0;
    }
  },
  scaleOpen(t) {
    if (this.panel) {
      this.panel.scale = 0;
      this.panel.stopAllActions();
      this.panel.position = this.rawPosition;
      cc.tween(this.panel).to(.1, {
        scale: 1,
        position: cc.Vec2.ZERO
      }).call(function () {
        t && t();
      }).start();
    } else {
      t && t();
    }
  },
  fadeOpen(t) {
    this.node.opacity = 0;
    this.resetPanel();
    this.node.stopAllActions();
    cc.tween(this.node).to(.1, {
      opacity: 255
    }).call(function () {
      t && t();
    }).start();
  },
  directOpen(t) {
    this.node.opacity = 255;
    this.resetPanel();
    t && t();
  },
  runOpenAction(t) {
    switch (this.openAnim) {
      case i.Scale:
        this.scaleOpen(t);
        break;
      case i.Fade:
        this.fadeOpen(t);
        break;
      case i.Direct:
        this.directOpen(t);
    }
  },
  onOpened() {
    this.isPanelSound && !Utils.isStringNull(this.openSound) && AudioMgr.playEffect(this.openSound);
    if (!Utils.isStringNull(this.bgm)) {
      this.originalBgm = AudioMgr.playingBGM;
      AudioMgr.playBGM(this.bgm);
    }
    this.getComponents("UiComponent").forEach(function (t) {
      t.onOpened && t.onOpened();
    });
    this.openCallback && this.openCallback();
    GlobalEvent.emit("HIDE_MASK_ALL");
  },
  open(t) {
    var e = this;
    this.init(t);
    this.node.active = true;
    this.closeCallback = t.closeCallback;
    this.beforeCloseCallback = t.beforeCloseCallback;
    this.openCallback = t.openCallback;
    if (t.justLoad) {
      this.scheduleOnce(function () {
        e._open(t.rawPosition);
      }, 0);
    } else {
      this._open(t.rawPosition);
    }
  },
  _open(t) {
    var e = this;
    this.rawPosition = t ? this.panel.parent.convertToNodeSpaceAR(t) : cc.Vec2.ZERO;
    GlobalEvent.emit("START_OPEN_UI_" + this.node.name);
    this.runOpenAction(function () {
      GlobalEvent.emit("UI_PANEL_OPENED", e.node.name);
      GlobalEvent.emit("UI_PANEL_OPENED_" + e.node.name);
      e.onOpened();
    });
  },
  scaleClose(t) {
    if (this.panel) {
      this.panel.stopAllActions();
      cc.tween(this.panel).to(.1, {
        scale: 0,
        position: this.rawPosition
      }).call(function () {
        t && t();
      }).start();
    } else {
      t && t();
    }
  },
  fadeClose(t) {
    this.node.stopAllActions();
    cc.tween(this.node).to(.1, {
      opacity: 0
    }).call(function () {
      t && t();
    }).start();
  },
  directClose(t) {
    t && t();
  },
  runCloseAction(t) {
    switch (this.closeAnim) {
      case i.Scale:
        this.scaleClose(t);
        break;
      case i.Fade:
        this.fadeClose(t);
        break;
      case i.Direct:
        this.directClose(t);
    }
  },
  onClosed() {
    Utils.isStringNull(this.bgm) || AudioMgr.playBGM(this.originalBgm);
    this.getComponents("UiComponent").forEach(function (t) {
      t.onClosed && t.onClosed();
    });
    GlobalEvent.off("CLOSE_ALL_UI_PANEL", this.close, this);
    this.closeCallback && this.closeCallback();
  },
  close(t, e) {
    var i = this;
    undefined === e && (e = false);
    this.beforeCloseCallback && this.beforeCloseCallback();
    e || !this.isPanelSound || Utils.isStringNull(this.closeSound) || AudioMgr.playEffect(this.closeSound);
    GlobalEvent.emit("SHOW_MASK_ALL", true);
    GlobalEvent.emit("UI_PANEL_START_CLOSE", this.node.name);
    GlobalEvent.emit("UI_PANEL_START_CLOSE_" + this.node.name);
    this.runCloseAction(function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      i.node.active = false;
      i.node.removeFromParent();
      UiMgr.onUiPanelClosed(i.node.name);
      i.onClosed();
      GlobalEvent.emit("UI_PANEL_CLOSED", i.node.name);
      GlobalEvent.emit("UI_PANEL_CLOSED_" + i.node.name);
    });
  },
  closePanel(t) {
    var e = t.getUserData() || {};
    t.stopPropagation();
    this.close(null, e.mute);
  },
  onDestroy() {
    UiMgr.onUiPanelClosed(this.node.name);
  }
});