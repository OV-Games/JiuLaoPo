var $z1PlatformUtils = require("PlatformUtils");
cc.Class({
  extends: $z1PlatformUtils,
  properties: {},
  initSDK() {},
  getChannelId() {
    return "wx";
  },
  getGameVersion() {
    return "2.3.16";
  },
  getGameId() {
    return "8383";
  },
  isSupportSubBattle() {
    return true;
  },
  isSupportServerArchive() {
    return true;
  },
  loadServerTime() {
    GlobalEvent.emit("ON_SERVER_TIME_LOADED");
  },
  copyContentToClipboard(t, e) {
    wx.setClipboardData({
      data: t,
      success() {
        e && e(true);
      },
      fail() {
        e && e(false);
      }
    });
  },
  error() {
    console.error.apply(console, arguments);
  },
  isSupportHotGame() {
    return false;
  },
  getAdUnitId() {
    return "adunit-efe3833ba2b50fe2";
  },
  isSupportRecommendGame() {
    return false;
  },
  isSupportExcitationAd() {
    return false;
  },
  getSoftwareAuthorNumber() {
    return "2024SR0391645";
  }
});