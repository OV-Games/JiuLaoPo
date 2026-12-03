var $z1RoomEventExecutor = require("RoomEventExecutor");
var $z1EventTimeLineBase = require("EventTimeLineBase");
var o = cc.Enum({
  BATTLE: 1,
  BAG: 2,
  OVER: 3
});
cc.Class({
  extends: cc.Component,
  roomId: null,
  currRoomConfig: null,
  roomState: null,
  monsterMaxCount: null,
  properties: {
    eventTimeLine: $z1EventTimeLineBase,
    roomEventExecutor: $z1RoomEventExecutor
  },
  onLoad() {
    window.RoomMgr = this;
    GlobalEvent.on("MONSTER_OVER", this.onMonsterDead, this);
  },
  init(t) {
    this.roomId = t;
    this.currRoomConfig = this.getRoomConfig(t);
    this.monsterMaxCount = {};
    var e = this.currRoomConfig.timeLineEvents;
    if (!e) {
      e = this.parseTimeLineEvents(this.currRoomConfig.timeLine);
      this.currRoomConfig.timeLineEvents = e;
    }
    this.eventTimeLine.init(this.roomEventExecutor, e, this.onTimeLineOver.bind(this));
    this.roomState = o.BAG;
  },
  getRoomConfig(t) {
    return ConfigMgr.getRoomConfig(t);
  },
  getCurrRoomConfig() {
    return this.currRoomConfig;
  },
  getMonsterMaxCount(t) {
    return this.monsterMaxCount[t] || 0;
  },
  checkMonsterMaxCount(t, e) {
    e >= this.getMonsterMaxCount(t) && (this.monsterMaxCount[t] = e);
  },
  onStartBattle() {
    AudioMgr.playBGM(this.currRoomConfig.bgm);
  },
  readyRoom() {
    this.eventTimeLine.startReadyTimeLine();
  },
  startRoom() {
    this.eventTimeLine.startTimeLine();
    this.roomState = o.BATTLE;
    MonsterMgr.setMonsterMaxCount(this.monsterMaxCount);
    GlobalEvent.emit("ON_ROOM_START");
  },
  parseTimeLineEvents(t) {
    var e = [];
    var i = 0;
    var r = t.split("|");
    for (var o = 0; o < r.length; o++) {
      var n = r[o].split(";");
      if (n[0].startsWith("add")) {
        i = this.parseAdditiveFrame(i, n, e);
      } else if ("ready" != n[0]) {
        var a = parseFloat(n[0]);
        if (null == a || null == a) {
          console.error("parseTimeLineEvents config error: frame is not integer");
          break;
        }
        i = this.parseFloatFrame(a, i, n, e);
      } else {
        i = this.parseReadyFrame(i, n, e);
      }
    }
    e.sort(function (t, e) {
      return t.frame - e.frame;
    });
    var s = e[e.length - 1].frame;
    e.push({
      frame: s + 1,
      func: "onMonsterWaveOver",
      params: []
    });
    return e;
  },
  parseReadyFrame(t, e, i) {
    var r = e[1];
    this.parseFunc(-1, r, e, i);
    return t;
  },
  parseAdditiveFrame(t, e, i) {
    var r = e[0].split(":");
    var o = parseFloat(r[1]);
    if (null == o || null == o) {
      console.error("parseTimeLineEvents config error: frame is not integer");
      return t;
    }
    var n = i[i.length - 1];
    var a = n && (n.endFrame || n.frame) || 0;
    if (o < 0) {
      o = a + .1;
    } else {
      t = o = a + o;
    }
    var s = e[1];
    if (Utils.isStringNull(s) || "0" === s) {
      return t;
    } else {
      return this.parseFunc(o, s, e, i), t;
    }
  },
  parseFloatFrame(t, e, i, r) {
    if (-1 == t) {
      t = e + .1;
    } else {
      "+" == i[0].slice(0, 1) && (t = e + t);
      e = t;
    }
    var o = i[1];
    if (Utils.isStringNull(o) || "0" === o) {
      return e;
    } else {
      return this.parseFunc(t, o, i, r), e;
    }
  },
  parseFunc(t, e, i, r) {
    switch (e) {
      case "regularMonster":
        this.parseRegularMonster(t, i, r);
        break;
      case "matchRegularMonster":
        this.parseMatchRegularMonster(t, i, r);
        break;
      case "lineMonster":
        this.parseLineMonster(t, i, r);
        break;
      case "subLineMonster":
        this.parseSubLineMonster(t, i, r);
        break;
      case "subRectMonster":
        this.parseSubRectMonster(t, i, r);
        break;
      case "subTriangleMonster":
        this.parseSubTriangleMonster(t, i, r);
        break;
      case "subLoong":
        this.parseSubLoongNode(t, i, r);
        break;
      case "loongHead":
        this.parseLoongHead(t, i, r);
        break;
      case "subSpecialMonster":
        this.parseSpecialMonster(t, i, r);
        break;
      case "subRegularSpecialMonster":
        this.parseRegularSpecialMonster(t, i, r);
        break;
      default:
        var o = [];
        for (var n = 2; n < i.length; n++) {
          var a = i[n];
          o.push(a);
        }
        var s = r[r.length - 1];
        var c = s && (s.endFrame || s.frame || t);
        c = Math.max(t, c);
        r.push({
          frame: t,
          endFrame: c,
          func: e,
          params: o
        });
    }
  },
  getMonsterId(t) {
    var e = ConfigMgr.getMonsterPoolConfig(t);
    if (!e) {
      return t;
    }
    var i = e.monster;
    var r = i.split(";");
    r.length > 1 && (i = r[Utils.random(0, r.length - 1)]);
    return i;
  },
  parseRegularMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseFloat(e[4]) || 10;
    var a = parseInt(e[5]) || Define.MONSTER_START_MIN_Y;
    var s = parseInt(e[6]) || Define.MONSTER_START_MAX_Y;
    a = Math.max(a, Define.MONSTER_START_MIN_Y);
    s = Math.min(s, Define.MONSTER_START_MAX_Y);
    var c = parseInt(e[7]) || Define.MONSTER_START_MIN_X;
    var h = parseInt(e[8]) || Define.MONSTER_START_MAX_X;
    c = Math.max(c, Define.MONSTER_START_MIN_X);
    h = Math.min(h, Define.MONSTER_START_MAX_X);
    var l = e[9];
    for (var d = 0; d < o; d++) {
      var u = t + d * n;
      var f = Utils.random(a, s);
      var g = Utils.random(c, h);
      i.push({
        frame: u,
        func: "newMonster",
        params: [r, f, g, l]
      });
    }
  },
  parseMatchRegularMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseFloat(e[4]) || 10;
    var a = parseInt(e[5]) || Define.MONSTER_START_MIN_Y;
    var s = parseInt(e[6]) || Define.MONSTER_START_MAX_Y;
    a = Math.max(a, Define.MONSTER_START_MIN_Y);
    s = Math.min(s, Define.MONSTER_START_MAX_Y);
    var c = parseInt(e[7]) || Define.MATCH_MONSTER_START_MIN_X;
    var h = parseInt(e[8]) || Define.MATCH_MONSTER_START_MAX_X;
    c = Math.max(c, Define.MATCH_MONSTER_START_MIN_X);
    h = Math.min(h, Define.MATCH_MONSTER_START_MAX_X);
    var l = e[9];
    for (var d = 0; d < o; d++) {
      var u = t + d * n;
      var f = Utils.random(a, s);
      var g = Utils.random(c, h);
      i.push({
        frame: u,
        func: "newMonster",
        params: [r, f, g, l]
      });
    }
  },
  parseLineMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 2;
    o <= 1 && (o = 2);
    var n = parseInt(e[4]) || Define.MONSTER_START_MIN_Y;
    var a = parseInt(e[5]) || Define.MONSTER_START_MAX_Y;
    n = Math.max(n, Define.MONSTER_START_MIN_Y);
    var s = ((a = Math.min(a, Define.MONSTER_START_MAX_Y)) - n) / (o - 1);
    var c = parseInt(e[6]) || Define.MONSTER_START_MAX_X;
    var h = e[7];
    for (var l = 0; l < o; l++) {
      var d = n + l * s;
      i.push({
        frame: t,
        func: "newMonster",
        params: [r, d, c, h]
      });
    }
    this.checkMonsterMaxCount(r, o);
  },
  parseSubLineMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseFloat(e[4]);
    var a = parseInt(e[5]) || Define.SUB_BATTLE_MAX_Y;
    var s = parseInt(e[6]) || 360;
    if (1 != o) {
      var c = s - n * (o - 1) * .5;
      for (var h = 0; h < o; h++) {
        i.push({
          frame: t,
          func: "newMonster",
          params: [r, a, c]
        });
        c += n;
      }
      this.checkMonsterMaxCount(r, o);
    } else {
      var l = s;
      i.push({
        frame: t,
        func: "newMonster",
        params: [r, a, l]
      });
    }
  },
  parseSubRectMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseInt(e[4]) || 1;
    var a = parseInt(e[5]);
    var s = parseFloat(e[6]);
    var c = parseInt(e[7]) || Define.SUB_BATTLE_MAX_Y;
    var h = parseInt(e[8]) || 360;
    if (1 != o || 1 != n) {
      var l = a * (o - 1);
      for (var d = 0; d < n; d++) {
        var u = t + s * d;
        var f = h - .5 * l;
        for (var g = 0; g < o; g++) {
          i.push({
            frame: u,
            func: "newMonster",
            params: [r, c, f]
          });
          f += a;
        }
      }
      this.checkMonsterMaxCount(r, 1);
    } else {
      var p = h;
      i.push({
        frame: t,
        func: "newMonster",
        params: [r, c, p]
      });
    }
  },
  parseSpecialMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseInt(e[4]) || 1;
    var a = parseInt(e[5]);
    var s = parseFloat(e[6]);
    var c = parseInt(e[7]) || Define.SUB_BATTLE_MAX_Y;
    var h = parseInt(e[8]) || 360;
    var l = e[9];
    if (1 != o || 1 != n) {
      var d = a * (o - 1);
      for (var u = 0; u < n; u++) {
        var f = t + s * u;
        var g = h - .5 * d;
        for (var p = 0; p < o; p++) {
          i.push({
            frame: f,
            func: "newSpecialMonster",
            params: [r, c, g, l]
          });
          g += a;
        }
      }
      this.checkMonsterMaxCount(r, o);
    } else {
      var v = h;
      i.push({
        frame: t,
        func: "newSpecialMonster",
        params: [r, c, v, l]
      });
    }
  },
  parseRegularSpecialMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseInt(e[4]) || 1;
    var a = e[5];
    var s = parseFloat(e[6]);
    var c = parseInt(e[7]) || Define.SUB_MONSTER_START_Y;
    var h = parseInt(e[8]) || Define.SUB_MONSTER_START_MIN_X;
    var l = parseInt(e[9]) || Define.SUB_MONSTER_START_MAX_X;
    h = Math.max(h, Define.SUB_MONSTER_START_MIN_X);
    l = Math.min(l, Define.SUB_MONSTER_START_MAX_X);
    var d = e[10];
    for (var u = 0; u < n; u++) {
      var f = t + s * u;
      for (var g = 0; g < o; g++) {
        var p = Utils.random(h, l);
        i.push({
          frame: f,
          func: "newSpecialMonster",
          params: [r, c, p, a, d]
        });
      }
    }
    this.checkMonsterMaxCount(r, o);
  },
  parseSubTriangleMonster(t, e, i) {
    var r = this.getMonsterId(e[2]);
    var o = parseInt(e[3]) || 1;
    var n = parseInt(e[4]);
    var a = parseFloat(e[5]);
    var s = parseInt(e[6]) || Define.SUB_BATTLE_MAX_Y;
    var c = parseInt(e[7]) || 360;
    if (1 != o) {
      for (var h = 0; h < o; h++) {
        var l = c - n * h * .5;
        var d = t + a * h;
        for (var u = 0; u < h + 1; u++) {
          i.push({
            frame: d,
            func: "newMonster",
            params: [r, s, l]
          });
          l += n;
        }
      }
      this.checkMonsterMaxCount(r, o);
    } else {
      var f = c;
      i.push({
        frame: t,
        func: "newMonster",
        params: [r, s, f]
      });
    }
  },
  parseSubLoongNode() {},
  parseLoongHead() {},
  onTimeLineOver() {
    this.checkRoomOver();
  },
  onMonsterDead() {
    this.checkRoomOver();
  },
  checkRoomOver() {
    if (this.roomState === o.BATTLE && this.isRoomOver()) {
      this.roomState = o.OVER;
      MonsterMgr.onRoomOver();
      BattleMgr.onRoomOver();
    }
  },
  isRoomOver() {
    return this.eventTimeLine.isOver() && MonsterMgr.isMonsterClear();
  },
  stopRoom() {
    this.eventTimeLine.stopTimeLine();
    this.roomState = o.OVER;
  },
  onDestroy() {
    window.RoomMgr = null;
    GlobalEvent.targetOff(this);
  }
});