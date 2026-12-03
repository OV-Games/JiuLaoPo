var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    effectSlider: cc.Slider,
    bgmSlider: cc.Slider
  },
  onInit() {
    this.effectSlider.handle.node.x = (AudioMgr.effectVolume - .5) * this.effectSlider.node.width;
    this.bgmSlider.handle.node.x = (AudioMgr.bgmVolume - .5) * this.bgmSlider.node.width;
  },
  onEffectSlider() {
    AudioMgr.effectVolume = this.effectSlider.progress;
  },
  onBgmSlider() {
    AudioMgr.bgmVolume = this.bgmSlider.progress;
  }
});