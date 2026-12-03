var $z1RoomMgr$$1 = require("RoomMgr");
cc.Enum({
  BATTLE: 1,
  BAG: 2,
  OVER: 3
});
cc.Class({
  extends: $z1RoomMgr$$1,
  properties: {},
  init(t) {
    this._super(t);
    var e = this.currRoomConfig.timeLineEvents;
    for (var i = 0; i < e.length; i++) {
      var r = e[i];
      this.roomEventExecutor.ChangeLoongCount(i, r.length - 1);
    }
  },
  parseTimeLineEvents(t) {
    var e = [];
    var i = t.split("|");
    for (var r = 0; r < i.length; r++) {
      var o = i[r].split(";");
      var n = o[1];
      Utils.isStringNull(n) || "0" === n || this.parseFunc(n, o, e);
    }
    this.combinationTimeLineEvents(e);
    return e;
  },
  combinationTimeLineEvents(t) {
    var e;
    var i = 0;
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      o.sort(function (t, e) {
        return t.frame - e.frame;
      });
      var n = o[o.length - 1];
      var a = n && n.endFrame || 0;
      if (a >= i) {
        i = a;
        e = o;
      }
    }
    e.push({
      frame: i + 1,
      func: "onMonsterWaveOver",
      params: []
    });
    return e;
  },
  parseEventFrame(t, e) {
    if (t.startsWith("add")) {
      return this.parseAdditiveFrame(t, e);
    }
    if ("ready" == t) {
      return -1;
    }
    var i = parseFloat(t);
    if (null != i && null != i) {
      return this.parseFloatFrame(i, t, e);
    }
    console.error("parseTimeLineEvents config error: frame is not integer");
  },
  parseAdditiveFrame(t, e) {
    t = t.split(":");
    var i = parseFloat(t[1]);
    if (null != i && null != i) {
      var r = e[e.length - 1];
      var o = r && (r.endFrame || r.frame) || 0;
      if (i < 0) {
        return o + .1;
      } else {
        return o + i;
      }
    }
    console.error("parseTimeLineEvents config error: frame is not integer");
  },
  parseFloatFrame(t, e, i) {
    var r = i[i.length - 1];
    var o = r && r.frame || 0;
    if (-1 == t) {
      t = o + .1;
    } else {
      "+" == e.slice(0, 1) && (t = o + t);
    }
    return t;
  },
  parseFunc(t, e, i) {
    switch (t) {
      case "subLoong":
        this.parseSubLoongNode(e, i);
        break;
      case "loongHead":
        this.parseLoongHead(e, i);
        break;
      default:
        this.parseDefaultEvent(t, e, i);
    }
  },
  parseDefaultEvent(t, e, i) {
    var r = this.getTimeLineEventsBtIndex(0, i);
    var o = this.parseEventFrame(e[0], r);
    if (null != o && null != o) {
      var n = [];
      for (var a = 2; a < e.length; a++) {
        var s = e[a];
        n.push(s);
      }
      var c = r[r.length - 1];
      var h = c && (c.endFrame || c.frame || o);
      r.push({
        frame: o,
        endFrame: h,
        func: t,
        params: n
      });
    } else {
      console.error("parseTimeLineEvents config error: frame is not integer");
    }
  },
  getTimeLineEventsBtIndex(t, e) {
    var i = e[t];
    if (!i) {
      i = [];
      e[t] = i;
    }
    return i;
  },
  parseSubLoongNode(t, e) {
    var i = this.getMonsterId(t[2]);
    var r = parseInt(t[3]) || 1;
    var o = parseInt(t[4]) || 1;
    var n = Define.LOONG_NODE_INTERVAL_X;
    var a = parseInt(t[5]) || Define.LOONG_NODE_MIN_COUNT;
    var s = parseInt(t[6]) || Define.LOONG_NODE_MAX_COUNT;
    var c = t[7];
    var h = parseInt(t[8]) || 0;
    var l = parseInt(t[9]) || Define.LOONG_BATTLE_CREATE_X;
    var d = parseInt(t[10]) || Define.LOONG_BATTLE_CREATE_Y;
    var u = parseInt(t[11]);
    var f = parseInt(t[12]);
    var g = t[13];
    var p = this.getTimeLineEventsBtIndex(h, e);
    var v = this.parseEventFrame(t[0], p);
    if (null != v && null != v) {
      var m = n / BattleMgr.getLoongSpeed(h);
      var _ = v;
      var T = v;
      for (var M = 0; M < r; M++) {
        var E = [];
        var C = 0;
        for (var R = 0; R < o; R++) {
          var B = Utils.random(a, s);
          var L = {
            nodeCount: B
          };
          0 != R || Utils.isStringNull(c) || (L.tcoGroup = c);
          E.push(L);
          C += B;
        }
        T += C * m;
        p.push({
          frame: _,
          endFrame: T,
          func: "newLoongNode",
          params: [i, E, C, h, d, l, u, f, g]
        });
        _ = T;
      }
    } else {
      console.error("parseTimeLineEvents config error: frame is not integer");
    }
  },
  parseLoongHead(t, e) {
    var i = this.getMonsterId(t[2]);
    var r = parseInt(t[3]) || Define.DRAGON_SPEED;
    var o = parseInt(t[5]) || Define.LOONG_BATTLE_CREATE_X;
    var n = parseInt(t[6]) || Define.LOONG_BATTLE_CREATE_Y;
    var a = parseInt(t[4]) || 0;
    var s = t[5];
    var c = this.getTimeLineEventsBtIndex(a, e);
    var h = this.parseEventFrame(t[0], c);
    if (null != h && null != h) {
      BattleMgr.setLoongSpeed(a, r);
      var l = 0;
      for (var d = 0; d < e.length; d++) {
        var u = e[d];
        var f = u[u.length - 1];
        l = Math.max(l, f && f.endFrame || 0);
      }
      h += l;
      c.push({
        frame: h,
        endFrame: h,
        func: "newLoongHead",
        params: [i, a, n, o, r, s]
      });
    } else {
      console.error("parseTimeLineEvents config error: frame is not integer");
    }
  }
});