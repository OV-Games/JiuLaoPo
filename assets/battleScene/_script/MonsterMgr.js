var $z1ObjPool = require("ObjPool");
var $z1MonsterFormation = require("MonsterFormation");
cc.Class({
  extends: cc.Component,
  monsterList: null,
  monsterCount: null,
  properties: {
    monsterPool: $z1ObjPool,
    monsterModelRoot: cc.Node,
    currentSceneName: ""
  },

  onLoad() {
    window.MonsterMgr = this;
    this.monsterList = [];
    this.monsterCount = 0;
    this.monsterSumCount = 0;
    var currentScene = cc.director.getScene();
    this.currentSceneName = currentScene ? currentScene.name : "UnknownScene";
  },
  setMonsterMaxCount(t) {
    var e = {};
    for (var i in t) {
      if (Object.prototype.hasOwnProperty.call(t, i)) {
        var r = t[i];
        if (r > 1) {
          var o = ConfigMgr.getCharacterConfig(i);
          o && (e[o.prefab] = r);
        }
      }
    }
    this.monsterPool.setPoolMinSize(e);
  },
  getMonsterProperties(t) {
   
    var e = RoomMgr.currRoomConfig;
    var i = {};
    i.maxHp = Math.round(t.maxHp * e.maxHp);
    i.attack = Math.round(t.attack * e.attack);
    i.defence = Math.round(t.defence * e.defence);
    i.repel = t.repel;
    i.antiRepel = t.antiRepel;
    i.penetrate = t.penetrate;
    i.antiPenetrate = t.antiPenetrate;
    i.speed = t.speed;
    if(this.currentSceneName=="tunnel")
     {
        // console.log("地下城单独+1");
        i.speed = t.speed*0.3;
        // console.log("速度减少50%+++++++");
     }
   
    i.attackInterval = t.attackInterval;
    i.bulletCount = t.bulletCount;
    i.maxHp+=1;
    i.attack+=1;
    // console.log("i.maxHp++++++++++"+i.maxHp);
    return i;
  },
  _newMonster(t, e, i, r) {
    var o = this;
    var n = ConfigMgr.getCharacterConfig(t);
    if (n) {
      var a = {};
      a.entityType = Define.ENTITY_TYPE.MONSTER;
      a.templateId = t;
      if (BattleMgr.isSubBattle()) {
        a.dir = Utils.getRightDir();
      } else {
        a.dir = Utils.getLeftDir();
      }
      a.position = cc.v2(i, e);
      a.properties = this.getMonsterProperties(n);
      a.buffList = [];
      window.BattleTcoMgr && (a.buffList = a.buffList.concat(BattleTcoMgr.getBuffList("monster")));
      Utils.isStringNull(n.defaultBuffs) || (a.buffList = a.buffList.concat(n.defaultBuffs.split("|")));
      var s = n.prefab;
      this.monsterCount++;
      this.monsterSumCount++;
      a.index = this.monsterSumCount;
      r && r(a);
      this.monsterPool.getObj(s, function (t) {
        t.parent = o.monsterModelRoot;
        t.position = a.position;
        var e = t.getComponent("Monster");
        e.init(a, n);
        e.onUse();
        o.monsterList.push(e);
      });
    }
  },
  newMonster(t, e, i) {
    var r = t.split(":");
    r.length > 1 && (t = r[Utils.random(0, r.length - 1)]);
    this._newMonster(t, e, i);
  },
  newSpecialMonster(t, e, i, r) {
    var o = t.split(":");
    o.length > 1 && (t = o[Utils.random(0, o.length - 1)]);
    this._newMonster(t, e, i, function (t) {
      t.tcoGroup = r;
    });
  },
  newTcoBox(t, e, i) {
    var r = this;
    var o = t.split(":");
    o.length > 1 && (t = o[Utils.random(0, o.length - 1)]);
    var n = ConfigMgr.getCharacterConfig(t);
    if (n) {
      var a = {};
      a.entityType = Define.ENTITY_TYPE.TCO_BOX;
      a.templateId = t;
      a.position = cc.v2(-200, i);
      a.properties = this.getMonsterProperties(n);
      a.tcoGroup = e;
      a.buffList = [];
      var s = n.prefab;
      this.monsterCount++;
      this.monsterSumCount++;
      a.index = this.monsterSumCount;
      this.monsterPool.getObj(s, function (t) {
        t.parent = r.monsterModelRoot;
        t.position = a.position;
        var e = t.getComponent("Monster");
        e.init(a, n);
        e.onUse();
        r.monsterList.push(e);
      });
    }
  },
  newMonsterFormation(t, e, i, o) {
    var n = $z1MonsterFormation[e];
    if (n) {
      var a = t.split(":");
      a.length > 1 && (t = a[Utils.random(0, a.length - 1)]);
      for (var s = 0; s < n.length; s++) {
        var c = n[s];
        this._newMonster(t, i + c[1], o + c[0]);
      }
    } else {
      cc.error("No formation config:", e);
    }
  },
  getNearestMonster(t, e, i) {
    var r = null;
    var o = Number.MAX_VALUE;
    for (var n = 0; n < this.monsterList.length; n++) {
      var a = this.monsterList[n];
      if (!a.isDead() && a !== i && Math.abs(a.worldPosition.x - t.x) <= e) {
        var s = a.worldPosition.sub(t);
        var c = s.x * s.x + s.y * s.y;
        if (c < o) {
          r = a;
          o = c;
        }
      }
    }
    return r;
  },
  getRandomMonster(t, e, i) {
    var r = [];
    for (var o = 0; o < this.monsterList.length; o++) {
      var n = this.monsterList[o];
      n.isDead() || n === i || Math.abs(n.worldPosition.x - t.x) <= e && r.push(n);
    }
    if (!(r.length <= 0)) {
      return r[Utils.random(0, r.length - 1)];
    }
  },
  hasMonsterInRange(t, e) {
    for (var i = 0; i < this.monsterList.length; i++) {
      var r = this.monsterList[i];
      if (!r.isDead() && Math.abs(r.worldPosition.x - t.x) <= e) {
        return true;
      }
    }
    return false;
  },
  getMonsterList(t, e) {
    var i = [];
    e *= e;
    for (var r = 0; r < this.monsterList.length; r++) {
      var o = this.monsterList[r];
      if (!o.isDead()) {
        var n = o.worldPosition.sub(t);
        n.x * n.x + n.y * n.y <= e && i.push(o);
      }
    }
    return i;
  },
  hadMonsterInRange(t, e) {
    e *= e;
    for (var i = 0; i < this.monsterList.length; i++) {
      var r = this.monsterList[i];
      if (!r.isDead()) {
        var o = r.worldPosition.sub(t);
        if (o.x * o.x + o.y * o.y <= e) {
          return true;
        }
      }
    }
    return false;
  },
  removeMonster(t) {
    var e = this.monsterList.findIndex(function (e) {
      return e === t;
    });
    -1 !== e && this.monsterList.splice(e, 1);
    this.monsterCount--;
  },
  onMonsterOver(t) {
    this.removeMonster(t);
    t.onUnuse();
    var e = t.config.prefab;
    this.monsterPool.putObj(e, t.node);
    GlobalEvent.emit("MONSTER_OVER", t);
  },
  addBuffToAllMonster(t) {
    this.monsterList.forEach(function (e) {
      e.addBuff(t);
    });
  },
  killAllMonster() {
    for (var t = this.monsterList.length - 1; t >= 0; t--) {
      this.monsterList[t].killSelf();
    }
  },
  removeAllMonster() {
    for (var t = this.monsterList.length - 1; t >= 0; t--) {
      var e = this.monsterList[t];
      e.hp = 0;
      e.removeSelf();
    }
    this.monsterCount = 0;
  },
  onRoomOver() {
    this.monsterPool.setPoolMinSize({});
  },
  isMonsterClear() {
    return this.monsterCount <= 0;
  },
  onDestory() {
    window.MonsterMgr = null;
  }
});