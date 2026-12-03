var $z1Ads = require("Ads");
cc.Class({
  extends: $z1Ads,
  videoAd: null,
  videoCallback: null,
  videoScene: null,
  is_video_loaded: null,
  properties: {},
  onLoad() {
    this._super();
    this.isIphoneX = false;
    this.is_video_loaded = false;
    GlobalEvent.on("START_GAME", this.initAds, this);
  },
  start() {
    this.LanguageMgr = Utils.getRootModel("LanguageMgr");
    this.initAds();
  },
  initAds() {
    this.videoAd || this.createVideoAd("adunit-5c82fa6fa956e5d3");
  },
  isSupportSuggestAd() {
    return false;
  },
  isSupportBannerAd() {
    return false;
  },
  isSupportVideoAd() {
    return true;
  },
  canPlayVideoAd() {
    return !this.testVideoClose;
  },
  setVideoLoadStatus(t) {
    console.log("video load status:", t);
    this.is_video_loaded = t;
    GlobalEvent.emit("REWARD_VIDEO_STATUS_CHANGED");
  },
  createVideoAd(t) {
    try {
      this.videoAd = wx.createRewardedVideoAd({
        adUnitId: t
      });
      this.videoAd.onLoad(function () {
        this.setVideoLoadStatus(true);
      }.bind(this));
      this.videoAd.onError(function (t) {
        this.onVideoError(t);
      }.bind(this));
      this.videoAd.onClose(function (t) {
        this.onCloseVideoAd(t);
      }.bind(this));
    } catch (e) {
      console.log("createVideoAd exception", e);
    }
  },
  onVideoError() {},
  showVideoAd(t, e) {
    var i = this;
    this.videoCallback = t;
    this.videoScene = e;
    var n = this.videoAd;
    this.setVideoLoadStatus(false);
    GlobalEvent.emit("VIDEO_AD_START", e);
    n.show().catch(function () {
      n.load().then(function () {
        return n.show();
      }).catch(function () {
        GlobalEvent.emit("VIDEO_PLAY_FAILED", i.videoScene);
        i.onCloseVideoAd({
          isEnded: false
        });
      });
    });
  },
  onCloseVideoAd(t) {
    GlobalEvent.emit("VIDEO_AD_CLOSE", this.videoScene);
    if (t && t.isEnded || undefined === t) {
      this.videoCallback && this.videoCallback.success && this.videoCallback.success();
    } else {
      this.videoCallback && this.videoCallback.fail && this.videoCallback.fail();
    }
    this.videoCallback = null;
  }
});