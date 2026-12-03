var $z1Timer = require("Timer");
var n = cc.Enum({
  INIT: 1,
  BATTLE: 2,
  OVER: 3
});
var $z1TunnelCannon = require("TunnelCannon");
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
  roomObj: null,
  properties: {
    timer: $z1Timer,
    state: {
      visible: false,
      get() {
        return this._state;
      }
    },
    heroId: "matchhero_1",
    heroNode: cc.Node,
    cannon: $z1TunnelCannon
  },
  onLoad() {
    window.BattleMgr = this;
    this._state = n.INIT;
    this.pauseLock = 0;
    this.isPause = false;
    this.hero = this.heroNode.getComponent("Hero");
    this.heroAI = this.heroNode.getComponent("TunnelHeroAI");
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
  },
  getHeroProperties(t) {
    var e = {};
    e.maxHp = t.maxHp+1;
    e.attack = t.attack;
    e.defence = t.defence;
    e.repel = t.repel;
    e.penetrate = t.penetrate;
    e.speed = t.speed;
    e.bullet = t.bullet;
    e.bulletCount = t.bulletCount;
    e.scatterAngle = t.scatterAngle;
    e.attackInterval = t.attackInterval;
    e.attackSpeed = 100;
    console.log("e.maxHp++++++++++"+e.maxHp);
    return e;
  },
  getHeroData(t) {
    var e = ConfigMgr.getCharacterConfig(t);
    if (!e) {
      return null;
    }
    var i = {};
    i.entityType = Define.ENTITY_TYPE.SUB_HERO;
    i.templateId = t;
    i.buffList = [];
    i.properties = this.getHeroProperties(e);
    return i;
  },
  onStartBattle(t, e, i) {
    undefined === i && (i = {});
    this.stageType = t;
    this.stageIndex = e;
    this.stageConfig = ConfigMgr.getStageConfig(t, e);
    this.initRoomList(e);
    this.loadRoomPrefab(e);
    this.cannon.init();
    this.currRoomIndex = i.currRoomIndex || 0;
    this.params = {};
    this.timescale = 1;
    this._state = n.BATTLE;
    var o = this.heroId;
    var s = this.getHeroData(o);
    this.hero.init(s, ConfigMgr.getCharacterConfig(o));
    this.hero.onUse();
    this.gotoRoom(this.currRoomIndex);
    GlobalEvent.emit("ON_START_BATTLE");
    cc.director.getCollisionManager().enabled = true;
    RoomMgr.startRoom();
  },
  initRoomList(t) {
    if (999 != t) {
      var e = 0;
      Utils.random(0, 100) > 5 && (e = Utils.random(1, 2));
      this.roomList = ["tunnel" + t + e];
    } else {
      this.roomList = ["tunnel999"];
    }
  },
  loadRoomPrefab(t) {
    var e = this;
    if (this.roomObj) {
      this.roomObj.destroy();
      this.roomObj = null;
    }
    var i = "tunnel/room/room" + t;
    AssetMgr.loadPrefab(Define.BUNDLE.SUB_BATTLE, i, function (t, i) {
      if (t) {
        console.error(t);
      } else {
        var n = cc.instantiate(i);
        n.parent = PhysicsMgr.node;
        e.roomObj = n;
      }
    });
  },
  getHero() {
    return this.hero;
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
    this.onBattleOver();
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
    cc.director.getCollisionManager().enabled = false;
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
    MonsterMgr.removeAllMonster();
    GlobalEvent.emit("CLEAR_BATTLE");
    this.onStartBattle(this.stageType, this.stageIndex);
  },
  onDestroy() {
    window.BattleMgr = null;
    GlobalEvent.targetOff(this);
  }
});