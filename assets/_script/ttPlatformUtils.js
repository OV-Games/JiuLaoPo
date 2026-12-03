var $z1PlatformUtils = require("PlatformUtils");
var n = {
  sweep: {
    scene: 1,
    contentIDs: ["CONTENT584762370"]
  },
  energy: {
    scene: 3,
    contentIDs: ["CONTENT584762370"]
  }
};
cc.Class({
  extends: $z1PlatformUtils,
  isSidebarExist: null,
  properties: {},
  start() {
    this.checkSidebar();
    GlobalEvent.on("START_SWEEP", this.onStartSweep, this);
  },
  getChannelId() {
    return "tt";
  },
  getAppId() {
    return "ttd18ea7334eb32b7802";
  },
  getGameVersion() {
    return "2.3.16";
  },
  getLaunchStageType() {
    return tt.getLaunchOptionsSync().query.stage_type;
  },
  getLaunchSubGames() {
    return tt.getLaunchOptionsSync().query.subgames;
  },
  getLaunchRedeemCode() {
    var t = tt.getLaunchOptionsSync();
    if ("023040" === t.scene || "103040" === t.scene) {
      return "dy9969";
    }
  },
  getGameId() {
    return "9018";
  },
  loadServerTime() {
    GlobalEvent.emit("ON_SERVER_TIME_LOADED");
  },
  copyContentToClipboard(t, e) {
    tt.setClipboardData({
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
  isSupportServerArchive() {
    return true;
  },
  isSupportRecommendGame() {
    return false;
  },
  isSupportExcitationAd() {
    return false;
  },
  isSupportFeedSubcribe() {
    return tt.canIUse("checkFeedSubscribeStatus");
  },
  onStartSweep() {},
  feedSubcribe(t, e) {
    var i = n[t];
    if (tt.canIUse("requestFeedSubscribe")) {
      tt.requestFeedSubscribe({
        type: "play",
        scene: i.scene,
        contentIDs: i.contentIDs,
        success(t) {
          e && e(t.success);
        },
        fail() {
          e && e(false);
        }
      });
    } else {
      e && e(false);
    }
  },
  checkFeedSubcribe(t, e) {
    var i = n[t];
    if (i && tt.canIUse("checkFeedSubscribeStatus")) {
      tt.checkFeedSubscribeStatus({
        type: "play",
        scene: i.scene,
        success(t) {
          e && e(t.status);
        },
        fail() {
          e && e(false);
        }
      });
    } else {
      e && e(false);
    }
  },
  checkReportScene() {
    tt.getLaunchOptionsSync().query.feed_game_scene && tt.reportScene({
      sceneId: 7001
    });
  },
  checkSidebar() {
    var t = this;
    this.isSidebarExist = false;
    tt.checkScene({
      scene: "sidebar",
      success(e) {
        console.log("check scene res:", e.isExist);
        t.isSidebarExist = e.isExist;
      },
      fail(t) {
        console.log("check scene fail:", t);
      }
    });
  },
  isSupportSidebar() {
    return this.isSidebarExist;
  },
  isFromSideBar() {
    return "021036" == tt.getLaunchOptionsSync().scene || !!window.onShowParams && "021036" == window.onShowParams.scene;
  },
  navigateToSidebar() {
    tt.navigateToScene({
      scene: "sidebar",
      success() {
        console.log("navigate to scene success");
      },
      fail(t) {
        console.log("navigate to scene fail: ", t);
      }
    });
  },
  isSupportAddDisplayIcon() {
    return !!tt.canIUse("addShortcut");
  },
  checkDisplayIcon(t) {
    if (window.tt && tt.checkShortcut) {
      tt.checkShortcut({
        success(e) {
          t && t(e.status.exist);
        },
        fail() {
          t && t(false);
        }
      });
    } else {
      t && t(false);
    }
  },
  addDisplayIcon(t) {
    if (window.tt && tt.canIUse("addShortcut")) {
      try {
        tt.addShortcut({
          success() {
            t && t(true);
          },
          fail() {
            t && t(false);
          }
        });
      } catch (e) {
        console.log(e);
        t && t(false);
      }
    }
  },
  isFromDisplayIcon() {
    return !!window.onShowParams && ("021020" == window.onShowParams.scene || "991020" == window.onShowParams.scene);
  },
  getSoftwareAuthorNumber() {
    return "2024SA0065795";
  }
});