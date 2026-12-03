var $z1GameAnalytics = require("GameAnalytics");
cc.Class({
  extends: $z1GameAnalytics,
  properties: {},
  onVideoAdStart(t) {
    this.onEvent("video_ad_start", t);
  },
  onVideoAdSuccess(t) {
    this.onEvent("video_ad_success", t);
    this.onSFEvent("video", PlatformUtils.getGameVersion() + "_video");
  },
  onUseAdTicketSuccess(t) {
    this.onEvent("ad_ticket_success", t);
  },
  onEvent(t, e) {
    // tt.uma.trackEvent(t, e);
  },
  onSFEvent(t, e) {
    // sfdata.SfTrackData.instance.trackEvent(t, "userA", e);
  }
});