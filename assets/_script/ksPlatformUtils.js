var $z1PlatformUtils = require("PlatformUtils");
cc.Class({
  extends: $z1PlatformUtils,
  properties: {},
  start() {
    this.checkSidebar();
  },
  initSDK() {},
  getChannelId() {
    return "wx";
  },
  getGameVersion() {
    return "2.0.6";
  },
  getGameId() {
    return "8383";
  },
  isSupportSubBattle() {
    return false;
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
  },
  isSupportAddDisplayIcon() {
    return true;
  },
  isSupportDisplayIconReward() {
    return false;
  },
  addDisplayIcon(t) {
    ks.addShortcut({
      success() {
        console.log("添加桌面成功");
        t && t(true);
      },
      fail(e) {
        t && t(false);
        if (-10005 === e.code) {
          console.log("暂不支持该功能");
        } else {
          console.log("添加桌面失败", e.msg);
        }
      }
    });
  },
  checkSidebar() {
    var t = this;
    this.isSidebarExist = false;
    ks.checkSliderBarIsAvailable && ks.checkSliderBarIsAvailable({
      success(e) {
        console.log("checkSliderBarIsAvaliable success:", JSON.stringify(e));
        t.isSidebarExist = e.available;
      },
      fail(t) {
        console.log("checkSliderBarIsAvaliable fail:", JSON.stringify(t));
      }
    });
  },
  isSupportSidebar() {
    return this.isSidebarExist;
  },
  isFromSideBar() {
    return "sidebar_new" == ks.getLaunchOptionsSync().from || !!window.onShowParams && "sidebar_new" == window.onShowParams.from;
  },
  navigateToSidebar() {
    ks.navigateToScene && ks.navigateToScene({
      scene: "sidebar",
      success() {
        console.log("navigate to scene success");
      },
      fail(t) {
        console.log("navigate to scene fail: ", t);
      }
    });
  }
});