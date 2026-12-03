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
    // this.videoAd || this.createVideoAd("11m57kkbmn9cadnj7q");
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
    this.is_video_loaded = t;
    GlobalEvent.emit("REWARD_VIDEO_STATUS_CHANGED");
  },
  createVideoAd(t) {
    try {
      this.videoAd = tt.createRewardedVideoAd({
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
    console.log("showVideoAd激励视频播++++++++");
    // var i = this;
    // this.videoCallback = t;
    // this.videoScene = e;
    // var n = this.videoAd;
    // this.setVideoLoadStatus(false);
    // GlobalEvent.emit("VIDEO_AD_START", e);
    // n.show().catch(function () {
    //   n.load().then(function () {
    //     return n.show();
    //   }).catch(function () {
    //     GlobalEvent.emit("VIDEO_PLAY_FAILED", i.videoScene);
    //     i.onCloseVideoAd({
    //       isEnded: false
    //     });
    //   });
    // });
  },
  onCloseVideoAd(t) {
    console.log("onCloseVideoAd++++++++");
    // GlobalEvent.emit("VIDEO_AD_CLOSE", this.videoScene);
    // if (t && t.isEnded || undefined === t) {
    //   this.videoCallback && this.videoCallback.success && this.videoCallback.success();
    // } else {
    //   this.videoCallback && this.videoCallback.fail && this.videoCallback.fail();
    // }
    // this.videoCallback = null;
  }
});


 // LoadingMask.hide();
    // i.addExtraRewardTimes(t);
    // e.success && e.success();
    // GlobalEvent.emit("WATCH_VIDEO_SUCCESS", t);
    // return;