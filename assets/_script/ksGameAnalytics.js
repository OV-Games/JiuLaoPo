var $z1GameAnalytics = require("GameAnalytics");
cc.Class({
  extends: $z1GameAnalytics,
  properties: {},
  onVideoAdSuccess() {
    // this.onSFEvent("video", PlatformUtils.getGameVersion() + "_video");
  },
  onSFEvent(t, e) {
    // sfdata.SfTrackData.instance.trackEvent(t, "userA", e);
  }
});