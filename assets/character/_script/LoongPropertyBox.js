cc.Class({
  extends: cc.Component,
  properties: {
    descLabel: cc.RichText,
    icon: cc.Sprite,
    bgIcon: cc.Sprite,
    tag: cc.Node,
    spriteFrame: [cc.SpriteFrame]
  },
  init(t) {
    this.propertyBoardId = t;
    this.config = ConfigMgr.getLoongTcoConfig(t);
    if (this.config) {
      this.propertyValue = this.config.defaultValue;
      this.tag.active = "addHero" == this.config.target;
      this.updateBg();
      this.updateDescLabel();
    } else {
      console.error("propertyBoardId is invalid!", t);
    }
  },
  updateBg() {
    AssetMgr.loadIconTexture(this.icon, this.config.icon);
    var t = 0;
    switch (this.config.color) {
      case "orange":
        t = 2;
        break;
      case "purple":
        t = 1;
        break;
      case "blue":
      default:
        t = 0;
    }
    this.bgIcon.spriteFrame = this.spriteFrame[t];
  },
  updateDescLabel() {
    this.descLabel.string = "<outline color=black width=2><b>" + this.config.desc + "</outline></b>";
  },
  applyProperty() {
    PropertyBoardMgr.AddTco(this.propertyBoardId);
    HeroMgr.applyProperty(this.config);
  }
});