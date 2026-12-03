var $z1DataModule = require("DataModule");
var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: $z1DataModule,
  lastStageIndex: null,
  lastBattleInfo: null,
  moduleEncodeKey: null,
  properties: {
    uiPool: $z1ObjPool,
    curr_stage: {
      visible: false,
      get() {
        return this.getIntData("curr_stage", 0, true);
      },
      set(t) {
        this.setCurrStage(t);
      }
    },
    passed_stage: {
      visible: false,
      get() {
        return this.getDataByKey("passed_stage", 0);
      },
      set(t) {
        this.setDataByKey("passed_stage", t, true);
      }
    },
    unlock_new_stage: {
      visible: false,
      get() {
        return this.getDataByKey("unlock_new_stage", 0);
      },
      set(t) {
        this.setDataByKey("unlock_new_stage", t, true);
      }
    },
    stage_record: {
      visible: false,
      get() {
        return Utils.decodeNumber(this.getDataByKey("stage_record", 0));
      },
      set(t) {
        this.setDataByKey("stage_record", Utils.encodeNumber(t), true);
        this.emit("STAGE_RECORD_CHANGED", t);
      }
    },
    stage_temp_data: {
      visible: false,
      get() {
        return this.getDataByKey("stage_temp_data", null);
      },
      set(t) {
        this.setDataByKey("stage_temp_data", t, true);
      }
    },
    battle_times: {
      visible: false,
      get() {
        return this.getIntData("battle_times", 0);
      },
      set(t) {
        this.setIntData("battle_times", t, true);
      }
    },
    sweep_times: {
      visible: false,
      get() {
        return this.getIntData("sweep_times", 0);
      },
      set(t) {
        this.setIntData("sweep_times", t, true);
        this.emit("STAGE_SWEEP_CHANGED", t);
      }
    },
    sub_battle_index: {
      visible: false,
      get() {
        return this.getIntData("sub_battle_index", 0);
      },
      set(t) {
        this.setIntData("sub_battle_index", t, true);
      }
    },
    sub_battle_time: {
      visible: false,
      get() {
        return this.getIntData("sub_battle_time", 0);
      },
      set(t) {
        this.setIntData("sub_battle_time", t, true);
      }
    },
    boss_battle_index: {
      visible: false,
      get() {
        return this.getIntData("boss_battle_index", 0);
      },
      set(t) {
        this.setIntData("boss_battle_index", t, true);
      }
    },
    boss_battle_time: {
      visible: false,
      get() {
        return this.getIntData("boss_battle_time", 0);
      },
      set(t) {
        this.setIntData("boss_battle_time", t, true);
      }
    },
    loong_battle_index: {
      visible: false,
      get() {
        return this.getIntData("loong_battle_index", 0);
      },
      set(t) {
        this.setIntData("loong_battle_index", t, true);
      }
    },
    loong_battle_time: {
      visible: false,
      get() {
        return this.getIntData("loong_battle_time", 0);
      },
      set(t) {
        this.setIntData("loong_battle_time", t, true);
      }
    },
    hun_battle_index: {
      visible: false,
      get() {
        return this.getIntData("hun_battle_index", 0);
      },
      set(t) {
        this.setIntData("hun_battle_index", t, true);
      }
    },
    hun_battle_time: {
      visible: false,
      get() {
        return this.getIntData("hun_battle_time", 0);
      },
      set(t) {
        this.setIntData("hun_battle_time", t, true);
      }
    },
    endless_battle_index: {
      visible: false,
      get() {
        return this.getIntData("endless_battle_index", 0);
      },
      set(t) {
        this.setIntData("endless_battle_index", t, true);
      }
    },
    match3_battle_index: {
      visible: false,
      get() {
        return this.getIntData("match3_battle_index", 0);
      },
      set(t) {
        this.setIntData("match3_battle_index", t, true);
      }
    },
    match3_battle_time: {
      visible: false,
      get() {
        return this.getIntData("match3_battle_time", 0);
      },
      set(t) {
        this.setIntData("match3_battle_time", t, true);
      }
    },
    stone_battle_index: {
      visible: false,
      get() {
        return this.getIntData("stone_battle_index", 0);
      },
      set(t) {
        this.setIntData("stone_battle_index", t, true);
      }
    },
    stone_battle_time: {
      visible: false,
      get() {
        return this.getIntData("stone_battle_time", 0);
      },
      set(t) {
        this.setIntData("stone_battle_time", t, true);
      }
    },
    endless_reward: {
      visible: false,
      get() {
        return this.getIntData("endless_reward", 0);
      },
      set(t) {
        this.setIntData("endless_reward", t, true);
      }
    },
    tunnel_battle_index: {
      visible: false,
      get() {
        return this.getIntData("tunnel_battle_index", 0);
      },
      set(t) {
        this.setIntData("tunnel_battle_index", t, true);
      }
    },
    tunnel_battle_time: {
      visible: false,
      get() {
        return this.getIntData("tunnel_battle_time", 0);
      },
      set(t) {
        this.setIntData("tunnel_battle_time", t, true);
      }
    },
    hopper_battle_index: {
      visible: false,
      get() {
        return this.getIntData("hopper_battle_index", 0);
      },
      set(t) {
        this.setIntData("hopper_battle_index", t, true);
      }
    },
    hopper_battle_time: {
      visible: false,
      get() {
        return this.getIntData("hopper_battle_time", 0);
      },
      set(t) {
        this.setIntData("hopper_battle_time", t, true);
      }
    },
    chong_battle_index: {
      visible: false,
      get() {
        return this.getIntData("chong_battle_index", 0);
      },
      set(t) {
        this.setIntData("chong_battle_index", t, true);
      }
    },
    chong_battle_time: {
      visible: false,
      get() {
        return this.getIntData("chong_battle_time", 0);
      },
      set(t) {
        this.setIntData("chong_battle_time", t, true);
      }
    }
  },
  onLoad() {
    this.moduleEncodeKey = 11;
    this._super();
    this.moduleVersion = 4;
    this.on("GOTO_STAGE", this.gotoStage);
    this.on("STAGE_PASS", this.onStagePass);
    this.on("BACK_FROM_BATTLE", this.onBackFromBattle);
    this.on("UPDATE_STAGE_RECORED", this.updateStageRecord);
    this.on("PLAYER_DATA_LOADED", this.onPlayerDataLoaded);
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.EnergyMgr = Utils.getRootModel("EnergyMgr");
  },
  initDataKey() {
    this._super();
    this.addDataKey("curr_stage");
    this.addDataKey("stage_record");
    this.addDataKey("passed_stage");
    this.addDataKey("unlock_new_stage");
    this.addDataKey("stage_temp_data");
    this.addDataKey("battle_times");
    this.addDataKey("sweep_times");
    this.addDataKey("reward_data");
    this.addDataKey("sub_battle_index");
    this.addDataKey("sub_battle_time");
    this.addDataKey("boss_battle_index");
    this.addDataKey("boss_battle_time");
    this.addDataKey("loong_battle_index");
    this.addDataKey("loong_battle_time");
    this.addDataKey("hun_battle_index");
    this.addDataKey("hun_battle_time");
    this.addDataKey("endless_battle_index");
    this.addDataKey("match3_battle_index");
    this.addDataKey("match3_battle_time");
    this.addDataKey("stone_battle_index");
    this.addDataKey("stone_battle_time");
    this.addDataKey("endless_reward");
    this.addDataKey("tunnel_battle_index");
    this.addDataKey("tunnel_battle_time");
    this.addDataKey("hopper_battle_index");
    this.addDataKey("hopper_battle_time");
    this.addDataKey("bridge_battle_index");
    this.addDataKey("bridge_battle_time");
    this.addDataKey("chong_battle_index");
    this.addDataKey("chong_battle_time");
  },
  initData() {
    this._super();
    this.initIntData("curr_stage", 0);
    this.setDataByKey("stage_record", 0);
    this.setDataByKey("passed_stage", 0);
    this.setDataByKey("unlock_new_stage", 0);
    this.initIntData("battle_times", 0);
    this.initIntData("sweep_times", 0);
    this.setDataByKey("reward_data", []);
    this.initIntData("sub_battle_index", 0);
    this.initIntData("sub_battle_time", 0);
    this.initIntData("boss_battle_index", 0);
    this.initIntData("boss_battle_time", 0);
    this.initIntData("loong_battle_index", 0);
    this.initIntData("loong_battle_time", 0);
    this.initIntData("hun_battle_index", 0);
    this.initIntData("hun_battle_time", 0);
    this.initIntData("endless_battle_index", 0);
    this.initIntData("match3_battle_index", 0);
    this.initIntData("match3_battle_time", 0);
    this.initIntData("stone_battle_index", 0);
    this.initIntData("stone_battle_time", 0);
    this.initIntData("endless_reward", 0);
    this.initIntData("tunnel_battle_index", 0);
    this.initIntData("tunnel_battle_time", 0);
    this.initIntData("hopper_battle_index", 0);
    this.initIntData("hopper_battle_time", 0);
    this.initIntData("bridge_battle_index", 0);
    this.initIntData("bridge_battle_time", 0);
    this.initIntData("chong_battle_index", 0);
    this.initIntData("chong_battle_time", 0);
  },
  onDataLoaded() {},
  onPlayerDataLoaded() {
    PlatformUtils.isSupportServerArchive() && 2 == DataMgr.serverArchiveState && this.curr_stage >= 3 && this.save();
  },
  onDailyReset() {
    this.setDataByKey("sweep_times", 0);
    this.setDataByKey("endless_reward", 0);
    this.save();
  },
  getEncodeKey(t) {
    return this.encodeKey + t + this.moduleEncodeKey;
  },
  onModuleVersionChanged(t, e) {
    this._super(t, e);
    if (e > t && 4 === e) {
      this.initIntData("curr_stage", this.curr_stage);
      this.save();
    }
  },
  onBackFromBattle(t, e, i, n) {
    this.lastBattleInfo = {
      stageIndex: t,
      stageType: e,
      stageParams: i,
      result: n
    };
  },
  getCurrStage() {
    var t = this.ConfigMgr.getStageConfigListByType().length - 1;
    var e = this.curr_stage + 1;
    return Math.min(e, t);
  },
  _getCurrStage() {
    return this.curr_stage;
  },
  _GetStageRecord() {
    return this.stage_record || 0;
  },
  getShowCurrStage() {
    if (Utils.isNull(this.lastStageIndex)) {
      return this.getShowMaxStage();
    } else {
      return this.lastStageIndex;
    }
  },
  getShowMaxStage() {
    var t = this._getCurrStage();
    if (this.unlock_new_stage) {
      return t - 1;
    } else {
      return t;
    }
  },
  getStageCount() {
    return this.ConfigMgr.getAllStageConfig().length;
  },
  setCurrStage(t) {
    this.setIntData("curr_stage", t, true);
    this.stage_record = 0;
    this.emit("CURR_STAGE_CHANGED", t);
  },
  getCurrStageConfig() {
    var t = this.getCurrStage();
    return this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, t);
  },
  onStagePass(t, e) {
    if (e == Define.STAGE_TYPE.MAIN) {
      this.onPassMainStage(t);
    } else if (e == Define.STAGE_TYPE.ENDLESS) {
      this.onPassEndless();
    } else {
      this.onPassSubBattle(e, t);
    }
  },
  onPassEndless() {},
  onPassSubBattle(t) {
    this[t + "_battle_index"]++;
  },
  onPassMainStage(t) {
    var e = this.getCurrStage();
    if (t === e) {
      this.setCurrStage(e);
      this.passed_stage = 1;
      this.unlock_new_stage = 1;
      Utils.getRootModel("StoryMgr").setCheckFlag(true);
      2 === t && PlatformUtils.checkFeedSubcribe("energy", function (t) {
        t || PlatformUtils.feedSubcribe("energy");
      });
    }
    PlatformUtils.isSupportServerArchive() && DataMgr.tryUploadData();
  },
  updateStageRecord(t, e, i) {
    if (e === Define.STAGE_TYPE.MAIN) {
      var n = this.getCurrStage();
      var r = this._GetStageRecord();
      t === n && i > r && (this.stage_record = i);
    }
  },
  getStageRoomCount(t, e) {
    return this.ConfigMgr.getStageRoomList(e, t).length;
  },
  getStageMaxRecord(t) {
    var e = this.getCurrStage();
    if (t > e) {
      return 0;
    } else {
      if (t == e) {
        return this._GetStageRecord();
      } else {
        return this.getStageRoomCount(t);
      }
    }
  },
  getStageMaxRecordStr(t) {
    var e = this.getCurrStage();
    var i = this.getStageRoomCount(t);
    if (t > e) {
      return "0/" + i;
    } else {
      if (t == e) {
        return this._GetStageRecord() + "/" + i;
      } else {
        return i + "/" + i;
      }
    }
  },
  getStageRewardConfig(t, e) {
    var i = this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, t)["reward" + (e + 1)];
    return this.ConfigMgr.parseItemList(i);
  },
  IsClaimedStageReward(t, e) {
    return 0 != this.getStageRewardRecord(t, e);
  },
  getStageRewardRecord(t, e) {
    var i = (t - 1) % 8;
    return (this.getDataByKey("reward_data", [])[Math.floor((t - 1) / 8)] || 0) >> 4 * i >> e & 1;
  },
  setStageRewardRecord(t, e) {
    var i = this.getDataByKey("reward_data", []);
    var n = Math.floor((t - 1) / 8);
    var r = 1 << e << (t - 1) % 8 * 4 | (i[n] || 0);
    i[n] = r;
    this.setDataByKey("reward_data", i, true);
  },
  claimStageReward(t, e) {
    var i = this.getStageRewardConfig(t, e);
    var n = ItemMgr.addItems(i);
    this.setStageRewardRecord(t, e);
    GlobalEvent.emit("ON_CLAIMED_STAGE_REWARD");
    cc.log("==claimStageReward===", t, e);
    UiMgr.openPanel("ItemsPanel", {
      itemList: n
    });
    1 == t && 1 == e && PlatformUtils.showAppStoreReview();
  },
  findNextStageReward(t) {
    t || (t = 1);
    this.getDataByKey("reward_data", []);
    var e = this.getCurrStage();
    var i = this.getStageMaxRecord(e);
    for (var n = t; n < e; n++) {
      var r = this.checkStageRewardOver(n);
      if (Utils.isInteger(r)) {
        return {
          stageIndex: n,
          rewardIndex: r
        };
      }
    }
    return {
      stageIndex: e,
      rewardIndex: this.checkStageRewardOver(e, i) || 0
    };
  },
  checkStageRewardOver(t, e) {
    var i = this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, t);
    var n = this.ConfigMgr.parseIntList(i.rewardWaves);
    for (var r = 0; r < n.length; r++) {
      if (e && e < n[r]) {
        return r;
      }
      if (!this.IsClaimedStageReward(t, r)) {
        return r;
      }
    }
  },
  isStagePassed(t) {
    return t < this.getCurrStage();
  },
  checkIsPassedRoom(t, e) {
    var i = this.getCurrStage();
    return i > t || !(i < t) && this._GetStageRecord() >= e;
  },
  setStageTempData(t) {
    this.stage_temp_data = t;
  },
  getStageTempData() {
    if (this.stage_temp_data) {
      return this.stage_temp_data;
    } else {
      return null;
    }
  },
  clearStageTempData() {
    this.stage_temp_data = null;
  },
  getSubBattleReward() {
    return Define.SUB_BATTLE_REWARD;
  },
  getEndlessReward() {
    return Define.ENDLESS_BATTLE_REWARD;
  },
  getStageDropList(t, e, i, n) {
    undefined === n && (n = 0);
    if (!(i < 0)) {
      var r = ConfigMgr.getStageDropConfig(t, e);
      if (r) {
        var o = (i + 1) / this.getStageRoomCount(e, t);
        n > 0 && (o *= 1 + n / 100);
        var a = [];
        for (var s = 0; s < r.length; s++) {
          var c = r[s];
          var u = Math.floor(c.quantity * o);
          u > 0 && a.push({
            id: c.id,
            quantity: u
          });
        }
        if (1 == this.getCurrStage() && o >= 1) {
          a.push({
            id: "coin",
            quantity: 100
          });
          a.push({
            id: "card_1",
            quantity: 5
          });
        }
        return a;
      }
    }
  },
  sweepStage(t, e) {
    var i = this;
    var n = ConfigMgr.getStageConfig(t, e, true);
    if (n) {
      var r = n.costEnergy;
      if (this.EnergyMgr.energy < r) {
        Utils.showTip(LanguageMgr.getLocalizedString("energy_lack"));
      } else if (this.sweep_times >= Define.SWEEP_TIME_LIMIT + Define.SWEEP_AD_TIME_LIMIT) {
        Utils.showTip(LanguageMgr.getLocalizedString("sweep_limit"));
      } else if (this.sweep_times >= Define.SWEEP_TIME_LIMIT) {
        ExtraRewardMgr.getExtraReward("StageSweep", {
          fail() {},
          success() {
            i._sweepStage(t, e, r);
          }
        });
      } else {
        this._sweepStage(t, e, r);
      }
    } else {
      Utils.showTip("Stage Error!!" + e + "_" + t);
    }
  },
  _sweepStage(t, e, i) {
    if (1 == this.EnergyMgr.consumEnergy(i)) {
      var n = this.getStageRoomCount(e, t);
      var r = this.getStageDropList(t, e, n - 1);
      var o = ItemMgr.addItems(r);
      this.sweep_times++;
      UiMgr.openPanel("ItemsPanel", {
        itemList: o
      });
    }
  },
  getLeftSweepCount() {
    return Define.SWEEP_TIME_LIMIT - this.sweep_times;
  },
  getLeftAdSweepCount() {
    return Define.SWEEP_TIME_LIMIT + Define.SWEEP_AD_TIME_LIMIT - this.sweep_times;
  },
  gotoStage(t, e) {
    if (this.CardMgr.IsFull()) {
      if (AssetMgr.isBattleReady() && DataMgr.canPlay() && PlatformUtils.checkPackageSign()) {
        var i = ConfigMgr.getStageConfig(e, t, true);
        if (i) {
          var n = i.costEnergy;
          if (1 == this.EnergyMgr.consumEnergy(n)) {
            this._gotoStage(e, t);
          } else {
            Utils.showTip(LanguageMgr.getLocalizedString("energy_lack"));
          }
        } else {
          Utils.showTip("Stage Error!!" + t + "_" + e);
        }
      } else {
        var r = LanguageMgr.getLocalizedString("tip_data_loading");
        Utils.showTip(r);
      }
    } else {
      var o = LanguageMgr.getLocalizedString("card_not_full");
      Utils.showTip(o);
    }
  },
  _gotoStage(t, e) {
    AudioMgr.playEffect("ui_main_start");
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", t, e);
    this.battle_times++;
    Utils.loadSceneWithTransform(Define.SCENE_NAME.BATTLE, "battle", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", t, e);
    });
  },
  getStageRewardCount(t, e) {
    var i = 0;
    t || (t = 1);
    e || (e = this._getCurrStage());
    for (var n = t; n <= e; n++) {
      var r = this.ConfigMgr.getStageConfig(Define.STAGE_TYPE.MAIN, n);
      var o = this.getStageMaxRecord(n);
      var a = this.ConfigMgr.parseIntList(r.rewardWaves);
      for (var s = 0; s < a.length; s++) {
        o < a[s] || this.IsClaimedStageReward(n, s) || i++;
      }
    }
    return i;
  },
  getEndlessRecord() {
    return this.endless_battle_index;
  },
  setEndlessRecord(t) {
    if (t > this.endless_battle_index) {
      this.endless_battle_index = t;
      this.emit("UPDATE_ENDLESS_RECORD", t);
    }
  },
  getEndlessRewardRecord() {
    return this.endless_reward;
  },
  setEndlessRewardRecord() {
    this.endless_reward = 1;
  },
  setPassStageValue(t) {
    this.passed_stage = t;
  }
});