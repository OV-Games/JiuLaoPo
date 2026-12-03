var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  boardList: null,
  properties: {
    pool: $z1ObjPool,
    modelRoot: cc.Node
  },
  onLoad() {
    window.PropertyBoardMgr = this;
    this.boardList = [];
    this.tcoDic = {};
  },
  getProperties(t) {
    var e = {};
    e.maxHp = t.maxHp;
    e.attack = t.attack;
    e.defence = t.defence;
    e.repel = t.repel;
    e.antiRepel = t.antiRepel;
    e.penetrate = t.penetrate;
    e.antiPenetrate = t.antiPenetrate;
    e.speed = t.speed;
    e.attackInterval = t.attackInterval;
    e.bulletCount = t.bulletCount;
    return e;
  },
  newPropertyBoardById(t, e, i) {
    this._newPropertyBoard(t, e, i);
  },
  newPropertyBoard(t, e) {
    this._newPropertyBoard("PropertyBoard", t, e);
  },
  newPropertyBoard1(t, e) {
    this._newPropertyBoard("PropertyBoard1", t, e);
  },
  newPropertyBoard2(t, e) {
    var i = Utils.random(220, 500);
    this._newPropertyBoard("PropertyBoard2", t, e, i);
  },
  newPropertyBoard3a(t, e) {
    var i = Utils.random(620, 620);
    this._newPropertyBoard("PropertyBoard3a", t, e, i);
  },
  newPropertyBoard3b(t, e) {
    var i = Utils.random(180, 540);
    this._newPropertyBoard("PropertyBoard3b", t, e, i);
  },
  _newPropertyBoardLoong(t, e) {
    var i = (Define.SUB_BATTLE_MIN_X + Define.SUB_BATTLE_MAX_X) / 2;
    this._newTcoBoard("PropertyBoardLoong", t, e, i);
  },
  _newPropertyBoardHopper(t, e) {
    var i = (Define.SUB_BATTLE_MIN_X + Define.SUB_BATTLE_MAX_X) / 2;
    this._newTcoBoardHopper("PropertyBoardLoong", t, e, i);
  },
  newPropertyBoardLoong(t, e) {
    var i = ConfigMgr.getPropertyBoardGroupConfig(t);
    if (i) {
      switch (i.groupType) {
        case 1:
          this._newPropertyBoardLoong(t, e);
          break;
        case 2:
          this._newPropertyBoardHopper(t, e);
          break;
        case 0:
        default:
          this.newPropertyBoard(t, 1450);
      }
    }
  },
  _newPropertyBoard(t, e, i, n) {
    var o = this;
    var s = ConfigMgr.getCharacterConfig(t);
    if (s) {
      var r = ConfigMgr.getPropertyBoardGroupConfig(e);
      if (r) {
        i = i || Define.SUB_BATTLE_MAX_Y;
        n = n || 360;
        r.leftPool.split("|");
        var a = {};
        a.entityType = Define.ENTITY_TYPE.PROPERTY_BOARD;
        a.templateId = t;
        a.dir = Utils.getRightDir();
        a.position = cc.v2(n, i);
        a.properties = this.getProperties(s);
        if (r.isRandom && Utils.random(100) > 50) {
          a.rightPropertyBoardId = this.getRandomPropertyBoard(r.leftPool);
          a.leftPropertyBoardId = this.getRandomPropertyBoard(r.rightPool);
          a.midPropertyBoardId = this.getRandomPropertyBoard(r.midPool);
        } else {
          a.leftPropertyBoardId = this.getRandomPropertyBoard(r.leftPool);
          a.rightPropertyBoardId = this.getRandomPropertyBoard(r.rightPool);
          a.midPropertyBoardId = this.getRandomPropertyBoard(r.midPool);
        }
        this.pool.getObj(t, function (t) {
          t.parent = o.modelRoot;
          t.position = a.position;
          var e = t.getComponent("PropertyBoardBase");
          e.init(a, s);
          e.onUse();
          o.boardList.push(e);
        });
      }
    }
  },
  _newTcoBoard(t, e, i, n) {
    var o = this;
    var s = ConfigMgr.getCharacterConfig(t);
    if (s) {
      var r = ConfigMgr.getPropertyBoardGroupConfig(e);
      if (r) {
        i = Math.max(i || Define.SUB_BATTLE_MAX_Y, Define.LOONG_TCO_POSITION_MIN_Y);
        n = n || 360;
        var a = {};
        a.entityType = Define.ENTITY_TYPE.PROPERTY_BOARD;
        a.templateId = t;
        a.dir = Utils.getRightDir();
        a.position = cc.v2(n, i);
        a.properties = this.getProperties(s);
        this.setRandomLoongTco(a, r);
        this.pool.getObj(t, function (t) {
          t.parent = o.modelRoot;
          t.position = a.position;
          var e = t.getComponent("PropertyBoardBase");
          e.init(a, s);
          e.onUse();
        });
      }
    }
  },
  setRandomLoongTco(t, e) {
    var i = this.getTcoDic();
    var n = e.leftPool.split("|");
    var o = [];
    for (var s = 0; s < n.length; s++) {
      var r = n[s];
      var a = ConfigMgr.getLoongTcoConfig(r);
      a || cc.log("no tco config", r);
      this.checkTco(i, r, a) && o.push(r);
    }
    var l = Utils.randomPickArrayMulti(o, 2);
    t.leftPropertyBoardId = l[0];
    t.rightPropertyBoardId = l[1];
  },
  _newTcoBoardHopper(t, e, i, n) {
    var o = this;
    var s = ConfigMgr.getCharacterConfig(t);
    if (s) {
      var r = ConfigMgr.getPropertyBoardGroupConfig(e);
      if (r) {
        i = Math.max(i || Define.SUB_BATTLE_MAX_Y, Define.LOONG_TCO_POSITION_MIN_Y);
        n = n || 360;
        var a = {};
        a.entityType = Define.ENTITY_TYPE.PROPERTY_BOARD;
        a.templateId = t;
        a.dir = Utils.getRightDir();
        a.position = cc.v2(n, i);
        a.properties = this.getProperties(s);
        this.setRandomHopperTco(a, r);
        this.pool.getObj(t, function (t) {
          t.parent = o.modelRoot;
          t.position = a.position;
          var e = t.getComponent("PropertyBoardBase");
          e.init(a, s);
          e.onUse();
        });
      }
    }
  },
  setRandomHopperTco(t, e) {
    var i = this.getTcoDic();
    var n = e.leftPool.split("|");
    var o = e.rightPool.split("|");
    var s = this.filterRandomTcoPool(n, i);
    var r = this.filterRandomTcoPool(o, i);
    var a = Utils.random(0, s.length - 1);
    var l = Utils.random(0, r.length - 1);
    if (e.isRandom && Utils.random(100) > 50) {
      t.leftPropertyBoardId = s[a];
      t.rightPropertyBoardId = r[l];
    } else {
      t.leftPropertyBoardId = r[l];
      t.rightPropertyBoardId = s[a];
    }
  },
  filterRandomTcoPool(t, e) {
    e || (e = this.getTcoDic());
    var i = [];
    for (var n = 0; n < t.length; n++) {
      var o = t[n];
      var s = ConfigMgr.getLoongTcoConfig(o);
      s || cc.log("no tco config", o);
      this.checkTco(e, o, s) && i.push(o);
    }
    return i;
  },
  checkTco(t, e, i) {
    if (!Utils.isStringNull(i.require) && (t[i.require] || 0) <= 0) {
      return false;
    }
    var n = t[e] || 0;
    return !(!i || i.max && i.max <= n) && !(i.space && HeroMgr.heroRootList.length - HeroMgr.heroList.length < i.space);
  },
  getRandomPropertyBoard(t) {
    if (!Utils.isStringNull(t)) {
      var e = t.split("|");
      if (1 == e.length) {
        return e[0];
      } else {
        return e[Utils.random(0, e.length - 1)];
      }
    }
  },
  remove(t) {
    var e = this.boardList.findIndex(function (e) {
      return e === t;
    });
    -1 !== e && this.boardList.splice(e, 1);
  },
  removePropertyBoard(t) {
    this.remove(t);
    this.pool.putObj(t.node.name, t.node);
  },
  removeAll() {
    for (var t = 0; t < this.boardList.length; t++) {
      var e = this.boardList[t];
      this.pool.putObj(e.node.name, e.node);
    }
    this.boardList = [];
  },
  AddTco(t) {
    this.tcoDic[t] || (this.tcoDic[t] = 0);
    this.tcoDic[t] += 1;
  },
  getTcoDic() {
    return this.tcoDic;
  },
  newMultiPropertyBoard(t, e, i) {
    this._newMultiPropertyBoard("MultiPropertyBoard", t, e, i);
  },
  _newMultiPropertyBoard(t, e, i, n) {
    var o = this;
    var s = ConfigMgr.getCharacterConfig(t);
    if (s) {
      var r = ConfigMgr.getPropertyBoardGroupConfig(e);
      if (r) {
        i = i || 560;
        n = n || 360;
        var a = {};
        a.entityType = Define.ENTITY_TYPE.PROPERTY_BOARD;
        a.templateId = t;
        a.dir = Utils.getRightDir();
        a.position = cc.v2(n, i);
        a.properties = this.getProperties(s);
        a.propertyList = this.getRandomPropertyList(r.leftPool);
        a.params = r.params;
        this.pool.getObj(t, function (t) {
          t.parent = o.modelRoot;
          t.position = a.position;
          var e = t.getComponent("PropertyBoardBase");
          e.init(a, s);
          e.onUse();
          o.boardList.push(e);
        });
      }
    }
  },
  getRandomPropertyList(t) {
    var e = [];
    var i = t.split("|");
    for (var n in i) {
      var o = i[n].split(";");
      var s = Utils.random(0, o.length - 1);
      e.push(o[s]);
    }
    return e;
  },
  onDestroy() {
    window.PropertyBoardMgr = null;
    GlobalEvent.targetOff(this);
  }
});