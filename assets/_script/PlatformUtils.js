cc.Class({
  extends: cc.Component,
  startServerTime: null,
  startServerTimezone: null,
  startClientTime: null,
  useInternetTime: null,
  isLoadingServerTime: null,
  needCheckAntiAddiction: null,
  subGamesChecked: null,
  properties: {},
  onLoad() {
    window[this.node.name] = this;
    cc.game.addPersistRootNode(this.node);
    cc.game.on(cc.game.EVENT_HIDE, function () {
      GlobalEvent.emit("ON_GAME_HIDE");
    });
    cc.game.on(cc.game.EVENT_SHOW, function () {
      GlobalEvent.emit("ON_GAME_SHOW");
    });
    this.needCheckAntiAddiction = false;
    this.subGamesChecked = false;
    GlobalEvent.on("ON_PRESSED_BACK", this.onExitGame, this);
    GlobalEvent.on("MAIN_SCENE_OPEN_OVER", this.onOpenMainScene, this);
    GlobalEvent.on("ANTI_ADDICTION_ERR", this.onAntiAddictionErr, this);
    cc.log("当前客户端时间", new Date());
  },
  initSDK() {},
  initAdSDK() {},
  isWeb() {
    return false;
  },
  getAppId() {
    return "";
  },
  checkPackageSign() {
    return true;
  },
  getGameVersion() {
    return "2.0.0";
  },
  getGameId() {
    return 7530;
  },
  vibrateShort() {},
  vibrateLong() {},
  isSupportSubBattle() {
    return true;
  },
  isSubBattleDuringCheck() {
    return false;
  },
  getCheckSubBattleType() {
    return Define.STAGE_TYPE.SUB;
  },
  isServerTimeLoaded() {
    return !this.isSupportServerTime() || this.startServerTime;
  },
  updateGame() {},
  isSupportSidebar() {
    return false;
  },
  isFromSideBar() {
    return false;
  },
  navigateToSidebar() {},
  isSupportAddDisplayIcon() {
    return false;
  },
  isSupportDisplayIconReward() {
    return true;
  },
  getLaunchStageType() {},
  getLaunchSubGames() {},
  getLaunchRedeemCode() {},
  checkDisplayIcon(t) {
    t && t(false);
  },
  addDisplayIcon(t) {
    t && t(false);
  },
  isFromDisplayIcon() {
    return false;
  },
  isSupportServerTime() {
    return true;
  },
  loadServerTime() {
    if (this.isSupportServerTime()) {
      if (!this.isLoadingServerTime) {
        this.isLoadingServerTime = true, this.loadTimeFromServer();
      }
    } else {
      GlobalEvent.emit("ON_SERVER_TIME_LOADED");
    }
  },
  loadTimeFromServer() {
    var t = this;
    var e = this.getServerTimeUrl();
    this.sendXhrGet(e, Define.SERVER_RESPONSE_TIME_OUT, function (e) {
      var i = JSON.parse(e);
      if (Utils.checkSig(i.time, i.sig)) {
        t.setStartServerTime(i.time);
        t.isLoadingServerTime = false;
      } else {
        t.loadTimeFromServer();
        t.isLoadingServerTime = false;
      }
    }, function () {
      t.onLoadServerTimeError();
    }, function () {
      t.onLoadServerTimeError();
    });
  },
  loadTimeFromInternet() {
    var t = this;
    this.sendXhrGet(Define.INTERNET_TIME_URL, Define.SERVER_RESPONSE_TIME_OUT, function (e) {
      var i = JSON.parse(e);
      var n = Math.floor(i.data.t / 1e3);
      t.setStartServerTime(n);
      t.isLoadingServerTime = false;
    }, function () {
      t.onLoadServerTimeError();
    }, function () {
      t.onLoadServerTimeError();
    });
  },
  onLoadServerTimeError() {
    this.isLoadingServerTime = false;
    this.scheduleOnce(this.loadServerTime);
  },
  setStartServerTime(t) {
    this.startServerTime = t;
    this.startClientTime = this.getClientTime();
    GlobalEvent.emit("ON_SERVER_TIME_LOADED");
  },
  _getServerTime() {
    if (!this.isSupportServerTime()) {
      return this.getClientTime();
    }
    if (this.startServerTime) {
      var t = this.getClientTime() - this.startClientTime;
      t >= 600 && this.loadServerTime();
      return this.startServerTime + t;
    }
    this.loadServerTime();
    return this.getClientTime();
  },
  setStartServerTimezone(t) {
    this.startServerTimezone = t;
  },
  getServerTime() {
    return this.getRealServerTime();
  },
  getServerUTCTime() {
    if (null == this.startServerTimezone || null == this.startServerTimezone) {
      var t = new Date();
      return this.getRealServerTime() - 60 * t.getTimezoneOffset();
    }
    var e = this.getClientTime() - this.startClientTime;
    return this.startServerTimezone + e;
  },
  getPackageVersion() {
    return "1.0.0";
  },
  getRealServerTime() {
    return Utils.getCurrentTime();
  },
  getClientTime() {
    var t = Date.parse(new Date());
    t /= 1e3;
    return Math.floor(t);
  },
  getLastHourTimestamp() {
    var t = new Date(1e3 * this.getServerUTCTime());
    t.setUTCMinutes(0);
    t.setUTCSeconds(0);
    return Math.floor(Date.parse(t) / 1e3);
  },
  getNextHourTimestamp(t) {
    var e = new Date(1e3 * t);
    var i = e.getUTCHours();
    e.setUTCHours(i + 1);
    e.setUTCMinutes(0);
    e.setUTCSeconds(0);
    return Math.floor(Date.parse(e) / 1e3);
  },
  getTodayLeftTime() {
    var t = new Date(1e3 * this.getServerUTCTime());
    var e = Date.parse(t);
    t.setUTCDate(t.getUTCDate() + 1);
    t.setUTCHours(0);
    t.setUTCMinutes(0);
    t.setUTCSeconds(0);
    var i = Date.parse(t);
    return Math.ceil((i - e) / 1e3);
  },
  getDateLeftTime(t) {
    if (!t) {
      return 0;
    }
    var e = t % 100;
    t /= 100;
    var i = (t = Math.floor(t)) % 100 - 1;
    t /= 100;
    var n = t = Math.floor(t);
    var r = new Date();
    r.setUTCFullYear(n, i, e);
    r.setUTCHours(24);
    r.setUTCMinutes(0);
    r.setUTCSeconds(0);
    return Math.floor(Date.parse(r) / 1e3) - this.getServerUTCTime();
  },
  translateDateNum(t) {
    var e = Math.floor(t / 1e4);
    t -= 1e4 * e;
    var i = Math.floor(t / 100);
    return e + "." + i + "." + (t - 100 * i);
  },
  getDateDisTime(t) {
    if (!t) {
      return 0;
    }
    var e = t % 100;
    t /= 100;
    var i = (t = Math.floor(t)) % 100 - 1;
    t /= 100;
    var n = t = Math.floor(t);
    var r = new Date();
    r.setUTCFullYear(n, i, e);
    r.setUTCHours(0);
    r.setUTCMinutes(0);
    r.setUTCSeconds(0);
    return Math.floor(Date.parse(r) / 1e3) - this.getServerUTCTime();
  },
  getDateNumber() {
    var t = new Date(1e3 * this.getServerUTCTime());
    return 1e4 * t.getUTCFullYear() + 100 * (t.getUTCMonth() + 1) + t.getUTCDate();
  },
  getUTCTimeStamp(t, e) {
    var i;
    var n = (i = null == e ? new Date() : new Date(e)).getTime();
    null == t && (t = i.getTimezoneOffset());
    return n - 6e4 * t;
  },
  getDateNumberByTimezoneOffset(t) {
    t -= new Date().getTimezoneOffset();
    var e = this.getUTCTimeStamp(t, 1e3 * this.getServerUTCTime());
    var i = new Date(e);
    return 1e4 * i.getFullYear() + 100 * (i.getMonth() + 1) + i.getDate();
  },
  getServerDate() {
    var t = new Date(1e3 * this.getServerUTCTime());
    var e = t.getUTCFullYear();
    var i = t.getUTCMonth() + 1;
    var n = t.getUTCDate();
    var r = 1e4 * e + 100 * i + n;
    return {
      year: e,
      month: i,
      day: n,
      weekday: t.getUTCDay(),
      weekCount: this._getWeekCount(t),
      dateNumber: r
    };
  },
  getWeekCount(t, e, i) {
    var n = new Date(0);
    n.setUTCDate(i);
    n.setUTCMonth(e - 1);
    n.setUTCFullYear(t);
    return this._getWeekCount(n);
  },
  _getWeekCount(t) {
    var e = t.getTime();
    var i = Math.floor(e / 864e5);
    return Math.ceil((i + 4) / 7);
  },
  getDateByTimestamp(t) {
    var e = new Date(1e3 * t);
    var i = e.getFullYear();
    var n = e.getMonth() + 1;
    var r = e.getDate();
    String(n).length < 2 && (n = "0" + n);
    String(r).length < 2 && (r = "0" + r);
    return i + "年" + n + "月" + r + "日";
  },
  getDateStartTime(t) {
    var e = new Date(1e3 * t);
    e.setUTCHours(0);
    e.setUTCMinutes(0);
    e.setUTCSeconds(0);
    return Math.floor(Date.parse(e) / 1e3);
  },
  getTimeNumber() {
    var t = new Date(1e3 * this.getServerUTCTime());
    var e = t.getUTCHours();
    var i = t.getUTCMinutes();
    var n = t.getUTCSeconds();
    String(e).length < 2 && (e = "0" + e);
    String(i).length < 2 && (i = "0" + i);
    String(n).length < 2 && (n = "0" + n);
    return e + "_" + i + "_" + n;
  },
  isSupportStandAlone() {
    return false;
  },
  showToast() {},
  showLoading() {},
  hideLoading() {},
  setClipboardData() {},
  getClipboardData() {},
  supportNavigate() {
    return false;
  },
  navigateToOtherProgram() {},
  getDeviceId() {},
  getUserAgent() {
    return this.getDeviceId();
  },
  isSupportJoinGroup() {
    return false;
  },
  isSupportCustomerService() {
    return true;
  },
  isSupportTTCustomerService() {
    return false;
  },
  openSupportPage() {},
  isSupportCustomerRepair() {
    return false;
  },
  isSupportMoreGame() {
    return false;
  },
  isSupportUserPolicy() {
    return false;
  },
  isSupportFeedSubcribe() {
    return false;
  },
  feedSubcribe() {},
  checkFeedSubcribe(t, e) {
    // 默认实现，不支持订阅功能时返回 false
    e && e(false);
  },
  openMoreGame() {},
  joinGroup() {},
  jumpToAppStore() {},
  showAppStoreReview() {},
  openFeedbackPanel() {
    UiMgr.openPanel("FeedbackPanel", {
      zIndex: Define.UI_POP_PANEL_ZINDEX
    });
  },
  getHotUpdateStoragePath() {},
  customsRepairClient() {},
  isSdkInited() {
    return true;
  },
  isSupportServerArchive() {
    return false;
  },
  isSupportDeleteAccount() {
    return true;
  },
  deleteAccount() {},
  isSupportLogin() {
    return false;
  },
  isSupportTapLogin() {
    return false;
  },
  isSupportQQLogin() {
    return false;
  },
  isSupportAppleLogin() {
    return false;
  },
  isSupportWxLogin() {
    return false;
  },
  logout() {},
  isGuestAccount() {
    return true;
  },
  log() {
    cc.log.apply(this, arguments);
  },
  getRandomQQGroup() {
    return "937913696";
  },
  getChannelId() {
    return "web";
  },
  reportRegist() {},
  reportPurchase() {},
  isSupportReGeng() {
    return false;
  },
  checkCanReGeng(t) {
    t && t(false);
  },
  sendXhrGet(t, e, i, n, r) {
    var o = new XMLHttpRequest();
    var a = function () {
      o.abort();
      n && n();
    }.bind(this);
    o.onload = function () {
      this.unschedule(a);
      if (4 == o.readyState) {
        if (o.status >= 200 && o.status < 400) {
          var t = o.responseText;
          i && i(t);
        } else {
          r && r();
        }
      }
    }.bind(this);
    o.open("GET", t, true);
    o.send();
    this.scheduleOnce(a, e);
  },
  sendXhrPost(t, e, i, n, r, o) {
    var a = new XMLHttpRequest();
    var s = function () {
      a.abort();
      r && r();
    }.bind(this);
    a.onload = function () {
      this.unschedule(s);
      if (4 == a.readyState) {
        if (a.status >= 200 && a.status < 400) {
          var t = a.response;
          n && n(t);
        } else {
          o && o(a.status, a);
        }
      }
    }.bind(this);
    a.onerror = function () {
      this.unschedule(s);
      o && o(a.status, a);
    }.bind(this);
    var c = JSON.stringify([Utils.json2base64(i)]);
    a.open("POST", t, true);
    a.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    a.send(c);
    this.scheduleOnce(s, e);
  },
  sendXhrPost2(t, e, i, n, r, o) {
    var a = new XMLHttpRequest();
    a.onload = function () {
      if (4 == a.readyState) {
        if (a.status >= 200 && a.status < 400) {
          var t = a.response;
          n && n(t);
        } else {
          o && o(a.status, a);
        }
      }
    };
    if (e > 0) {
      a.timeout = 1e3 * e;
      a.ontimeout = function () {
        r && r();
      };
    }
    a.onerror = function () {
      o && o(a.status, a);
    };
    a.open("POST", t, true);
    a.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    var s = JSON.stringify([Utils.json2base64(i)]);
    a.send(s);
  },
  uploadEnergyFullTime(t, e) {
    var i = {
      oid: t,
      ts: e,
      appid: this.getAppId()
    };
    console.log("uploadEnergyFullTime", i);
    this.sendXhrPost("https://mini.fattoy.cn:8087/energy/upload ", 10, i, function () {
      console.log("response");
    }, function () {
      console.log("uploadEnergyFullTime failed");
    });
  },
  onExitGame() {},
  getServerHost() {
    return "";
  },
  getServerTimeUrl() {
    return this.getServerHost() + "/time";
  },
  isSupportRedeemCode() {
    return ClientProxy.canRedeem();
  },
  getRedeemCodeUrl() {
    return this.getServerHost() + "/redeem";
  },
  isAdult(t) {
    var e = t.getFullYear();
    var i = new Date(1e3 * this.getServerUTCTime());
    if (i.getFullYear() - e > 18) {
      return true;
    }
    if (i.getFullYear() - e < 18) {
      return false;
    }
    var n = t.getMonth();
    if (i.getMonth() > n) {
      return true;
    }
    if (i.getMonth() < n) {
      return false;
    }
    var r = t.getDate();
    return i.getDate() > r;
  },
  isAntiAddictionTime() {
    var t = new Date(1e3 * this.getServerUTCTime());
    var e = t.getDay();
    return 0 != e && 5 != e && 6 != e || 20 != t.getHours();
  },
  checkAntiAddiction() {},
  onAntiAddictionErr(t) {
    if (t) {
      if ("main" === cc.director.getScene().name) {
        this.checkAntiAddiction();
      } else {
        this.needCheckAntiAddiction = true;
      }
    }
  },
  onOpenMainScene() {
    this.needCheckAntiAddiction && this.checkAntiAddiction();
  },
  copyContentToClipboard() {},
  error() {},
  isSupportNotice() {
    return false;
  },
  getNoticeListUrl() {
    return this.getServerHost() + "/noticeList";
  },
  getCompanyName() {
    return "公司名称：实丰(深圳)网络科技有限公司";
  },
  getSoftwareAuthorNumber() {
    return "2024SA0065795";
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});