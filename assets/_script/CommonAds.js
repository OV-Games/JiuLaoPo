var $z1Ads = require("Ads");
cc.Class({
  extends: $z1Ads,
  properties: {},
  isSupportVideoAd() {
    return true;
  },
  canPlayVideoAd() {
    return !(!DataMgr.canPlay() || !PlatformUtils.checkPackageSign());
  },
  showVideoAd(t) {
    if (this.canPlayVideoAd()) {
      t && t.success && t.success();
    } else {
      var e = LanguageMgr.getLocalizedString("tip_no_video");
      t && t.fail && t.fail(e);
    }
  }
});