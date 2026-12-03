cc.Class({
  extends: cc.Component,
  properties: {},
  start() {
    GlobalEvent.on("VIDEO_AD_START", this.onVideoAdStart, this);
    GlobalEvent.on("WATCH_VIDEO_SUCCESS", this.onVideoAdSuccess, this);
    GlobalEvent.on("USE_AD_TICKET_SUCCESS", this.onUseAdTicketSuccess, this);
    GlobalEvent.on("BEFORE_GOTO_BATTLE", this.onBeforeGotoBattle, this);
    GlobalEvent.on("STAGE_PASS", this.onStagePass, this);
    GlobalEvent.on("STAGE_FAIL", this.onStageFail, this);
    GlobalEvent.on("MODULE_DATA_LOADED", this.onPlayerDataLoaded, this);
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
  },
  onVideoAdStart(t) {
    this.onEvent("video_ad_start", {
      scene: t
    });
  },
  onVideoAdSuccess(t) {
    this.onEvent("video_ad_success", {
      scene: t
    });
  },
  onUseAdTicketSuccess(t) {
    this.onEvent("ad_ticket_success", {
      scene: t
    });
  },
  onPlayerDataLoaded() {
    var t = PlatformUtils.getGameVersion() + "_dau";
    this.onEvent("dau", {
      userA: t
    });
    this.onSFEvent("dau", t);
  },
  onBeforeGotoBattle(t, e) {
    if (t === Define.STAGE_TYPE.MAIN) {
      var i = PlatformUtils.getGameVersion() + "_start_lv_" + e;
      this.onEvent("lv", {
        userA: i
      });
      this.onSFEvent("lv", i);
    }
  },
  onStagePass(t, e) {
    if (e === Define.STAGE_TYPE.MAIN) {
      var i = PlatformUtils.getGameVersion() + "_finish_lv_" + t;
      this.onEvent("lv", {
        userA: i
      });
      this.onSFEvent("lv", i);
    }
  },
  onStageFail(t, e) {
    if (t === Define.STAGE_TYPE.MAIN) {
      var i = PlatformUtils.getGameVersion() + "_fail_lv_" + e;
      this.onEvent("lv", {
        userA: i
      });
      this.onSFEvent("lv", i);
    }
  },
  onEvent() {},
  onSFEvent() {},
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});