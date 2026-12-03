cc.Class({
  extends: cc.Component,
  properties: {
    panelName: ""
  },
  openPanel() {
    UiMgr.openPanel(this.panelName, {
      zIndex: Define.UI_POP_PANEL_ZINDEX
    });
  }
});