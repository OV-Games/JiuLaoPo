var $z1BarrierFragment = require("BarrierFragment");
cc.Class({
  extends: cc.Component,
  properties: {
    fragmentList: [$z1BarrierFragment],
    spriteFrame: {
      type: cc.SpriteFrame,
      default: null,
      notify() {
        var t = this;
        this.fragmentList.forEach(function (e) {
          e.init(t.spriteFrame);
        });
      }
    },
    maxHp: 100,
    hp: {
      visible: false,
      get() {
        return this._hp;
      },
      set(t) {
        t = Math.max(t, 0);
        if ((t = Math.min(t, this.maxHp)) !== this._hp) {
          var e = this._hp;
          this._hp = t;
          this.onHpChanged(e, t);
        }
      }
    },
    hpLabel: cc.Label,
    hitSound: "battle_hit1",
    barrierStartY: -30,
    barrierInterval: 50
  },
  init() {
    this.hp = this.maxHp;
    this.node.active = true;
  },
  onHpChanged() {
    this.hpLabel.string = Math.round(this.hp);
  },
  onBeHit(t) {
    if (!(this.hp <= 0)) {
      this.hp--;
      var e = this.getFragment(t);
      e && e.onHit();
      AudioMgr.playEffect(this.hitSound);
      this.hp <= 0 && this.onRuin();
    }
  },
  getFragment(t) {
    var e = this.fragmentList.length - Math.floor((t - this.barrierStartY) / this.barrierInterval) - 1;
    return this.fragmentList[e];
  },
  onRuin() {
    this.node.active = false;
    for (var t = 0; t < this.fragmentList.length; t++) {
      BattleFxMgr.newBattleFx("monsterHitsub2", {
        isTopLayer: true,
        angle: 90,
        position: this.fragmentList[t].node.convertToWorldSpaceAR(cc.v2(0, 0))
      });
    }
    BarrierMgr.onBarrierRuin();
  }
});