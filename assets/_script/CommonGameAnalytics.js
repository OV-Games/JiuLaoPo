var $z1GameAnalytics = require("GameAnalytics");
cc.Class({
  extends: $z1GameAnalytics,
  properties: {},
  onEvent(t, e) {
    cc.log("onEvent", t, e);
  },
  onSFEvent(t, e) {
    cc.log("onEvent", t, PlatformUtils.getGameVersion() + "_" + e);
  }
});