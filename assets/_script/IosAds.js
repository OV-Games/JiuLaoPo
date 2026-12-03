var $z1Ads = require("Ads");
cc.Class({
  extends: $z1Ads,
  videoStartTime: null,
  videoCallback: null,
  LanguageMgr: null,
  properties: {},
  onLoad() {
    this._super();
    this.canManualLoadAd = true;
    GlobalEvent.on("REWARD_VIDEO_CLOSE", this.onCloseVideoAd, this);
    GlobalEvent.on("REWARD_VIDEO_ERROR", this.onVideoAdError, this);
  },
  isSupportItAd() {
    return true;
  },
  start() {},
  isSupportVideoAd() {
    return true;
  },
  canPlayVideoAd() {
    return jsb.reflection.callStaticMethod("FattoyPlatforms", "checkVideo");
  },
  showVideoAd(t) {
    if (this.isSkipVideo) {
      t && t.success && t.success();
    } else if (this.canPlayVideoAd()) {
      this.videoCallback = t;
      this.videoStartTime = PlatformUtils.getRealServerTime();
      GlobalEvent.emit("VIDEO_AD_START");
      jsb.reflection.callStaticMethod("FattoyPlatforms", "showVideo");
    } else {
      t && t.fail && t.fail("暂无可播放视频");
    }
  },
  onCloseVideoAd(t) {
    var e = this;
    this.scheduleOnce(function () {
      e._onCloseVideoAd(t);
    });
  },
  _onCloseVideoAd(t) {
    if (this.videoCallback) {
      GlobalEvent.emit("VIDEO_AD_CLOSE");
      if (t) {
        this.videoCallback && this.videoCallback.success && this.videoCallback.success();
      } else {
        this.videoCallback && this.videoCallback.fail && this.videoCallback.fail("播放失败");
      }
      this.videoCallback = null;
    }
  },
  onVideoAdError() {}
});