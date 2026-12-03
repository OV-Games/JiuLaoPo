var $z1Timer = require("Timer");
var n = cc.Enum({
  INIT: 1,
  BATTLE: 2,
  OVER: 3
});
cc.Class({
  extends: cc.Component,
  heroAI: null,
  stageConfig: null,
  roomList: null,
  currRoomIndex: null,
  _state: null,
  pauseLock: null,
  isPause: null,
  params: null,
  _timescale: null,
  hero: null,
  stoneDownCount: null,
  timeCountDown: null,
  properties: {
    timer: $z1Timer,
    state: {
      visible: false,
      get() {
        return this._state;
      }
    },
    stoneCount: 200,
    passStoneCount: 160,
    timeLimit: 60,
    timeCountDownLabel: cc.Label,
    stoneProgressBar: cc.ProgressBar,
    stoneCountLabel: cc.Label
  },
  onLoad() {
    window.BattleMgr = this;
    this._state = n.INIT;
    this.pauseLock = 0;
    this.isPause = false;
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
  },
  onStartBattle(t, e, i) {
    undefined === i && (i = {});
    this.stageType = t;
    this.stageIndex = e;
    this.currRoomIndex = i.currRoomIndex || 0;
    this.params = {};
    this.timescale = 1;
    this.stoneDownCount = 0;
    this.timeCountDown = this.timeLimit;
    this.updateStoneCount();
    this._state = n.BATTLE;
    Match3Mgr.onStartMatch3(e, this.stoneCount);
    GlobalEvent.emit("ON_START_BATTLE");
  },
  isSubBattle() {
    return true;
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
  isInBattle() {
    return this.state === n.BATTLE;
  },
  isOver() {
    return this._state === n.OVER;
  },
  update(t) {
    if (this.isInBattle() && !this.isPause) {
      this.timeCountDown -= t;
      if (this.timeCountDown <= 0) {
        this.timeCountDown = 0, this.onHeroDead();
      }
      this.updateCountDownTimerLabel();
    }
  },
  updateCountDownTimerLabel() {
    this.timeCountDownLabel.string = Utils.getTimerStr(Math.ceil(this.timeCountDown));
  },
  onStoneDropDown() {
    this.stoneDownCount++;
    this.updateStoneCount();
    this.stoneDownCount >= this.passStoneCount && this.onBattleOver();
  },
  updateStoneCount() {
    this.stoneProgressBar.progress = this.stoneDownCount / this.stoneCount;
    this.stoneCountLabel.string = this.stoneDownCount;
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
  onHeroDead() {
    if (!this.isOver()) {
      this._state = n.OVER;
      this.settleBattle(Define.BATTLE_RESULT.FAIL);
    }
  },
  quitBattle() {
    if (!this.isOver()) {
      this._state = n.OVER;
      this.settleBattle(Define.BATTLE_RESULT.SURRENDER);
    }
  },
  settleBattle(t) {
    var e = [];
    if (t == Define.BATTLE_RESULT.SUCCESS) {
      var i = StageMgr.getSubBattleReward(this.stageType);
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
      restartCallback() {
        i.restartBattle();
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
    PhysicsMgr.clear();
    GlobalEvent.emit("CLEAR_BATTLE");
    this.onStartBattle(this.stageType, this.stageIndex);
  },
  onDestroy() {
    window.BattleMgr = null;
    GlobalEvent.targetOff(this);
  }
});