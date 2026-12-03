var $z1UiComponent = require("UiComponent");
var $z1DamageIcon = require("DamageIcon");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    root: cc.Node,
    damageIconPrefab: cc.Prefab
  },
  onLoad() {
    this.damageIconPool = new cc.NodePool();
    this.damageIconList = [];
  },
  onInit(t) {
    this.closeCallback = t.closeCallback;
    this.recycleDamageIcons();
    this.updateDamageAnalytics();
  },
  onOpened() {
    GlobalEvent.on("ON_DAMAGE_ANALYTICS_CHANGE", this.onDamageAnalyitcsChanged, this);
  },
  onClosed() {
    GlobalEvent.off("ON_DAMAGE_ANALYTICS_CHANGE", this.onDamageAnalyitcsChanged, this);
    this.closeCallback && this.closeCallback();
  },
  onDamageAnalyitcsChanged() {
    this.recycleDamageIcons();
    this.updateDamageAnalytics();
  },
  updateDamageAnalytics() {
    var t = BattleAttackMgr.getSaveData();
    var e = t.totalDamage;
    var i = t.damageAnalytics;
    if (0 != e) {
      var o = this.sortDamage(i);
      for (var a = 0; a < o.length; a++) {
        var s = o[a].id;
        var c = o[a].damage / e;
        var l = this.getDamageIcon();
        this.root.addChild(l);
        l.getComponent($z1DamageIcon).Init(s, c);
        this.damageIconList.push(l);
      }
    }
  },
  sortDamage(t) {
    var e = [];
    for (var i in t) {
      var n = t[i];
      e.push({
        id: i,
        damage: n
      });
    }
    e.sort(function (t, e) {
      return e.damage - t.damage;
    });
    return e;
  },
  getDamageIcon() {
    var t = this.damageIconPool.get();
    t || (t = cc.instantiate(this.damageIconPrefab));
    return t;
  },
  recycleDamageIcons() {
    for (var t = 0; t < this.damageIconList.length; t++) {
      var e = this.damageIconList[t];
      this.damageIconPool.put(e);
    }
  }
});