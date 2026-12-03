var $z1GameAnalytics = require("GameAnalytics");
cc.Class({
  extends: $z1GameAnalytics,
  properties: {},
  onEvent(t, e) {
    wx.uma.trackEvent(t, e);
  },
  onVideoAdSuccess(t) {
    this.onEvent("video_ad_success", t);
    this.onSFEvent("video", PlatformUtils.getGameVersion() + "_video");
  },
  onSFEvent(t, e) {
    sfdata.SfTrackData.instance.trackEvent(t, "userA", e);
  }
});