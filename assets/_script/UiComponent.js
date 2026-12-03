cc.Class({
  extends: cc.Component,
  properties: {},
  onInit() {},
  onOpened() {},
  onClosed() {},
  closePanel(t) {
    undefined === t && (t = false);
    var e = new cc.Event.EventCustom("CLOSE_PANEL", true);
    e.setUserData({
      mute: t
    });
    this.node.dispatchEvent(e);
  }
});