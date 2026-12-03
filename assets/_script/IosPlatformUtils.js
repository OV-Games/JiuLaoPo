var $z1PlatformUtils = require("PlatformUtils");
cc.Class({
  extends: $z1PlatformUtils,
  properties: {},
  isDebug() {
    return jsb.reflection.callStaticMethod("FattoyPlatforms", "isDebug");
  },
  log(t) {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "nsLog:", t);
  },
  getChannelId() {
    return "ios";
  },
  getGameVersion() {
    return "1.0.3";
  },
  isSupportServerArchive() {
    return false;
  },
  isSupportReGeng() {
    return false;
  },
  isSupportGiveMarking() {
    return true;
  },
  isSupportServerTime() {
    return true;
  },
  giveMarking() {},
  isSdkInited() {
    return true;
  },
  initSDK() {},
  isSupportLogin() {
    return false;
  },
  isSupportCustomerRepair() {
    return false;
  },
  getPackageVersion() {
    return jsb.reflection.callStaticMethod("FattoyPlatforms", "getPackageVersion");
  },
  checkCanReGeng(t) {
    t && t(true);
  },
  getHotUpdateStoragePath() {
    return (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "remote-asset";
  },
  customsRepairClient() {
    var t = this.getHotUpdateStoragePath();
    jsb.fileUtils.removeDirectory(t);
    Utils.showLocalizedTip("fix_game");
    GlobalEvent.emit("SHOW_MASK_ALL");
    this.scheduleOnce(function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("RESTART_GAME");
    }, 3);
  },
  copyContentToClipboard(t) {
    try {
      jsb.reflection.callStaticMethod("FattoyPlatforms", "copyContentToClipboard:", t);
      Utils.showTip("复制成功");
    } catch (e) {}
  },
  showAppStoreReview() {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "showAppStoreReview");
  },
  openFeedbackPanel() {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "openFeedbackPanel");
  },
  getCompanyName() {
    return "";
  },
  getSoftwareAuthorNumber() {
    return "";
  }
});