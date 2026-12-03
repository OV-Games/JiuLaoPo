var $z1BattleCamera = require("BattleCamera");
var $z1Timer = require("Timer");
var o = cc.Enum({
  BATTLE: 1,
  BAG: 2,
  OVER: 3
});
cc.Class({
  extends: cc.Component,
  stageConfig: null,
  roomList: null,
  currRoomIndex: null,
  _state: null,
  pauseLock: null,
  isPause: null,
  params: null,
  _timescale: null,
  speedUpUnlocked: null,
  properties: {
    camera: $z1BattleCamera,
    timer: $z1Timer,
    state: {
      visible: false,
      get() {
        return this._state;
      }
    },
    timescale: {
      visible: false,
      get() {
        return this._timescale || 1;
      },
      set(t) {
        this._timescale = t;
        GlobalEvent.emit("BATTLE_TIMESCALE_CHANGE", t);
        this.isInBattle() && (cc.director.gameSpeed = this._timescale);
      }
    }
  },
  onLoad() {
    window.BattleMgr = this;
    this.pauseLock = 0;
    this.isPause = false;
    this.StageMgr = Utils.getRootModel("StageMgr");
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
    GlobalEvent.on("SAVE_BATTLE_DATA", this.saveData, this);
  },
  getBattleConfig() {
    var t = {};
    if (PlatformUtils.isWeb()) {
      t.videoRefreshTimesLimit = 99999;
    } else {
      t.videoRefreshTimesLimit = Define.BATTLE_SHOP_VIDEO_REFRESH_TIMES_LIMIT;
    }
    t.videoGridTimesLimit = Define.BATTLE_SHOP_VIDEO_GET_GRID_TIMES_LIMIT;
    t.videoCoinTimesLimit = Define.BATTLE_SHOP_VIDEO_GET_COIN_TIMES_LIMIT;
    t.defaultCoin = Define.BATTLE_DEFAULT_COIN;
    return t;
  },
  onStartBattle(t, e, i) {
    undefined === i && (i = {});
    this.stageType = t;
    this.stageIndex = e;
    this.stageConfig = this.getStageConfig(i);
    this.roomList = this.getStageRoomList();
    this.currRoomIndex = this.getRoomIndex(i);
    this.reviveTime = i.reviveTime || 0;
    this._timescale = i.timescale || 1;
    this.speedUpUnlocked = i.speedUpUnlocked || 0;
    this.params = {};
    this._state = o.BAG;
    var r = this.getBattleConfig(t);
    BattleField.init(this.stageConfig);
    BattleTcoMgr.init(i.tcoData);
    BattleCoinMgr.init(i.coinData, r.defaultCoin);
    BattleCardMgr.init(i.cardData);
    BattleShopMgr.init(i.shopData, r);
    TeamEnergyMgr.init(i.energyData);
    BattleAttackMgr.init(i.attackData);
    this.zoomBattleScene(1);
    this.gotoRoom(this.currRoomIndex);
    GlobalEvent.emit("ON_START_BATTLE");
    AudioMgr.playBGM("game_bgm_ready3");
  },
  getRoomIndex(t) {
    return t.currRoomIndex || 0;
  },
  getStageConfig() {
    return ConfigMgr.getStageConfig(this.stageType, this.stageIndex);
  },
  getStageRoomList() {
    return ConfigMgr.getStageRoomList(this.stageType, this.stageIndex);
  },
  isSpeedUpUnlocked() {
    return this.speedUpUnlocked > 0 || PlayerMgr.battle_speed_up_video_times >= Define.BATTLE_SPEED_UP_UNLOCK_TIMES;
  },
  getParam(t, e) {
    undefined === e && (e = 0);
    if (Utils.isNull(this.params[t])) {
      return e;
    } else {
      return this.params[t];
    }
  },
  setParam(t, e) {
    this.params[t] = e;
  },
  start() {
    GlobalEvent.emit("SCENE_READY");
  },
  getCameraOffset() {
    var t = this.camera.getOffset();
    return cc.v2(t.x * this.camera.getScale(), t.y);
  },
  getCameraScale() {
    return this.camera.getScale();
  },
  setCameraXByOffset(t) {
    this.camera.changeX(t);
  },
  moveCamera(t, e, i) {
    this.camera.moveBy(t, e, i);
  },
  shakeScreen(t) {
    this.camera.shake(t);
  },
  zoomBattleScene(t, e, i) {
    this.camera.setScale(t, e, i);
  },
  onRoomOver() {
    BattleCoinMgr.addCoin(RoomMgr.currRoomConfig.coin + this.getParam(Define.BATTLE_PARAM.extraCoinReward));
    GlobalEvent.emit("UPDATE_STAGE_RECORED", this.stageIndex, this.stageType, this.currRoomIndex + 1);
    GlobalEvent.emit("STAGE_WAVE_OVER", this.stageType, this.stageIndex, this.currRoomIndex, "success");
    if (this.hasNextRoom()) {
      this.showBattleClearFx();
    } else {
      this.onBattleOver();
    }
  },
  showBattleClearFx() {
    var t = this;
    BattleFxMgr.newBattleFx("battleTipClear", {
      removeCallback() {
        t.gotoNextRoom();
        t.gotoBag();
      }
    });
  },
  gotoBattle() {
    var t = this;
    var e = BattleCardMgr.getAllBagHeroCards();
    if (e.length <= 0) {
      UiTipMgr.showTip("至少上阵一个英雄！");
    } else {
      this.saveData();
      this._state = o.BATTLE;
      BattleCardMgr.removeAllShopCards();
      BattleShopMgr.updatePuaseBtn(true);
      HeroMgr.onStartBattle(e);
      RoomMgr.onStartBattle();
      TeamEnergyMgr.onStartBattle();
      for (var i = 0; i < e.length; i++) {
        var r = e[i];
        r.node.setGroup("hero");
        r.transformGridToGround();
        r.setGridGroup("hero");
      }
      this.zoomBattleScene(Define.CAMERA_MOVE_SCALE, Define.CAMERA_MOVE_TIME, function () {
        t.showBattleStartFx();
      });
      this.camera.moveBy(Define.CAMERA_MOVE_OFFSET_X, Define.CAMERA_MOVE_OFFSET_Y, Define.CAMERA_MOVE_TIME);
      cc.director.getCollisionManager().enabled = true;
      GlobalEvent.emit("SWITCH_BATTLE_MODE");
      cc.director.gameSpeed = this._timescale;
    }
  },
  showBattleStartFx() {
    BattleFxMgr.newBattleFx("battleTipStart", {
      removeCallback() {
        RoomMgr.startRoom();
      }
    });
  },
  gotoBag() {
    this._state = o.BAG;
    var t = BattleCardMgr.getAllBagHeroCards();
    MonsterMgr.killAllMonster();
    HeroMgr.onBattleEnd(t);
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      i.showGrid();
      i.transformGridToSelf();
    }
    BattleShopMgr.onStartNewWave();
    this.zoomBattleScene(1, Define.CAMERA_MOVE_TIME, function () {
      BattleCardMgr.setAllHeroCardGroup("card");
      HeroMgr.recoverAllHero();
    });
    this.camera.moveBy(-Define.CAMERA_MOVE_OFFSET_X, -Define.CAMERA_MOVE_OFFSET_Y, Define.CAMERA_MOVE_TIME);
    cc.director.getCollisionManager().enabled = false;
    GlobalEvent.emit("SWITCH_BAG_MODE");
    AudioMgr.playBGM("game_bgm_ready3");
    cc.director.gameSpeed = 1;
  },
  isInBattle() {
    return this.state === o.BATTLE;
  },
  isInBag() {
    return this.state === o.BAG;
  },
  isOver() {
    return this._state === o.OVER;
  },
  hasNextRoom() {
    return this.currRoomIndex < this.roomList.length - 1;
  },
  gotoNextRoom() {
    return this.currRoomIndex < this.roomList.length - 1 && (this.currRoomIndex++, this.gotoRoom(this.currRoomIndex), true);
  },
  gotoRoom(t) {
    var e = this.roomList[t];
    RoomMgr.init(e);
    GlobalEvent.emit("ON_ROOM_INIT");
  },
  onBattleOver() {
    this._state = o.OVER;
    this.settleBattle(Define.BATTLE_RESULT.SUCCESS);
    GlobalEvent.emit("STAGE_PASS", this.stageIndex, this.stageType);
  },
  onBattleFail(t) {
    t = t || Define.BATTLE_RESULT.FAIL;
    this._state = o.OVER;
    this.settleBattle(t);
    GlobalEvent.emit("STAGE_WAVE_OVER", this.stageType, this.stageIndex, this.currRoomIndex, "fail");
  },
  addPauseLock() {
    this.pauseLock++;
    this.pauseLock > 0 && !this.isPause && this.pause();
  },
  releasePauseLock() {
    this.pauseLock--;
    this.pauseLock <= 0 && this.isPause && this.resume();
  },
  pause() {
    this.isPause = true;
    cc.director.gameSpeed = 1;
    this.timer.pauseTimer();
    AudioMgr.pauseAllEffects();
    GlobalEvent.emit("ON_BATTLE_PAUSE");
  },
  onHeroDead() {
    var t = this;
    this.is_waiting_revive || HeroMgr.isAllHeroDead() && (this.reviveTime < (Define.REVIVE_TIME[this.stageType] || 0) ? (this.is_waiting_revive = true, BattleMgr.addPauseLock(), UiMgr.openPanel("BattleRevivePanel", {
      callback: {
        success() {
          BattleMgr.releasePauseLock();
          RoomMgr.stopRoom();
          MonsterMgr.removeAllMonster();
          BattleCoinMgr.addCoin(Define.REVIVE_ADD_COIN);
          TeamEnergyMgr.addEnergy(Define.BATTLE_TEAM_ENERGY_MAX);
          t.gotoBag();
          t.reviveTime++;
          t.is_waiting_revive = false;
        },
        fail() {
          BattleMgr.releasePauseLock();
          t.onBattleFail();
          t.is_waiting_revive = false;
        }
      }
    })) : this.onBattleFail());
  },
  onTcoOver() {},
  quitBattle() {
    this.onBattleFail(Define.BATTLE_RESULT.SURRENDER);
  },
  settleBattle(t) {
    this.timescale = 1;
    cc.director.gameSpeed = 1;
    cc.director.getCollisionManager().enabled = false;
    this.StageMgr.clearStageTempData();
    var e = this.currRoomIndex;
    if (t !== Define.BATTLE_RESULT.SUCCESS) {
      e--;
      GlobalEvent.emit("STAGE_FAIL", this.stageType, this.stageIndex);
    }
    var i = [];
    if (t != Define.BATTLE_RESULT.SURRENDER) {
      var r = StageMgr.getStageDropList(this.stageType, this.stageIndex, e, this.getParam(Define.BATTLE_PARAM.settleRewardMulti));
      r && (i = ItemMgr.addItems(r));
    }
    this.showSettlePanel(t, i);
  },
  showSettlePanel(t, e) {
    var i = this;
    UiMgr.openPanel("BattleSettlePanel", {
      confirmCallback() {
        i.backToMainScene();
      },
      battleResult: t,
      itemList: e
    });
  },
  backToMainScene() {
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.SCENE_NAME.MAIN, "main", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
    }.bind(this));
  },
  resume() {
    this.isPause = false;
    cc.director.gameSpeed = this._timescale;
    this.timer.resumeTimer();
    AudioMgr.resumeAllEffects();
    GlobalEvent.emit("ON_BATTLE_RESUME");
  },
  getSaveData() {
    var t = {};
    t.stageType = this.stageType;
    t.stageIndex = this.stageIndex;
    t.currRoomIndex = this.currRoomIndex;
    t.reviveTime = this.reviveTime;
    t.timescale = this.timescale;
    t.speedUpUnlocked = this.speedUpUnlocked;
    t.tcoData = BattleTcoMgr.getSaveData();
    t.coinData = BattleCoinMgr.getSaveData();
    t.shopData = BattleShopMgr.getSaveData();
    t.cardData = BattleCardMgr.getSaveData();
    t.energyData = TeamEnergyMgr.getSaveData();
    t.attackData = BattleAttackMgr.getSaveData();
    return t;
  },
  saveData() {
    if (GuideMgr.isGuideBattleOver()) {
      var t = this.getSaveData();
      this.StageMgr.setStageTempData(JSON.stringify(t));
    }
  },
  isSubBattle() {
    return false;
  },
  onDestroy() {
    window.BattleMgr = null;
    GlobalEvent.targetOff(this);
  },
  getValueByStageType(t) {
    return t[this.stageType] || t.main;
  }
});