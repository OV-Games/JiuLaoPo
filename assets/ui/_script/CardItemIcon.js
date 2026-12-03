var $z1ItemIcon = require("ItemIcon");
cc.Class({
  extends: $z1ItemIcon,
  properties: {
    spineSkeleton: sp.Skeleton,
    starIcon: cc.Sprite
  },
  onLoad() {
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.updateIcon, this);
  },
  updateIcon() {
    var t = this;
    if (this.data) {
      var e = Utils.getRootModel("ItemMgr");
      var i = e.getItemIcon(this.data.id, this.data.params);
      if (i) {
        AssetMgr.loadIconTexture(this.bgSprite, e.getItemQualityBg(this.data.id, this.data.params));
        AssetMgr.loadIconTexture(this.starIcon, Define.CARD_STAR_BG[e.getItemQuality(this.data.id, this.data.params)]);
        if ("object" != typeof i) {
          AssetMgr.loadIconTexture(this.iconSprite, i);
          this.iconSprite.node.active = true;
          return void (this.spineSkeleton && (this.spineSkeleton.node.active = false));
        }
        AssetMgr.loadSpine(this.spineSkeleton, i.spine, function (e) {
          if (e) {
            cc.error("未找到皮肤数据", e);
          } else {
            t.iconSprite && (t.iconSprite.node.active = false);
            t.spineSkeleton.node.active = true;
            t.spineSkeleton.setAnimation(0, "down_1", true);
            t.spineSkeleton.setSkin(i.skin);
          }
        });
      }
    }
  },
  onDestroy() {
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.updateIcon, this);
  }
});