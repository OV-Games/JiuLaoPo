var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  PlatformUtils: null,
  countDownTimer: null,
  moduleEncodeKey: null,
  properties: {
    energy: {
      visible: false,
      get() {
        return this.getIntData("energy", 1);
      },
      set(t) {
        this.setEnergy(t);
      }
    },
    max_energy: {
      visible: false,
      get() {
        return Utils.decodeNumber(Define.DEFAULT_MAX_PLAY_POINT);
      }
    },
    timer_start_time: {
      visible: false,
      get() {
        // this.setDataByKey("timer_start_time", 20, true);
        return this.getDataByKey("timer_start_time", 0);
      },
      set(t) {
        this.setDataByKey("timer_start_time", t, true);
      }
    },
    daily_exchange_times_gem: {
      visible: false,
      get() {
        return this.getDataByKey("daily_exchange_times_gem", 0);
      },
      set(t) {
        this.setDataByKey("daily_exchange_times_gem", t, true);
        this.emit("ENERGY_EXCHANGE_TIMES_CHANGED", t);
      }
    },
    daily_exchange_times_video: {
      visible: false,
      get() {
        return this.getDataByKey("daily_exchange_times_video", 0);
      },
      set(t) {
        this.setDataByKey("daily_exchange_times_video", t, true);
        this.emit("ENERGY_EXCHANGE_TIMES_CHANGED", t);
      }
    }
  },
  onLoad() {
    this.moduleEncodeKey = 10;
    this._super();
    this.moduleVersion = 1;
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.on("PLAY_POINT_CHANGED", this.energyChanged);
  },
  initDataKey() {
    this._super();
    this.addDataKey("energy");
    this.addDataKey("max_energy");
    this.addDataKey("timer_start_time");
    this.addDataKey("daily_exchange_times_gem");
    this.addDataKey("daily_exchange_times_video");
  },
  initData() {
    this._super();
    this.initIntData("energy", Define.DEFAULT_PLAY_POINT);
    this.initIntData("max_energy", Utils.decodeNumber(Define.DEFAULT_MAX_PLAY_POINT));
    this.setDataByKey("timer_start_time", 0);
    this.setDataByKey("daily_exchange_times_gem", 0);
    this.setDataByKey("daily_exchange_times_video", 0);
  },
  getEncodeKey(t) {
    return this.encodeKey + t + this.moduleEncodeKey;
  },
  onDataLoaded() {
    this.checkEnergy();
    this.on("ON_GAME_SHOW", this.checkEnergy);
  },
  onDailyReset() {
    this.daily_exchange_times_gem = 0;
    this.daily_exchange_times_video = 0;
  },
  setEnergy(t) {
    t = Math.max(0, t);
    t = Math.min(Define.MAX_PLAY_POINT, t);
    var e = this.max_energy;
    var i = this.energy;
    if (i >= e && t < e) {
      this.timer_start_time = this.PlatformUtils.getServerTime();
    } else {
      t >= e && (this.timer_start_time = 0);
    }
    this.updateTimer();
    this.setIntData("energy", t, true);
    this.emit("PLAY_POINT_CHANGED", t, i);
    GlobalEvent.emit("ENERGY_CHANGE", t, e);
  },
  addEnergy(t) {
    this.setEnergy(this.energy + t);
  },
  checkEnergy() {
    var t = this.max_energy;
    var e = this.energy;
    if (!(e >= t)) {
      this.timer_start_time || (this.timer_start_time = this.PlatformUtils.getServerTime());
      var i;
      var n = this.PlatformUtils.getServerTime();
      var r = n - this.timer_start_time;
      var o = Utils.decodeNumber(Define.ENERGY_AUTO_INCREASE_TIME);
      var a = r % o;
      var s = Math.floor(r / o);
      if (s > 0 && e < t) {
        this.timer_start_time = n - a;
        i = e + s > t ? t : e + s;
        this.timer_start_time = n - a;
        this.energy = i;
      }
      this.updateTimer();
    }
  },
  energyChanged() {
    this.checkEnergy();
  },
  getNextEnergyTime() {
    if (this.timer_start_time <= 0) {
      return 0;
    }
    var t = this.PlatformUtils.getServerTime() - this.timer_start_time;
    return Utils.decodeNumber(Define.ENERGY_AUTO_INCREASE_TIME) - t;
  },
  getTimerStartTime() {
    return this.timer_start_time;
  },
  update(t) {
    if (!(!this.countDownTimer || this.countDownTimer <= 0)) {
      this.countDownTimer -= t;
      this.countDownTimer <= 0 && this.checkEnergy();
    }
  },
  updateTimer() {
    var t = this.getNextEnergyTime();
    this.countDownTimer = t;
  },
  consumEnergy(t) {
    var e = this.energy;
    if (e < t) {
      return 0;
    }
    this.energy = e - t;
    if (e >= this.max_energy && this.energy < this.max_energy) {
      var i = this.getNextFullTime();
      var n = DataMgr.platformOpenId;
      PlatformUtils.uploadEnergyFullTime(n, i);
    }
    return 1;
  },
  isEnergyFull() {
    return this.energy >= this.max_energy;
  },
  addMaxEnergy(t) {
    this.max_energy += t;
  },
  canExchangeEnergy(t) {
    return !(this["daily_exchange_times_" + t] >= Define.DAILY_EXCHANGE_ENERGY_TIMES[t]);
  },
  exchangeEnergyByGem(t) {
    var e = this;
    if (this.canExchangeEnergy("gem")) {
      var i = [{
        id: Define.ITEM_ID.GEM,
        quantity: Utils.decodeNumber(Define.EXCHANGE_ENERGY_COST_GEM)
      }];
      Utils.getRootModel("ItemMgr").deductItems(i, {
        fail(t) {
          Utils.showTip(t);
        },
        success() {
          var i = Utils.decodeNumber(Define.EXCHANGE_ENERGY_QUANTITY);
          var n = e.exchangeEnergy(i, "gem");
          t && t(n);
        }
      }, Define.ITEM_CONSUME_WAY.EXCHANGE_ENERGY);
    } else {
      Utils.showTip("每日兑换次数达到上限", true);
    }
  },
  exchangeEnergyByVideo(t) {
    var e = this;
    if (this.canExchangeEnergy("video")) {
      Utils.getRootModel("ExtraRewardMgr").getExtraReward({
        rewardScene: Define.EXTRA_REWARD_SCENE.FREE_ENERGY,
        rewardMode: Define.EXTRA_REWARD_MODE.VIDEO,
        success() {
          var i = Utils.decodeNumber(Define.EXCHANGE_ENERGY_QUANTITY_VIDEO);
          var n = e.exchangeEnergy(i, "video");
          t && t(n);
        },
        fail(t) {
          Utils.showTip(t);
        }
      });
    } else {
      Utils.showTip("每日兑换次数达到上限", true);
    }
  },
  exchangeEnergy(t, e) {
    this.energy += t;
    this["daily_exchange_times_" + e]++;
    return [{
      id: Define.ITEM_ID.ENERGY,
      quantity: t
    }];
  },
  getNextFullTime() {
    if (this.energy >= this.max_energy) {
      return 0;
    } else {
      return this.PlatformUtils.getServerTime() + (this.max_energy - this.energy) * Utils.decodeNumber(Define.ENERGY_AUTO_INCREASE_TIME);
    }
  }
});