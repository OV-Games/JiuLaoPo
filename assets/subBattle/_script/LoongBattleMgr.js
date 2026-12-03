var $z1Timer = require("Timer");
var n = cc.Enum({
  INIT: 1,
  BATTLE: 2,
  OVER: 3
});
var o = cc.Enum({
  Horizontal: 0,
  Vertical: 1,
  Mix: 2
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
    cameraNode: cc.Node,
    timer: $z1Timer,
    state: {
      visible: false,
      get() {
        return this._state;
      }
    }
  },
  onLoad() {
    window.BattleMgr = this;
    this.camera = this.cameraNode.getComponent("BattleCamera");
    this._state = n.INIT;
    this.LoongSpeed = [];
    this.LoongTimeScale = [];
    this.waitChangeList = {};
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
    GlobalEvent.on("GRAGON_NODE_REMOVE", this.onLoongNodeRemove, this);
  },
  updatePathNodes(t) {
    switch (t) {
      case "loong1":
        this.generateLoopPath_1();
        break;
      case "loong2":
        this.generateDoubleLoopPath();
        break;
      case "chong1":
        this.generateLoopPathFromRight();
        break;
      case "loong0":
      case "chong0":
      case "loong999":
      default:
        this.generateLoopPathFromLeft();
    }
  },
  generateLoopPathFromLeft() {
    this.pathPoints = [];
    var t = LoongPathNodesGenerator.GenerateLoopPath(Define.LOONG_BATTLE_START_X, Define.LOONG_BATTLE_CREATE_Y, Define.SUB_BATTLE_MIN_X, Define.SUB_BATTLE_MAX_X, Define.LOONG_BATTLE_MIN_Y, 1);
    this.pathDiretions = [o.Horizontal];
    this.pathPoints.push(t);
  },
  generateLoopPathFromRight() {
    this.pathPoints = [];
    var t = LoongPathNodesGenerator.GenerateLoopPath(810, Define.LOONG_BATTLE_CREATE_Y, Define.SUB_BATTLE_MIN_X, Define.SUB_BATTLE_MAX_X, Define.LOONG_BATTLE_MIN_Y, -1);
    this.pathDiretions = [o.Horizontal];
    this.pathPoints.push(t);
  },
  generateDoubleLoopPath() {
    this.pathPoints = LoongPathNodesGenerator.GenerateDoubleLoopPath_1(Define.LOONG_BATTLE_CREATE_X, Define.LOONG_BATTLE_CREATE_Y, Define.SUB_BATTLE_MIN_X, Define.SUB_BATTLE_MAX_X, Define.LOONG_BATTLE_MIN_Y, Define.LOONG_BATTLE_CREATE_Y);
    this.pathDiretions = [o.Vertical, o.Horizontal, o.Vertical];
  },
  generateLoopPath_1() {
    this.pathPoints = LoongPathNodesGenerator.GenerateLoopPath_1(370, 1150, 100, 380, Define.SUB_BATTLE_MIN_X, Define.SUB_BATTLE_MAX_X, Define.LOONG_BATTLE_MIN_Y);
    this.pathDiretions = [o.Mix];
  },
  generatePathByPoints() {
    this.pathPoints = LoongPathNodesGenerator.GenerateDetailPathByPoints([{
      x: 0,
      y: 1450
    }, {
      x: 700,
      y: 1450
    }, {
      x: 700,
      y: 1050
    }, {
      x: 0,
      y: 1050
    }, {
      x: 0,
      y: 700
    }, {
      x: 700,
      y: 700
    }, {
      x: 360,
      y: 0
    }]);
    this.pathDiretions = [o.Mix];
  },
  getTotalPathLength() {
    return this.totalLength;
  },
  getPathNodes(t) {
    return this.pathPoints[t];
  },
  getPathDiretion(t) {
    return this.pathDiretions[t];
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
    this._state = n.BATTLE;
    this.updatePathNodes(t + e);
    this.gotoRoom(this.currRoomIndex);
    HeroMgr.onStartBattle();
    GlobalEvent.emit("ON_START_BATTLE");
    this.showBattleStartFx();
    cc.director.getCollisionManager().enabled = true;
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
    this._state = n.OVER;
    this.settleBattle(Define.BATTLE_RESULT.SUCCESS);
    GlobalEvent.emit("STAGE_PASS", this.stageIndex, this.stageType);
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
    if (this._state != n.OVER) {
      if (HeroMgr.isAllHeroDead()) {
        this._state = n.OVER;
        this.settleBattle(Define.BATTLE_RESULT.FAIL);
      } else {
        HeroMgr.onHeroDead(t);
      }
    }
  },
  quitBattle() {
    this._state = n.OVER;
    this.settleBattle(Define.BATTLE_RESULT.SURRENDER);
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
    var n = {
      confirmCallback() {
        if (GuideMgr.isGuideBattleOver()) {
          i.backToMainScene();
        } else {
          i.gotoGuideBattle();
        }
      },
      battleResult: t,
      itemList: e,
      failTip: this.stageType + "_fail"
    };
    this.insertFailUICallback(n);
    UiMgr.openPanel("BattleSettlePanel", n);
  },
  insertFailUICallback(t) {
    var e = Define.LOONG_SETTLE_ICON.defaultValue;
    var i = Define.LOONG_SETTLE_ICON[this.stageType];
    if (Utils.isNull(i)) {
      t.failIcon = e;
    } else if (Array.isArray(i)) {
      var n = i[this.stageIndex] || e;
      t.failIcon = n;
    } else {
      t.failIcon = i;
    }
  },
  gotoGuideBattle() {
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.SCENE_NAME.BATTLE, "battle", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.MAIN, 1);
    }.bind(this));
  },
  backToMainScene() {
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.SCENE_NAME.MAIN, "main", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
    }.bind(this));
  },
  resume() {
    this.isPause = false;
    this.timer.resumeTimer();
    AudioMgr.resumeAllEffects();
    GlobalEvent.emit("ON_BATTLE_RESUME");
  },
  onTcoOver() {},
  onLoongNodeRemove(t, e, i) {
    this.shakeScreen(5);
    if (!(e <= 0)) {
      var n = MonsterMgr.loongRoot[t].children;
      for (var o = e; o < n.length; o++) {
        n[o].getComponent("LoongNode").setDirection(i);
      }
    }
  },
  update(t) {
    if (!this.isPause && this.isInBattle()) {
      t = Math.min(.05, t);
      this.addLoongSpeed(t);
      this.updateLoongPosition(t);
    }
  },
  setLoongSpeed(t, e, i) {
    if (this.LoongSpeed[t]) {
      i = i || 10;
      var n = this.LoongSpeed[t];
      var o = Math.floor((e - n) / i);
      this.changeSpeed = true;
      this.waitChangeList[t] = {
        speed: e,
        changeSpeed: o
      };
    } else {
      this.LoongTimeScale[t] = 1;
      this.LoongSpeed[t] = e;
    }
  },
  addLoongSpeed(t) {
    if (this.changeSpeed) {
      for (var e in this.waitChangeList) {
        var i = parseInt(e);
        var n = this.waitChangeList[e];
        var o = t * n.changeSpeed;
        var s = n.speed - this.LoongSpeed[i];
        o = n.changeSpeed > 0 ? Math.min(s, o) : Math.max(s, o);
        this._addLoongSpeed(i, o);
        this.LoongSpeed[i] == n.speed && delete this.waitChangeList[e];
      }
      Object.keys(this.waitChangeList).length <= 0 && (this.changeSpeed = false);
    }
  },
  _addLoongSpeed(t, e) {
    var i = this.LoongSpeed[t];
    var n = i + e;
    var o = n / i;
    this.LoongSpeed[t] = n;
    this.LoongTimeScale[t] *= o;
  },
  getLoongSpeed(t) {
    return this.LoongSpeed[t] || Define.DRAGON_SPEED;
  },
  getLoongTimeScale(t) {
    return this.LoongTimeScale[t] || 1;
  },
  updateLoongPosition(t) {
    for (var e = 0; e < MonsterMgr.loongRoot.length; e++) {
      var i = MonsterMgr.loongRoot[e].children;
      if (!(i.length <= 0)) {
        var n = undefined;
        for (var o = 0; o < i.length - 1; o++) {
          var s = i[o].getComponent("LoongNode");
          if (s.direction < 0) {
            var r = s.distanceNeedMove;
            if (r <= 0) {
              s.resetDirection();
            } else if (s.checkCanBack(n)) {
              r = (r = n && n.pathIndex > 0 && 2 * (s.pathIndex - n.pathIndex)) && r > 0 ? r : Define.DRAGON_BACK_SPEED * t;
              s.MoveToBack(t, r);
              n = s;
              continue;
            }
          }
          s.MoveToForward(t);
          n = s;
        }
        var a = i[i.length - 1].getComponent("LoongHead");
        a && a.updatePosition(t);
      }
    }
  },
  shakeScreen(t) {
    this.camera.shake(t);
  },
  getHero() {
    return HeroMgr.getHero(0);
  },
  onDestroy() {
    window.BattleMgr = null;
    GlobalEvent.targetOff(this);
  }
});