cc.Class({
  extends: cc.Component,
  properties: {
    bgSprite: cc.Sprite,
    iconSprite: cc.Sprite,
    nameLabel: cc.Label,
    percentLabel: cc.Label,
    progressBar: cc.ProgressBar
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
  },
  Init(t, e) {
    this.ConfigMgr || (this.ConfigMgr = Utils.getRootModel("ConfigMgr"));
    this.progressBar.progress = e;
    this.percentLabel.string = (100 * e).toFixed(1) + "%";
    var i = this.ConfigMgr.getCardConfig(t);
    if (i) {
      var n = i.item;
      this.nameLabel.string = LanguageMgr.getLocalizedString(n);
      var o = this.ConfigMgr.getItemConfig(n);
      if (o) {
        var a = o.icon;
        var s = o.quality;
        var c = Define.CARD_LIT_BG[s];
        AssetMgr.loadIconTexture(this.iconSprite, a);
        AssetMgr.loadIconTexture(this.bgSprite, c);
      }
    }
  }
});