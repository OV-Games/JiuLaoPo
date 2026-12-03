var $z1BattleMgr$$1 = require("BattleMgr");
cc.Class({
  extends: $z1BattleMgr$$1,
  properties: {},
  hasNextRoom() {
    return true;
  },
  gotoNextRoom() {
    this.currRoomIndex++;
    this.roomId = null;
    this.gotoRoom(this.currRoomIndex);
    return true;
  },
  getBattleConfig() {
    var t = {};
    t.videoRefreshTimesLimit = Define.ENDLESS_BATTLE_SHOP_VIDEO_REFRESH_TIMES_LIMIT;
    t.videoGridTimesLimit = Define.ENDLESS_BATTLE_SHOP_VIDEO_GET_GRID_TIMES_LIMIT;
    t.videoCoinTimesLimit = Define.ENDLESS_BATTLE_SHOP_VIDEO_GET_COIN_TIMES_LIMIT;
    t.defaultCoin = Define.ENDLESS_BATTLE_DEFAULT_COIN;
    return t;
  },
  onStartBattle(t, e, i) {
    undefined === i && (i = {});
    this.roomId = i.roomId;
    this._super(t, e, i);
  },
  gotoRoom(t) {
    Utils.isStringNull(this.roomId) && this.randomRoomId(t);
    RoomMgr.init(this.roomId);
    console.log("第" + (t + 1) + "波 当前进入房间：" + this.roomId + " 血量倍率：" + MonsterMgr.calculateMaxHp(1) + " 攻击倍率：" + MonsterMgr.calculateAttack(1));
    cc.log("血量倍率：" + MonsterMgr.calculateMaxHp(1) + " 攻击倍率：" + MonsterMgr.calculateAttack(1));
    GlobalEvent.emit("ON_ROOM_INIT");
  },
  getStageConfig(t) {
    this.mapIndex = t.mapIndex || Utils.random(1, 5);
    var e = ConfigMgr.getStageConfig(this.stageType, this.stageIndex);
    e.battleBg = "ui_ad_b_s_" + this.mapIndex;
    return e;
  },
  getRoomGroup(t) {
    var e = 0;
    for (var i = Define.ENELESS_ROOM_GROUP.length - 1; i >= 0; i--) {
      var r = Define.ENELESS_ROOM_GROUP[i];
      if (!(t < r.start)) {
        var o = r.index;
        var n = t - r.start;
        e = o += Math.floor(n / r.interval);
        break;
      }
    }
    if (e < Define.ENDLESS_MAX_GROUP) {
      return e;
    } else {
      return (e - Define.ENDLESS_MAX_GROUP) % (Define.ENDLESS_MAX_GROUP - Define.ENDLESS_CIRCULATE_START_GROUP) + Define.ENDLESS_CIRCULATE_START_GROUP;
    }
  },
  randomRoomId(t) {
    var e = (t + 1) % 5 == 0;
    var i = this.getRoomGroup(t);
    var r = ConfigMgr.getEndlessRoomList(e ? Define.ROOM_TYPE.BOSS : Define.ROOM_TYPE.NORMAL)[i];
    var o = Utils.random(0, r.length - 1);
    this.roomId = r[o];
  },
  onBattleOver() {
    this._super();
    this.StageMgr.setEndlessRecord(this.currRoomIndex);
  },
  onBattleFail(t) {
    this._super(t);
    this.StageMgr.setEndlessRecord(this.currRoomIndex);
  },
  getSaveData() {
    var t = this._super();
    t.roomId = this.roomId;
    t.mapIndex = this.mapIndex;
    return t;
  },
  settleBattle(t) {
    this.timescale = 1;
    cc.director.gameSpeed = 1;
    cc.director.getCollisionManager().enabled = false;
    this.StageMgr.clearStageTempData();
    this.currRoomIndex;
    Define.BATTLE_RESULT.SUCCESS;
    var e = [];
    if (1 != StageMgr.getEndlessRewardRecord() && t != Define.BATTLE_RESULT.SURRENDER) {
      var i = StageMgr.getEndlessReward();
      i && (e = ItemMgr.addItems(i));
      StageMgr.setEndlessRewardRecord();
    }
    this.showSettlePanel(t, e);
  }
});