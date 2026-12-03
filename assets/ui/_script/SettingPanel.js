var $z1UiComponent = require("UiComponent");
var $z1AudioSettingPanel = require("AudioSettingPanel");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    audioSettingPanel: $z1AudioSettingPanel
  },
  onInit() {
    this.audioSettingPanel.onInit();
  }
});