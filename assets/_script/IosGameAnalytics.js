var $z1GameAnalytics = require("GameAnalytics");
var n = {
  sub: "守中路",
  boss: "守边路",
  loong: "打地龙",
  hun: "保野区",
  match3: "运弹药",
  stone: "救妹纸",
  tunnel: "地下城",
  bridge: "打两路",
  hopper: "寻龙诀",
  chong: "寻龙诀2"
};
var r = ["打地龙第1关", "打地龙第2关", "打地龙第3关", "打地龙第4关"];
cc.Class({
  extends: $z1GameAnalytics,
  properties: {},
  start() {
    GlobalEvent.on("WATCH_VIDEO_SUCCESS", this.onVideoAdSuccess, this);
    GlobalEvent.on("STAGE_WAVE_OVER", this.onStageWaveOver, this);
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
    GlobalEvent.on("CURR_STAGE_CHANGED", this.onCurrStageChanged, this);
    GlobalEvent.on("UPDATE_ENDLESS_RECORD", this.onEndlessRecordUpdate, this);
    GlobalEvent.on("UPDATE_ECONOMIC_coin", this.onCoinUpdata, this);
    GlobalEvent.on("UPDATE_ECONOMIC_gem", this.onGemUpdate, this);
    GlobalEvent.on("UPDATE_ECONOMIC_ad_ticket", this.onAdTicketUpdate, this);
    GlobalEvent.on("CARD_LIST_UPDATED", this.onCardListUpdate, this);
    GlobalEvent.on("CARD_UPGRADE", this.onCardLevelUpdate, this);
    this.setUserStringAttribute("user_version_id", PlatformUtils.getGameVersion());
  },
  onStageWaveOver(t, e, i, n) {
    if (t == Define.STAGE_TYPE.MAIN) {
      var r = {
        level_id: e + "-" + (i + 1),
        level_result: n
      };
      this.logEvent("Level", r);
    }
  },
  onStartBattle(t, e) {
    var i = n[t];
    if (i) {
      t == Define.STAGE_TYPE.LOONG && (i = r[e]);
      this.logEvent("Activity", {
        activity_name: i
      });
    }
  },
  onVideoAdSuccess(t) {
    this.logEvent("RAdshow", {
      rv_scene: t
    });
  },
  onCurrStageChanged(t) {
    this.setUserStringAttribute("user_last_level", "" + t);
  },
  onEndlessRecordUpdate(t) {
    this.setUserStringAttribute("user_last_Endless", "" + t);
  },
  onCoinUpdata(t) {
    this.setUserNumberAttribute("user_last_coins", t);
  },
  onGemUpdate(t) {
    this.setUserNumberAttribute("user_last_diamonds", t);
  },
  onAdTicketUpdate(t) {
    this.setUserNumberAttribute("user_last_adcoupons", t);
  },
  onCardListUpdate(t) {
    this.setUserStringAttribute("user_last_teamunlock", JSON.stringify(t));
  },
  onCardLevelUpdate() {
    var t = CardMgr.getCardLevelList();
    this.setUserStringAttribute("user_last_teamlevel", JSON.stringify(t));
  },
  logEvent(t, e) {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "logEvent:withData:", t, JSON.stringify(e));
  },
  setUserStringAttribute(t, e) {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "setUserStringAttribute:withValue:", t, e);
  },
  setUserNumberAttribute(t, e) {
    jsb.reflection.callStaticMethod("FattoyPlatforms", "setUserNumberAttribute:withValue:", t, e);
  }
});