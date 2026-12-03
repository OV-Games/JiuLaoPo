cc.Class({
  extends: cc.Component,
  CardMgr: null,
  heroList: null,
  properties: {},
  onLoad() {
    console.log("onLoad++++++++++++++++++");
    window.HeroMgr = this;
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.heroList = [];
  },
  getHeroProperties(t, e) {
    console.log("getHeroProperties++++++++++++++++++");
    var i = {};
    console.log("e.attack:"+e.attack+"----- t.attack:"+ t.attack);
    i.maxHp = Math.round(e.maxHp * t.maxHp);
    i.attack = Math.round(e.attack * t.attack);
    i.defence = e.defence;
    i.repel = e.repel;
    i.antiRepel = e.antiRepel;
    i.penetrate = e.penetrate;
    i.antiPenetrate = e.antiPenetrate;
    i.speed = e.speed;
    i.magazine = e.magazine;
    i.bulletCount = e.bulletCount;
    i.scatterAngle = e.scatterAngle;
    i.attackInterval = e.attackInterval * t.attackInterval;
    i.reloadTime = e.reloadTime;
    i.attackSpeed = 100;
    i.reloadSpeed = 100;
    i.targetCount = 1;
    console.log("i.attack:"+i.attack);
    return i;
  },
  getNewHeroData(t, e) {
  
    var i = ConfigMgr.getCharacterConfig(e);
    if (!i) {
      return null;
    }
    var r = this.CardMgr.getCardLevel(t);
    var o = ConfigMgr.getCardProperty(t, r);
    var n = {};
    n.entityType = Define.ENTITY_TYPE.HERO;
    n.templateId = e;
    n.cardId = t;
    var a = [];
    a = (a = a.concat(BattleTcoMgr.getBuffList("hero"))).concat(BattleTcoMgr.getBuffList(t));
    n.buffList = a;
    n.properties = this.getHeroProperties(o, i);
    return n;
  },
  onStartBattle(t) {
    this.heroList = [];
    for (var e = 0; e < t.length; e++) {
      var i = t[e].hero;
      this.heroList.push(i);
    }
    this.heroList.forEach(function (t) {
      t.onStartBattle();
    });
    TeamHpMgr.init();
  },
  onBattleEnd() {
    this.heroList.forEach(function (t) {
      t.onBattleEnd();
    });
  },
  resetAllHeroes() {},
  getNearestHero(t, e, i) {
    var r = null;
    var o = Number.MAX_VALUE;
    for (var n = 0; n < this.heroList.length; n++) {
      var a = this.heroList[n];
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
  isAllHeroDead() {
    for (var t = 0; t < this.heroList.length; t++) {
      if (!this.heroList[t].isDead()) {
        return false;
      }
    }
    return true;
  },
  addBuffToAllHero(t) {
    for (var e = 0; e < this.heroList.length; e++) {
      this.heroList[e].addBuff(t);
    }
  },
  addBuffToRandomHero(t) {
    for (var e = 0; e < this.heroList.length; e++) {
      var i = this.heroList[e];
      if (!i.isDead()) {
        return void i.addBuff(t);
      }
    }
  },
  addBuffToCardHero(t, e) {
    for (var i = 0; i < this.heroList.length; i++) {
      var r = this.heroList[i];
      r.cardId == t && r.addBuff(e);
    }
  },
  recoverAllHero() {
    for (var t = 0; t < this.heroList.length; t++) {
      var e = this.heroList[t];
      e.recover();
      e.setToDown();
    }
  },
  onDestroy() {
    window.HeroMgr = null;
  }
});