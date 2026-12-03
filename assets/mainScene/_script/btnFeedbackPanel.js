cc.Class({
  extends: cc.Component,
  properties: {},
  start() {
    this.updateState();
    GlobalEvent.on("SERVER_CONFIG_LOADED", this.updateState, this);
  },
  updateState() {
    if (DataMgr.needShowFeedback()) {
      this.node.active = true;
    } else {
      this.node.active = false;
    }
  },
  openPanel() {
    PlatformUtils.openFeedbackPanel();
  },
  onDestroy() {
    GlobalEvent.off("SERVER_CONFIG_LOADED", this.updateState);
  }
});