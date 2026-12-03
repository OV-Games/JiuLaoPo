var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  CardMgr: null,
  heroList: null,
  properties: {
    heroRootList: [cc.Node],
    heroPool: $z1ObjPool,
    heroRoot: cc.Node,
    heroHpBarParent: cc.Node
  },
  onLoad() {
    window.HeroMgr = this;
  },
  getHeroProperties(t) {
    console.log("AAAA++++++++++++++++++");
    var e = {};
    e.maxHp = t.maxHp+1;
    e.attack = t.attack+1;
    e.defence = t.defence;
    e.repel = t.repel;
    e.penetrate = t.penetrate;
    e.speed = t.speed;
    e.bullet = t.bullet;
    e.bulletCount = t.bulletCount;
    e.scatterAngle = t.scatterAngle;
    e.attackInterval = t.attackInterval;
    e.attackSpeed = 100;
    
    return e;
  },
  getHeroData(t) {
    var e = ConfigMgr.getCharacterConfig(t);
    if (!e) {
      return null;
    }
    var i = {};
    i.entityType = Define.ENTITY_TYPE.LOONG_HERO;
    i.templateId = t;
    i.buffList = [];
    i.properties = this.getHeroProperties(e);
    i.buffList = [];
    return i;
  },
  newHero(t, e) {
    var i = this;
    var r = ConfigMgr.getCharacterConfig(t);
    if (r) {
      var o = this.heroRootList[this.heroList.length];
      if (o) {
        var n = this.getHeroData(t);
        var a = r.prefab;
        this.heroPool.getObj(a, function (t) {
          if (i.heroList.length > 0) {
            var s = {
              position: o.convertToWorldSpaceAR(cc.Vec2.ZERO)
            };
            BattleFxMgr.newBattleFx("FxBoard", s);
          }
          e && e(t);
          t.parent = o;
          t.position = cc.v2(0, 0);
          var c = t.getComponent("SubHero");
          c.prefab = a;
          c.init(n, r);
          c.onUse();
          i.heroList.push(c);
        });
      }
    }
  },
  copyHero(t, e, i) {
    var r = this;
    var o = ConfigMgr.getCharacterConfig(t);
    if (o) {
      var n = this.heroRootList[this.heroList.length];
      if (n) {
        var a = {};
        a.entityType = Define.ENTITY_TYPE.LOONG_HERO;
        a.templateId = t;
        a.buffList = [];
        a.attackDelay = i;
        var s = this.getHeroProperties(o);
        for (var c = 0; c < Define.COPY_HERO_PROPERTIES.length; c++) {
          var h = Define.COPY_HERO_PROPERTIES[c];
          s[h] = e.getProperty(h);
        }
        a.properties = s;
        var l = o.prefab;
        this.heroPool.getObj(l, function (t) {
          if (r.heroList.length > 0) {
            var e = {
              position: n.convertToWorldSpaceAR(cc.Vec2.ZERO)
            };
            BattleFxMgr.newBattleFx("FxBoard", e);
          }
          t.parent = n;
          t.position = cc.v2(0, 0);
          var i = t.getComponent("SubHero");
          i.init(a, o);
          i.onUse();
          r.heroList.push(i);
        });
      }
    }
  },
  onStartBattle() {
    var t = this;
    this.heroList = [];
    var e = BattleMgr.stageType + "Hero1";
    var i = RoomMgr.getCurrRoomConfig();
    i && i.heroId && (e = i.heroId);
    this.newHero(e, function (e) {
      e.getComponent("HpBarComponent").hpBarParentNode = t.heroHpBarParent;
    });
  },
  getHeroList(t, e) {
    var i = [];
    e *= e;
    for (var r = 0; r < this.heroList.length; r++) {
      var o = this.heroList[r];
      if (!o.isDead()) {
        var n = o.worldPosition.sub(t);
        n.x * n.x + n.y * n.y <= e && i.push(o);
      }
    }
    return i;
  },
  removeHero(t) {
    t = Math.min(t, this.heroList.length - 1);
    for (var e = 0; e < t; e++) {
      this.heroList.pop().killSelf();
    }
  },
  getHero(t) {
    return this.heroList[t];
  },
  onDestroy() {
    this.heroPool.clear;
    window.HeroMgr = null;
  },
  applyProperty(t) {
    switch (t.target) {
      case "hero":
        this.addBuffToAllHero(t);
        break;
      case "addHero":
        var e = this.getHeroById(t.property);
        if (e) {
          this.copyHero(t.property, e);
        } else {
          this.newHero(t.property);
        }
        break;
      default:
        this.addBuffToCardHero(t.target, t);
    }
  },
  getHeroById(t) {
    if (!t) {
      return this.heroList[0];
    }
    for (var e = 0; e < this.heroList.length; e++) {
      var i = this.heroList[e];
      if (i.templateId == t) {
        return i;
      }
    }
  },
  addBuffToAllHero(t) {
    for (var e = 0; e < this.heroList.length; e++) {
      var i = this.heroList[e];
      this._applyProperty(i, t);
    }
  },
  addBuffToCardHero(t, e) {
    for (var i = 0; i < this.heroList.length; i++) {
      var r = this.heroList[i];
      r.templateId == t && this._applyProperty(r, e);
    }
  },
  _applyProperty(t, e) {
    t.showFx("FxBoard");
    var i = e.property;
    var r = e.operate;
    var o = e.value * (e.effectRate || 1);
    switch (r) {
      case "add":
      case "minus":
        return void t.addBaseProperty(i, o);
      case "devide":
      case "multiply":
        return void (o > 0 ? t.multiplyBaseProperty(i, o + 1) : t.devideBaseProperty(i, 1 - o));
      default:
        return;
    }
  },
  killSelf() {
    for (var t = this.heroList.length - 1; t >= 0; t--) {
      this.heroList[t].killSelf();
    }
  },
  onHeroDead(t) {
    var e = this.heroList.indexOf(t);
    -1 != e && this.heroList.splice(e, 1);
    this.heroPool.putObj(t.prefab, t.node);
  },
  isAllHeroDead() {
    for (var t = 0; t < this.heroList.length; t++) {
      if (!this.heroList[t].isDead()) {
        return false;
      }
    }
    return true;
  }
});