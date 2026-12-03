var $z1BtnOpenPanel = require("BtnOpenPanel");
cc.Class({
  extends: $z1BtnOpenPanel,
  PlatformUtils: null,
  properties: {},
  onLoad() {
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
  },
  start() {
    this.updateState();
  },
  updateState() {
    if (this.PlatformUtils.isSupportAddDisplayIcon()) {
      this.node.active = true;
    } else {
      this.node.active = false;
    }
  },
  openPanel() {
    if (this.PlatformUtils.isSupportDisplayIconReward()) {
      this._super();
    } else {
      this.PlatformUtils.addDisplayIcon(function () {});
    }
  }
});