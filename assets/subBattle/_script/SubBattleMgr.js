var $z1Timer = require("Timer");
var n = cc.Enum({
  INIT: 1,
  BATTLE: 2,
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
  hero: null,
  properties: {
    timer: $z1Timer,
    state: {
      visible: false,
      get() {
        return this._state;
      }
    },
    monsterRoot: cc.Node,
    hpBarLayer: cc.Node
  },
  onLoad() {
    window.BattleMgr = this;
    this._state = n.INIT;
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
  },
  onStartBattle(t, e, i) {
    undefined === i && (i = {});
    this.stageType = t;
    this.stageIndex = e;
    this.stageConfig = ConfigMgr.getStageConfig(t, e);
    this.roomList = [t + e];
    this.currRoomIndex = i.currRoomIndex || 0;
    this.params = {};
    this.timescale = 1;
    window.BattleTcoMgr && BattleTcoMgr.init();
    this._state = n.BATTLE;
    this.gotoRoom(this.currRoomIndex);
    HeroMgr.onStartBattle();
    GlobalEvent.emit("ON_START_BATTLE");
    this.showBattleStartFx();
    cc.director.getCollisionManager().enabled = true;
  },
  isSubBattle() {
    return true;
  },
  getHero() {
    return HeroMgr.getHero(0);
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
  onRoomOver() {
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
      }
    });
  },
  showBattleStartFx() {
    RoomMgr.readyRoom();
    BattleFxMgr.newBattleFx("battleTipStart", {
      removeCallback() {
        RoomMgr.startRoom();
      }
    });
  },
  isInBattle() {
    return this.state === n.BATTLE;
  },
  isOver() {
    return this._state === n.OVER;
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
    RoomMgr.onStartBattle();
    GlobalEvent.emit("ON_ROOM_INIT");
  },
  onBattleOver() {
    if (!this.isOver()) {
      this._state = n.OVER;
      this.settleBattle(Define.BATTLE_RESULT.SUCCESS);
      GlobalEvent.emit("STAGE_PASS", this.stageIndex, this.stageType);
    }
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
    this.timer.pauseTimer();
    AudioMgr.pauseAllEffects();
    GlobalEvent.emit("ON_BATTLE_PAUSE");
  },
  onHeroDead(t) {
    if (!this.isOver()) {
      if (HeroMgr.isAllHeroDead()) {
        this._state = n.OVER;
        this.settleBattle(Define.BATTLE_RESULT.FAIL);
      } else {
        HeroMgr.onHeroDead(t);
      }
    }
  },
  quitBattle() {
    if (!this.isOver()) {
      this._state = n.OVER;
      this.settleBattle(Define.BATTLE_RESULT.SURRENDER);
    }
  },
  settleBattle(t) {
    cc.director.getCollisionManager().enabled = false;
    var e = [];
    if (t == Define.BATTLE_RESULT.SUCCESS) {
      var i = StageMgr.getSubBattleReward();
      i && (e = ItemMgr.addItems(i));
    }
    this.showSettlePanel(t, e);
  },
  showSettlePanel(t, e) {
    var i = this;
    UiMgr.openPanel("BattleSettlePanel", {
      confirmCallback() {
        if (!PlatformUtils.isSubBattleDuringCheck() || DataMgr.getServerConfig("feedback", 0)) {
          if (GuideMgr.isGuideBattleOver()) {
            i.backToMainScene();
          } else {
            i.gotoGuideBattle();
          }
        } else {
          i.restartBattle();
        }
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
  gotoGuideBattle() {
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.SCENE_NAME.BATTLE, "battle", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.MAIN, 1);
    }.bind(this));
  },
  resume() {
    this.isPause = false;
    this.timer.resumeTimer();
    AudioMgr.resumeAllEffects();
    GlobalEvent.emit("ON_BATTLE_RESUME");
  },
  restartBattle() {
    this._state = n.OVER;
    MonsterMgr.removeAllMonster();
    PropertyBoardMgr.removeAll();
    this.onStartBattle(this.stageType, this.stageIndex);
  },
  onTcoOver() {},
  onDestroy() {
    window.BattleMgr = null;
    GlobalEvent.targetOff(this);
  }
});