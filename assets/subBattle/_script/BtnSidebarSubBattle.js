cc.Class({
  extends: cc.Component,
  PlatformUtils: null,
  properties: {
    panelName: ""
  },
  start() {
    this.updateState();
  },
  updateState() {
    if (PlatformUtils.isSubBattleDuringCheck() && PlatformUtils.isSupportSidebar() && !DataMgr.getServerConfig("feedback", 0)) {
      this.node.active = true;
    } else {
      this.node.active = false;
    }
  },
  openPanel() {
    UiMgr.openPanel(this.panelName, {
      zIndex: Define.UI_POP_PANEL_ZINDEX
    });
  }
});