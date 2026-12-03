cc.Class({
  extends: cc.Component,
  isSkipVideo: null,
  showBannerCount: null,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window[this.node.name] = this;
    this.isSkipVideo = false;
    if (this.isSupportBannerAd()) {
      this.showBannerCount = 0;
      GlobalEvent.on("SHOW_BANNER_ADS", this.onShowBanner, this);
      GlobalEvent.on("HIDE_BANNER_ADS", this.onHideBanner, this);
    }
    this.isSupportItAd() && GlobalEvent.on("SHOW_IT_ADS", this.playItAds, this);
  },
  isSupportItAd() {
    return false;
  },
  playItAds() {},
  isSupportBannerAd() {
    return false;
  },
  isSupportVideoAd() {
    return false;
  },
  canPlayVideoAd() {
    return false;
  },
  setVideoLoadStatus() {},
  removeBanner() {},
  createNewBanner() {},
  onShowBanner(t) {
    if (this.isCorrectBannerType(t)) {
      this.showBannerCount++;
      this.showBannerCount > 0 && this.showBanner();
    }
  },
  onHideBanner(t) {
    if (this.isCorrectBannerType(t)) {
      this.showBannerCount--;
      this.showBannerCount <= 0 && this.hideBanner();
    }
  },
  hideBanner() {},
  showBanner() {},
  createVideoAd() {},
  showVideoAd(t) {
    console.log("激励视频播++++++++");
    //  // 直接返回成功
    // if (t && t.success) {
    //   t.success();
    //   console.log("直接返回成功2++++++++");
     
    // }
    // return;
    // if (this.canPlayVideoAd()) {
    //   t && t.success && t.success();
    // } else {
    //   var e = Utils.getRootModel("LanguageMgr").getLocalizedString("tip_no_video");
    //   t && t.fail && t.fail(e);
    // }

    // 检查 DouyinRewardedAd 实例是否存在
    if (DouyinRewardedAd && DouyinRewardedAd.instance) {
      DouyinRewardedAd.instance.playVideo(() => {
        console.log("激励视频播放成功，执行成功回调");
        // 视频播放成功，调用成功回调
        if (t && t.success) {
          t.success();
        }
      });
    } else {
      console.error("DouyinRewardedAd 实例未找到");
      // 降级处理：直接返回成功（为了兼容性）
      if (t && t.success) {
        t.success();
      }
    }


  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});