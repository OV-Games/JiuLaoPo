var $z1BattleEntityCollider = require("BattleEntityCollider");
cc.Class({
  extends: cc.Component,
  hitCount: null,
  applyPropertyCallback: null,
  hitCd: null,
  addPropertyCD: null,
  config: null,
  propertyValue: null,
  properties: {
    numLabel: cc.Label,
    propertyLabel: cc.Label,
    battleEntityCollider: $z1BattleEntityCollider
  },
  init(t, e, i, n) {
    undefined === n && (n = .1);
    this.addPropertyCD = 0;
    this.hitCount = 50;
    this.applyPropertyCallback = i;
    this.hitCd = n;
    this.config = ConfigMgr.getLoongTcoConfig(t);
    if (this.config) {
      this.propertyValue = this.config.value;
      this.defenceCount = e;
      this.useState = false;
      this.updateDescLabel();
      this.updateNumLabel();
    } else {
      console.error("propertyBoardId is invalid!", t);
    }
  },
  setEntity(t) {
    this.battleEntityCollider.entity = t;
  },
  update(t) {
    !BattleMgr.isPause && BattleMgr.isInBattle() && this.addPropertyCD > 0 && (this.addPropertyCD -= t);
  },
  updateNumLabel() {
    this.numLabel.string = -this.defenceCount;
  },
  updateDescLabel() {
    this.propertyLabel.string = this.config.desc;
  },
  onBeHit() {
    if (!this.useState) {
      this.defenceCount--;
      this.addPropertyCD += this.hitCd;
      if (this.defenceCount <= 0) {
        this.applyProperty();
        this.updateDescLabel();
        this.applyPropertyCallback && this.applyPropertyCallback(this);
        this.useState = true;
        // 延迟销毁，避免在碰撞检测过程中销毁节点
        this.scheduleOnce(function() {
          if (this.node && this.node.isValid) {
            this.node.destroy();
          }
        }, 0);
      }
      this.updateNumLabel();
    }
  },
  _applyProperty(t) {
    t.showFx("FxBoard");
    var e = this.config.effectRate || 1;
    var i = this.propertyValue * e;
    switch (this.config.operate) {
      case "add":
      case "minus":
        return void t.addBaseProperty(this.config.property, i);
      case "devide":
      case "multiply":
        return void (i > 0 ? t.multiplyBaseProperty(this.config.property, i + 1) : t.devideBaseProperty(this.config.property, 1 - i));
      default:
        return;
    }
  },
  applyProperty() {
    var t = {};
    t.tip = this.config.desc;
    t.content = this.config.realDesc;
    t.templateId = "battleTipLvUp";
    t.launcher = this;
    BattleFxMgr.newBattleFx("battleTipLvUp", t);
    if ("addHero" != this.config.target) {
      for (var e = 0; e < HeroMgr.heroList.length; e++) {
        var i = HeroMgr.heroList[e];
        this._applyProperty(i);
      }
    } else {
      this.addHero();
    }
  },
  addHero() {
    var t = this.config.effectRate || 1;
    var e = this.propertyValue * t;
    if (e < 0) {
      HeroMgr.removeHero(Math.abs(e));
    } else {
      var i = this.config.property;
      var n = HeroMgr.getHeroById(i);
      for (var o = 0; o < e; o++) {
        if (n) {
          HeroMgr.copyHero(n.templateId, n, .1 * o);
        } else {
          HeroMgr.newHero(i);
        }
      }
    }
  }
});