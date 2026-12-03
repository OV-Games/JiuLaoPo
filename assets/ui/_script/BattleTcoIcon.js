cc.Class({
  extends: cc.Component,
  properties: {
    bgSprite: cc.Sprite,
    iconSprite: cc.Sprite,
    countLabel: cc.Label
  },
  init(t, e) {
    undefined === e && (e = 1);
    var i = ConfigMgr.getTcoConfig(t);
    AssetMgr.loadIconTexture(this.bgSprite, "skill/" + i.bg);
    AssetMgr.loadIconTexture(this.iconSprite, "skill/" + i.icon);
    if (e <= 1) {
      this.countLabel.node.active = false;
    } else {
      this.countLabel.node.active = true;
      this.countLabel.string = "×" + e;
    }
  }
});