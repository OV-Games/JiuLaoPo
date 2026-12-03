var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  PlatformUtils: null,
  countDownTimer: null,
  moduleEncodeKey: null,
  properties: {
    daily_signin_index: {
      visible: false,
      get() {
        return this.getIntData("daily_signin_index", 0);
      },
      set(t) {
        this.setIntData("daily_signin_index", t, true);
        this.emit("DAILY_SIGNIN_INDEX_CHANGED");
      }
    },
    signed_index: {
      visible: false,
      get() {
        return this.getIntData("signed_index", 0);
      },
      set(t) {
        this.setIntData("signed_index", t, true);
        this.emit("DAILY_SIGNIN_STATE_CHANGED");
      }
    },
    signed_count: {
      visible: false,
      get() {
        return this.getIntData("signed_count", 0);
      },
      set(t) {
        this.setIntData("signed_count", t, true);
      }
    },
    sidebar_rewarded: {
      visible: false,
      get() {
        return this.getIntData("sidebar_rewarded", 0);
      },
      set(t) {
        this.setIntData("sidebar_rewarded", t, true);
      }
    },
    desktop_rewarded: {
      visible: false,
      get() {
        return this.getIntData("desktop_rewarded", 0);
      },
      set(t) {
        this.setIntData("desktop_rewarded", t, true);
      }
    },
    sidebar_auto_open: {
      visible: false,
      get() {
        return this.getDataByKey("sidebar_auto_open", 0);
      },
      set(t) {
        this.setDataByKey("sidebar_auto_open", t, true);
      }
    },
    subcribe_rewarded: {
      visible: false,
      get() {
        return this.getIntData("subcribe_rewarded", 0);
      },
      set(t) {
        this.setIntData("subcribe_rewarded", t, true);
      }
    }
  },
  onLoad() {
    this.moduleEncodeKey = 10;
    this._super();
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
  },
  initDataKey() {
    this._super();
    this.addDataKey("daily_signin_index");
    this.addDataKey("signed_index");
    this.addDataKey("signed_count");
    this.addDataKey("sidebar_rewarded");
    this.addDataKey("desktop_rewarded");
    this.addDataKey("sidebar_auto_open");
    this.addDataKey("subcribe_rewarded");
  },
  initData() {
    this._super();
    this.initIntData("daily_signin_index", 0);
    this.initIntData("signed_index", 0);
    this.initIntData("signed_count", 0);
    this.initIntData("sidebar_rewarded", 0);
    this.initIntData("desktop_rewarded", 0);
    this.setDataByKey("sidebar_auto_open", 0);
    this.initIntData("subcribe_rewarded", 0);
  },
  getEncodeKey(t) {
    return this.encodeKey + t + this.moduleEncodeKey;
  },
  onDataLoaded() {},
  onDailyReset() {
    this.checkPlayDays();
    this.dailySidebarRewardReset();
    this.dailyDeskTopRewardReset();
    GlobalEvent.emit("ACTIVITIES_DAILY_RESET");
  },
  isSidebarRewarded() {
    return 0 != this.sidebar_rewarded;
  },
  claimSidebarReward(t) {
    if (this.isSidebarRewarded()) {
      Utils.showTip("已领取过奖励");
    } else {
      this.sidebar_rewarded = 1;
      var e = ItemMgr.addItems(Define.SIDE_BAR_REWARD);
      t && t(e);
      GlobalEvent.emit("SIDEBAR_REWARD_CLAIMED");
    }
  },
  dailySidebarRewardReset() {
    this.sidebar_rewarded = 0;
    this.sidebar_auto_open = 0;
  },
  isDeskTopRewarded() {
    return 0 != this.desktop_rewarded;
  },
  claimDeskTopReward(t) {
    if (this.isDeskTopRewarded()) {
      Utils.showTip("已领取过奖励");
    } else {
      this.desktop_rewarded = 1;
      var e = ItemMgr.addItems(Define.DESK_TOP_REWARD);
      t && t(e);
      GlobalEvent.emit("DESKTOP_REWARD_CLAIMED");
    }
  },
  dailyDeskTopRewardReset() {
    this.desktop_rewarded = 0;
  },
  checkPlayDays() {}
});