cc.Class({
  extends: cc.Component,
  sprite: null,
  properties: {
    texturePath: {
      default: "",
      tooltip: "路径"
    }
  },
  onLoad() {
    this.sprite = this.getComponent(cc.Sprite);
    this.updateSpriteFrame();
    GlobalEvent.on("LANGUAGE_CHANGED", this.updateSpriteFrame, this);
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.LANGUAGE, this.updateSpriteFrame, this);
  },
  updateSpriteFrame() {
    this.sprite && AssetMgr.loadLanguageTexture(this.sprite, this.texturePath, LanguageMgr.language);
  },
  onDestroy() {
    GlobalEvent.off("LANGUAGE_CHANGED", this.updateSpriteFrame, this);
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.LANGUAGE, this.updateSpriteFrame, this);
  }
});