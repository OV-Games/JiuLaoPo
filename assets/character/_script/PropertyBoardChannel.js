require("PropertyBoard");
cc.Class({
  extends: cc.Component,
  hitCount: null,
  hitCallback: null,
  hitCd: null,
  addPropertyCD: null,
  config: null,
  propertyValue: null,
  properties: {
    descLabel: cc.Label,
    winColor: cc.color(95, 243, 95, 255),
    loseColor: cc.color(252, 243, 96, 255),
    switchColor: false
  },
  init(t, e, i) {
    undefined === i && (i = .1);
    this.addPropertyCD = 0;
    this.hitCount = 50;
    this.hitCallback = e;
    this.hitCd = i;
    this.config = ConfigMgr.getPropertyBoardConfig(t);
    if (this.config) {
      this.propertyValue = this.config.defaultValue;
      this.updateDescLabel();
      this.switchColor && this.updateColor();
    } else {
      console.error("propertyBoardId is invalid!", t);
    }
  },
  update(t) {
    !BattleMgr.isPause && BattleMgr.isInBattle() && this.addPropertyCD > 0 && (this.addPropertyCD -= t);
  },
  setScale(t) {
    this.node.scaleX = t;
    this.descLabel.node.scaleY = t;
  },
  setIsWin(t) {
    this.node.color = t ? this.winColor : this.loseColor;
  },
  addProperty() {
    if (!(this.addPropertyCD > 0 || this.propertyValue >= this.config.max)) {
      this.propertyValue += this.config.step;
      0 == this.propertyValue && (this.propertyValue += this.config.step);
      this.addPropertyCD += this.hitCd;
      this.updateDescLabel();
      this.switchColor && this.updateColor();
    }
  },
  updateColor() {
    if (this.propertyValue >= 0) {
      this.node.color = this.winColor;
    } else {
      this.node.color = this.loseColor;
    }
  },
  updateDescLabel() {
    if (this.propertyValue < 0) {
      this.descLabel.string = Utils.stringFormat(this.config.negativeDesc, -this.propertyValue);
    } else {
      this.descLabel.string = Utils.stringFormat(this.config.desc, this.propertyValue);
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
    if ("addHero" != this.config.operate) {
      for (var t = 0; t < HeroMgr.heroList.length; t++) {
        var e = HeroMgr.heroList[t];
        this._applyProperty(e);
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
      var i = HeroMgr.getHero(0);
      for (var n = 0; n < e; n++) {
        HeroMgr.copyHero(i.templateId, i, .1 * n);
      }
    }
  },
  onCollisionEnter() {
    // 检查节点是否仍然有效
    if (!this.node || !this.node.isValid) {
      return;
    }
    
    this.hitCount++;
    this.hitCallback && this.hitCallback(this);
    this.addProperty();
  }
});