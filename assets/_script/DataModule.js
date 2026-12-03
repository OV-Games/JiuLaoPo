var $z1BaseModule = require("BaseModule");
cc.Class({
  extends: $z1BaseModule,
  DataMgr: null,
  LanguageMgr: null,
  keyList: null,
  dataKey: null,
  encodeKey: null,
  properties: {
    _data: {
      default: {}
    },
    moduleVersion: {
      default: 1,
      type: cc.Integer,
      range: [1, 100],
      tooltip: "存储数据的版本号"
    },
    initLock: false,
    is_locked: {
      visible: false,
      get() {
        return this.getDataByKey("is_locked", 0);
      },
      set(t) {
        this.setDataByKey("is_locked", t, true);
      }
    }
  },
  onLoad() {
    this._data = {};
    this.encodeKey = 0;
    this.initDataKey();
    this.moduleName = this.node.name;
    DataMgr.registDataModule(this.moduleName);
    window[this.moduleName] = this;
    cc.game.addPersistRootNode(this.node);
    this.on("LOAD_ALL_MODULE_DATA", this.loadData);
    this.on("GAME_CONFIG_INITED", this.onGameConfigInited);
  },
  initDataKey() {
    this.keyList = [];
    this.dataKey = {};
    this.addDataKey("data_version");
    this.addDataKey("module_version");
    this.addDataKey("timestamp");
    this.addDataKey("is_locked");
  },
  addDataKey(t) {
    if (Utils.isNull(this.dataKey[t])) {
      var e = this.keyList.push(t) - 1;
      this.dataKey[t] = e;
    }
  },
  getDataKey(t) {
    this.dataKey = this.dataKey || {};
    return this.dataKey[t];
  },
  loadData() {
    this.encodeKey = DataMgr.getEncodeKey();
    var t = DataMgr.getModuleData(this.moduleName);
    if (t) {
      this.setData(t);
    } else {
      this.initData();
      this.save();
    }
    var e = this.getDataByKey("data_version", Define.PLAYER_DATA_VERSION);
    e != Define.PLAYER_DATA_VERSION && this.onDataVersionChanged(e, Define.PLAYER_DATA_VERSION);
    var i = this.getDataByKey("module_version", this.moduleVersion);
    i != this.moduleVersion && this.onModuleVersionChanged(i, this.moduleVersion);
    this.onDataLoaded();
    this.on("DAILY_RESET", this.onDailyReset);
  },
  onGameConfigInited() {},
  onDataVersionChanged(t, e) {
    e > t && this.setDataByKey("data_version", e, true);
  },
  onModuleVersionChanged(t, e) {
    e > t && this.setDataByKey("module_version", e);
  },
  onDataLoaded() {},
  onDailyReset() {},
  initData() {
    this._data = {};
    this.setDataByKey("data_version", Define.PLAYER_DATA_VERSION);
    this.setDataByKey("module_version", this.moduleVersion);
    this.setDataByKey("timestamp", 0);
    if (this.initLock) {
      this.setDataByKey("is_locked", 1);
    } else {
      this.setDataByKey("is_locked", 0);
    }
    DataMgr.setModuleData(this.moduleName, this._data);
  },
  setData(t) {
    this._data = t;
  },
  getDataByKey(t, e) {
    var i = this.getDataKey(t);
    var n = this._data[i];
    if (null == n || null == n) {
      return this._data[i] = e, e;
    } else {
      return n;
    }
  },
  setDataByKey(t, e, i) {
    var n = this.getDataKey(t);
    this._data[n] = e;
    i && this.save();
  },
  getEncodeKey(t) {
    return this.encodeKey + t;
  },
  encodeIntData(t, e) {
    return {
      v: Utils.encodeNumber(t),
      k: Utils.encodeIntNumber(t, e)
    };
  },
  decodeIntData(t, e, i, n, r) {
    var o = Utils.decodeNumber(t.v);
    if (i) {
      var a = Utils.decodeIntNumber(t.k, e);
      if (o !== a) {
        this.emit("ADD_DATA_CHEAT", this.moduleName, r, {
          v1: o,
          v2: a
        });
        return n;
      }
    }
    return o;
  },
  getIntData(t, e, i) {
    var n = this.getDataKey(t);
    var r = this._data[n];
    if (null == r || null == r) {
      return this._data[n] = this.encodeIntData(e, this.getEncodeKey(n)), e;
    } else {
      return this.decodeIntData(r, this.getEncodeKey(n), i, e, t);
    }
  },
  initIntData(t, e) {
    var i = this.getDataKey(t);
    this._data[i] = this.encodeIntData(e, this.getEncodeKey(i));
  },
  setIntData(t, e, i, n) {
    var r = this.getDataKey(t);
    var o = this._data[r];
    if (o && !n) {
      var a = Utils.decodeNumber(o.v);
      var s = Utils.decodeIntNumber(o.k, this.getEncodeKey(r));
      if (a !== s) {
        this.emit("ADD_DATA_CHEAT", this.moduleName, t, {
          v1: a,
          v2: s
        });
        this._data[r] = {
          v: Utils.encodeNumber(e),
          k: o.k
        };
      } else {
        this._data[r] = this.encodeIntData(e, this.getEncodeKey(r));
      }
    } else {
      this._data[r] = this.encodeIntData(e, this.getEncodeKey(r));
    }
    i && this.save();
  },
  getIntData1(t, e) {
    var i = this.getDataKey(t);
    var n = this.getEncodeKey(i);
    var r = this._data[i];
    if (null == r || null == r) {
      return this._data[i] = Utils.encodeIntNumber1(e, n), e;
    } else {
      return Utils.decodeIntNumber1(r, n, e);
    }
  },
  setIntData1(t, e, i) {
    var n = this.getDataKey(t);
    var r = this.getEncodeKey(n);
    this._data[n] = Utils.encodeIntNumber1(e, r);
    i && this.save();
  },
  isUnlock() {
    return 1 != this.is_locked;
  },
  getUnlockTip() {
    return LanguageMgr.getLocalizedString("tip_wait_unlock");
  },
  unlock() {
    if (!this.isUnlock()) {
      this.is_locked = -1;
      this.emit("MODULE_UNLOCK", this.moduleName);
      this.emit(this.moduleName + "_UNLOCK");
    }
  },
  onModulePanelOpened() {
    -1 == this.is_locked && (this.is_locked = 0);
  },
  needShowUnlockTip() {
    return -1 == this.is_locked;
  },
  hasRedPoint() {
    return 0;
  },
  hasNewFlag() {
    return false;
  },
  save() {
    this.unschedule(this._save);
    this.scheduleOnce(this._save);
  },
  _save() {
    this.setDataByKey("timestamp", PlatformUtils.getServerTime());
    DataMgr.saveModuleData(this.moduleName);
  }
});