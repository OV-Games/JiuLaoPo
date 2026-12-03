function i(t, e) {
  var i = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (i) {
    return (i = i.call(t)).next.bind(i);
  }
  if (Array.isArray(t) || (i = n(t)) || e && t && "number" == typeof t.length) {
    i && (t = i);
    var r = 0;
    return function () {
      if (r >= t.length) {
        return {
          done: true
        };
      } else {
        return {
          done: false,
          value: t[r++]
        };
      }
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function n(t, e) {
  if (t) {
    if ("string" == typeof t) {
      return r(t, e);
    }
    var i = Object.prototype.toString.call(t).slice(8, -1);
    "Object" === i && t.constructor && (i = t.constructor.name);
    if ("Map" === i || "Set" === i) {
      return Array.from(t);
    } else {
      if ("Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) {
        return r(t, e);
      } else {
        return undefined;
      }
    }
  }
}
function r(t, e) {
  (null == e || e > t.length) && (e = t.length);
  var i = 0;
  for (var n = new Array(e); i < e; i++) {
    n[i] = t[i];
  }
  return n;
}
var $z1OpenIdHelper = require("OpenIdHelper");
cc.Class({
  extends: cc.Component,
  moduleList: null,
  dataLoadList: null,
  dataCache: null,
  dataVersion: null,
  archiveKey: null,
  backgroundStartTime: null,
  platform: null,
  resourceVersion: null,
  openId: null,
  userId: null,
  encodeKey: null,
  isNewPlayer: null,
  resourceVersionTime: null,
  playerBothday: null,
  userAgreeStatus: null,
  isAllDataLoaded: null,
  serverConfig: null,
  platformOpenId: null,
  serverArchiveState: null,
  properties: {
    modified: {
      visible: false,
      get() {
        var t = cc.sys.localStorage.getItem("DATA_MODIFIED");
        if (t) {
          return parseInt(t);
        } else {
          return -1;
        }
      },
      set(t) {
        cc.sys.localStorage.setItem("DATA_MODIFIED", "" + t);
      }
    }
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window[this.node.name] = this;
    this.moduleList = [];
    this.dataLoadList = {};
    this.dataCache = {};
    this.dataVersion = 0;
    this.encodeKey = 88;
    this.openId = null;
    this.playerBothday = null;
    this.isNewPlayer = true;
    this.isAllDataLoaded = false;
    this.archiveKey = Define.PLAYER_ARCHIVE_KEY;
    this.platform = PlatformUtils.getChannelId();
    this.serverArchiveState = 0;
    GlobalEvent.on("CLEAR_SAVE_DATA", this.clearSaveData, this);
    GlobalEvent.on("CLEAR_SAVE_DATA_NOT_CLEAR_ID", this.clearSaveDataNotClearId, this);
    GlobalEvent.on("RESTART_GAME", this.restartGame, this);
  },
  start() {
    this.loadOpenId(this.loadServerConfig.bind(this));
    this.loadDataVersion();
    this.loadData();
    PlatformUtils.isSupportServerArchive() && this.schedule(this.tryUploadData, 180);
  },
  getPlatfromOpenId() {
    return this.platformOpenId;
  },
  setUserAgree(t) {
    this.userAgreeStatus = t;
    if (t) {
      cc.sys.localStorage.setItem("userAgree", "1");
    } else {
      cc.sys.localStorage.setItem("userAgree", "0");
    }
  },
  getOpenId() {
    return this.openId || "";
  },
  getUserId() {
    return this.platform + "-" + this.userId;
  },
  setUserId(t) {
    this.userId = t;
    GlobalEvent.emit("USER_ID_LOADED", t);
  },
  getEncodeKey() {
    return this.encodeKey;
  },
  setResourceVerion(t) {
    this.resourceVersion = t;
    var e = t.split(".");
    this.resourceVersionTime = 10 * parseInt(e[e.length - 1]);
  },
  checkBindAccountTip(t) {
    this.scheduleOnce(function () {
      t && t();
    });
  },
  registDataModule(t) {
    this.moduleList.push(t);
  },
  onLoginSuccess(t) {

    this.loadLocalData();
    // var e = this;
    // var i = {
    //   pj: "sg2",
    //   pt: this.platform,
    //   lt: t,
    //   v: this.dataVersion
    // };
    // PlatformUtils.sendXhrPost("https://mini.fattoy.cn:8087/pdzs", Define.SERVER_RESPONSE_TIME_OUT, i, function (t) {
    //   var i = Utils.base642json(t);
    //   console.log("onLoginSuccess:", i);
    //   if (1 == i.r) {
    //     e.serverData = i.d;
    //     e.setOpenId(i.st);
    //   }
    //   e.serverArchiveState = i.r;
    //   e.platformOpenId = i.oid;
    //   e.loadLocalData();
    //   i.v && i.v > 0 && (e.dataVersion = i.v);
    // }, function () {
    //   e.loadLocalData();
    // }, function () {
    //   e.loadLocalData();
    // });
  },
  loadOpenId(t) {
    this.openId = cc.sys.localStorage.getItem("localOpenId");
    if (Utils.isStringNull(this.openId)) {
      this.initOpenId(t);
    } else {
      this.isNewPlayer = false;
      t && t();
    }
  },
  initOpenId(t) {
    this.setOpenId($z1OpenIdHelper.generateOpenId());
    t && t();
  },
  loadServerConfig() {
    // var t = this;
    // var e = [Utils.json2base64({
    //   openId: this.openId,
    //   platform: this.platform,
    //   version: PlatformUtils.getGameVersion()
    // })];
    // PlatformUtils.sendXhrPost("https://ws.fattoy.cn:8086/config", 10, e, function (e) {
    //   var i = Utils.base642json(e);
    //   t.setServerConfig(i);
    // }, function () {
    //   console.log("load server config failed");
    // });
  },
  setServerConfig(t) {
    // var e = t.tm || 0;
    // var i = PlatformUtils.getServerTime();
    // if (!(Math.abs(e - i) > 300)) {
    //   this.serverConfig = t;
    //   GlobalEvent.emit("SERVER_CONFIG_LOADED");
    // }
  },
  getServerConfig(t, e) {
    // undefined === e && (e = 0);
    // if (this.serverConfig) {
    //   if (Utils.isNull(this.serverConfig[t])) {
    //     return e;
    //   } else {
    //     return this.serverConfig[t];
    //   }
    // } else {
    //   return e;
    // }
  },
  setOpenId(t) {
    // this.openId = t;
    // cc.sys.localStorage.setItem("localOpenId", this.openId);
    // this.updateOpenIdSign(this.openId);
  },
  loadEncodeKey() {
    Utils.isStringNull(this.openId) || (this.encodeKey = Utils.getOpenIdEncodeKey(this.openId));
  },
  onDataLoaded() {
    this.loadEncodeKey();
    if (this.checkOpenId()) {
      this.loadAllModuleData();
    } else {
      this.onCheckOpenIdFailed();
    }
  },
  onOpenIdLoaded() {
    this.loadEncodeKey();
    if (this.checkOpenId()) {
      this.loadAllModuleData();
    } else {
      this.onCheckOpenIdFailed();
    }
  },
  updateOpenIdSign(t) {
    cc.sys.localStorage.setItem("oAuth2", Utils.getOpenIdSign(t));
  },
  checkOpenIdChar(t) {
    if (Utils.isStringNull(t)) {
      return false;
    }
    for (var e = 0; e < t.length; e++) {
      if (t[e].charCodeAt() > 255) {
        return false;
      }
    }
    return true;
  },
  checkOpenId() {
    if (!this.checkOpenIdChar(this.openId)) {
      return false;
    }
    var t = cc.sys.localStorage.getItem("oAuth2");
    if (Utils.isStringNull(t)) {
      return this.updateOpenIdSign(this.openId), true;
    } else {
      return Utils.checkOpenIdSign(this.openId, t);
    }
  },
  onCheckOpenIdFailed() {
    var t = this;
    this.clearSaveData();
    this.initOpenId(function () {
      t.loadEncodeKey();
      t.loadAllModuleData();
    });
  },
  loadAllModuleData() {
    var t = this;
    GlobalEvent.emit("LOAD_ALL_MODULE_DATA");
    GlobalEvent.emit("MODULE_DATA_LOADED");
    this.isAllDataLoaded = true;
    GlobalEvent.emit("PLAYER_DATA_LOADED");
    GlobalEvent.emit("GAME_LOADED");
    this.saveAllModuleData(function () {
      t.updateDataVersion();
    });
  },
  loadDataVersion() {
    var t = cc.sys.localStorage.getItem("dataVersion");
    this.dataVersion = t ? parseInt(t) : 0;
  },
  saveDataVersion(t) {
    cc.sys.localStorage.setItem("dataVersion", t);
  },
  updateDataVersion() {
    this.dataVersion++;
    this.saveDataVersion(this.dataVersion);
  },
  getDataVersion() {
    return this.dataVersion;
  },
  loadData() {
    PlatformUtils.initSDK();
    this.isAllDataLoaded = false;
    if (ConfigMgr.isConfigInit) {
      this.loadLocalData();
    } else {
      GlobalEvent.on("GAME_CONFIG_INITED", this.loadLocalData, this);
    }
  },
  loadLocalData() {
    var t = this;
    this.dataLoadList = {};
    var e;
    var n = function n() {
      var i = e.value;
      t.loadModuleData(i, function (e) {
        t.onLoadModuleData(i, e);
      });
    };
    for (var r = i(this.moduleList); !(e = r()).done;) {
      n();
    }
  },
  checkUserInfoProtectGuide(t) {
    if (null != cc.sys.localStorage.getItem("userInfoProtect")) {
      t && t();
    } else {
      UiMgr.openPanel("UserInfoProtectGuide", {
        closeCallback: t,
        zIndex: Define.UI_MAX_ZINDEX + 1
      });
    }
  },
  checkRealName(t) {
    this.playerBothday = PlayerMgr.getBirthday();
    if (this.playerBothday) {
      t && t();
    } else {
      UiMgr.openPanel("RealNamePanel", {
        closeCallback: t,
        zIndex: Define.UI_MAX_ZINDEX + 1
      });
    }
  },
  checkAntiAddiction(t) {
    // if (this.playerBothday) {
    //   if (PlatformUtils.isAdult(this.playerBothday)) {
    //     t && t();
    //   } else if (PlatformUtils.isAntiAddictionTime()) {
    //     UiMgr.openPanel("CommonDialogTip", {
    //       content: "检测到您未成年，限制游戏时间为每周五、周六、周日及法定节假日的20:00-21:00",
    //       zIndex: Define.UI_MAX_ZINDEX + 1,
    //       closeCallback() {
    //         cc.game.end();
    //       }
    //     });
    //   } else {
    //     t && t();
    //   }
    // } else {
    //   t && t();
    // }
  },
  onLoadModuleData(t, e) {
    this.setModuleData(t, e);
    this.dataLoadList[t] = 1;
    this.checkAllDataLoaded();
  },
  checkAllDataLoaded() {
    var t;
    for (var e = i(this.moduleList); !(t = e()).done;) {
      var n = t.value;
      if (!this.dataLoadList[n]) {
        return;
      }
    }
    this.onDataLoaded();
  },
  getModuleData(t) {
    return this.dataCache[t];
  },
  setModuleData(t, e) {
    this.dataCache[t] = e;
  },
  getModuleSaveKey(t) {
    return this.archiveKey + "_" + t;
  },
  tryUploadData() {
    // var t = this;
    // if (1 == this.modified && !(EconomicMgr.getResource("ad_ticket") > 50) && this.getPlatfromOpenId()) {
    //   var e;
    //   var n = {};
    //   for (var r = i(this.moduleList); !(e = r()).done;) {
    //     var o = e.value;
    //     n[o] = this.getModuleData(o);
    //   }
    //   var a = {
    //     pj: "sg2",
    //     pt: this.platform,
    //     lpt: "g",
    //     lt: this.getPlatfromOpenId(),
    //     d: n,
    //     v: this.dataVersion,
    //     st: this.openId
    //   };
    //   PlatformUtils.sendXhrPost("https://mini.fattoy.cn:8087/jsfs", 10, a, function (e) {
    //     if (1 == Utils.base642json(e).r) {
    //       t.modified = 0;
    //     } else {
    //       console.log("jsfs0");
    //     }
    //   }, function () {
    //     console.log("jsfs1");
    //   });
    // }
  },
  saveAllModuleData(t) {
    var e = this;
    if (this.isAllDataLoaded) {
      var n;
      var r = 0;
      var o = function o() {
        var i = n.value;
        var o = e.getModuleSaveKey(i);
        var a = e.getModuleData(i);
        r++;
        Utils.encodeSaveData(a, function (e) {
          cc.sys.localStorage.setItem(o, e);
          --r <= 0 && t && t();
        });
      };
      for (var a = i(this.moduleList); !(n = a()).done;) {
        o();
      }
    }
  },
  saveModuleData(t) {
    var e = this;
    if (this.isAllDataLoaded) {
      var i = this.getModuleSaveKey(t);
      var n = this.getModuleData(t);
      Utils.encodeSaveData(n, function (t) {
        cc.sys.localStorage.setItem(i, t);
        e.updateDataVersion();
        e.modified = 1;
      });
    }
  },
  loadModuleData(t, e) {
    var i = this.getModuleSaveKey(t);
    if (this.serverData && this.serverData[t]) {
      e && e(this.serverData[t]);
    } else {
      var n = cc.sys.localStorage.getItem(i);
      if (n) {
        Utils.decodeSaveDate(n, e);
      } else {
        e && e(null);
      }
    }
  },
  clearSaveDataNotClearId() {
    // this.dataVersion = 0;
    // this.dataCache = {};
    // var t;
    // for (var e = i(this.moduleList); !(t = e()).done;) {
    //   var n = t.value;
    //   var r = this.getModuleSaveKey(n);
    //   cc.sys.localStorage.removeItem(r);
    // }
    // cc.sys.localStorage.removeItem("dataVersion");
    // if (PlatformUtils.isSupportServerArchive()) {
    //   var o = {
    //     pj: "sg2",
    //     pt: this.platform,
    //     oid: this.getPlatfromOpenId()
    //   };
    //   PlatformUtils.sendXhrPost("https://mini.fattoy.cn:8087/dd", 10, o, function () {
    //     console.log("dd0");
    //   }, function () {
    //     console.log("dd1");
    //   });
    // }
  },
  clearSaveData() {
    this.clearSaveDataNotClearId();
  },
  clearLocalData() {
    this.dataVersion = 0;
    this.dataCache = {};
    var t;
    for (var e = i(this.moduleList); !(t = e()).done;) {
      var n = t.value;
      var r = this.getModuleSaveKey(n);
      cc.sys.localStorage.removeItem(r);
    }
    cc.sys.localStorage.removeItem("dataVersion");
    cc.sys.localStorage.removeItem("localOpenId");
  },
  logout() {},
  onLogout() {},
  restartGame() {
    cc.audioEngine.stopAll();
    GlobalEvent.clear();
    UiMgr.clearUI();
    cc.game.restart();
  },
  isGameMgr() {
    return this.getServerConfig("gm", 0);
  },
  canPlay() {
    // return 1 == this.getServerConfig("play", 0);
    return true;
  },
  needShowFeedback() {
    return false;
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});