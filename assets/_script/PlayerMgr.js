var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  PlatformUtils: null,
  properties: {
    date_list: {
      visible: false,
      get() {
        return this.getDataByKey("date_list");
      }
    },
    redeem_list: {
      visible: false,
      get() {
        return this.getDataByKey("redeem_list", {});
      }
    },
    battle_speed_up_video_times: {
      visible: false,
      get() {
        return this.getIntData("battle_speed_up_video_times", 0);
      },
      set(t) {
        this.setIntData("battle_speed_up_video_times", t, true);
      }
    }
  },
  onLoad() {
    this._super();
    this.moduleEncodeKey = 15;
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.on("PLAYER_DATA_LOADED", this.onPlayerDataLoaded);
  },
  initDataKey() {
    this._super();
    this.addDataKey("date_list");
    this.addDataKey("redeem_list");
  },
  initData() {
    this._super();
    var t = this.PlatformUtils.getDateNumber();
    this.setDataByKey("date_list", [t]);
    this.setDataByKey("redeem_list", {});
  },
  getEncodeKey(t) {
    return this.encodeKey + t + this.moduleEncodeKey;
  },
  getPlayDays() {
    return this.date_list.length;
  },
  onPlayerDataLoaded() {
    this.checkNewDay();
  },
  checkNewDay() {
    this.unschedule(this.checkNewDay);
    var t = this.PlatformUtils.getTodayLeftTime() + 1;
    var e = (t / 3600).toFixed(1);
    console.log("距離每日重置還剩" + e + "小時");
    this.scheduleOnce(this.checkNewDay, t);
    var i = this.PlatformUtils.getDateNumber();
    if (!(this.date_list[this.date_list.length - 1] >= i)) {
      this.date_list.push(i);
      this.play_days = this.date_list.length;
      this.save();
      this.emit("DAILY_RESET", this.date_list.length);
      console.log("每日重置成功！");
    }
  },
  isRedeemCodeRewarded(t) {
    return this.redeem_list[t];
  },
  checkRedeemCode(t, e) {
    var i = this;
    if (this.isRedeemCodeRewarded(t)) {
      e && e("已经使用过该兑换码");
    } else {
      var n = {
        pj: "sg2",
        pt: DataMgr.platform,
        code: t
      };
      PlatformUtils.sendXhrPost("https://mini.fattoy.cn:8087/rdc", 10, n, function (n) {
        var r = Utils.base642json(n);
        if (1 == r.r) {
          var o = r.c.split("|");
          var a = o[0];
          var s = Utils.parseIntParams(o[1]);
          var c = i.onCodeRedeem(t, [{
            id: a,
            quantity: s,
            params: o[2]
          }]);
          e && e(null, c);
        } else {
          e && e("无效兑换码");
        }
      }, function () {
        console.log("load server config failed");
        e && e("网络错误，请稍后重试！");
      });
    }
  },
  onCodeRedeem(t, e) {
    this.redeem_list[t] = 1;
    this.save();
    return ItemMgr.addItems(e);
  }
});