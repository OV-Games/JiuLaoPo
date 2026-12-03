var $z1DataMgr = require("DataMgr");
cc.Class({
  extends: $z1DataMgr,
  noticeVersion: null,
  platformOpenId: null,
  properties: {},
  canPlay() {
    return true;
  },
  getPlatfromOpenId() {
    return this.platformOpenId;
  },
  loadData() {
    PlatformUtils.initSDK();
    this.isAllDataLoaded = false;
    if (ConfigMgr.isConfigInit) {
      this.login();
    } else {
      GlobalEvent.on("GAME_CONFIG_INITED", this.login, this);
    }
  },
  login() {
    var t = this;
    tt.login({
      success(e) {
        t.onLoginSuccess(e.code);
      },
      fail() {
        t.loadLocalData();
      }
    });
  }
});