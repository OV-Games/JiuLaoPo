cc.Class({
  extends: cc.Component,
  propertyBoardId: null,
  propertyValue: null,
  config: null,
  chooseCallback: null,
  isFront: null,
  originBgSpriteFrame: null,
  properties: {
    descLabel: cc.Label,
    icon: cc.Sprite,
    anim: cc.Animation,
    btn: cc.Button,
    bgSprite: cc.Sprite,
    fastBgSpriteFrame: cc.SpriteFrame
  },
  onLoad() {
    this.originBgSpriteFrame = this.bgSprite.spriteFrame;
  },
  init(t, e) {
    this.propertyBoardId = t;
    this.config = ConfigMgr.getLoongTcoConfig(t);
    if (this.config) {
      this.propertyValue = this.config.defaultValue;
      this.descLabel.string = this.config.desc;
      AssetMgr.loadIconTexture(this.icon, this.config.icon);
      this.btn.enabled = false;
      this.isFront = true;
      this.chooseCallback = e;
      this.anim.play("sub_tco_init");
    } else {
      console.error("propertyBoardId is invalid!", t);
    }
  },
  switchSide(t) {
    if (this.isFront != t) {
      if (t) {
        this.anim.play("sub_tco_front");
      } else {
        this.anim.play("sub_tco_back");
      }
      this.isFront = t;
    }
  },
  moveTo(t, e) {
    var i = this;
    if (!e || e <= 0) {
      this.node.position = t;
    } else {
      e <= .2 && (this.bgSprite.spriteFrame = this.fastBgSpriteFrame);
      cc.tween(this.node).to(e, {
        x: t.x,
        y: t.y
      }).call(function () {
        i.bgSprite.spriteFrame = i.originBgSpriteFrame;
      }).start();
    }
  },
  setCanChoose(t) {
    this.btn.enabled = t;
  },
  onPressed() {
    this.chooseCallback && this.chooseCallback(this);
  }
});