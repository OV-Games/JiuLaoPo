var $z1ListItem = require("ListItem");
cc.Class({
  extends: $z1ListItem,
  properties: {
    skillBg: cc.Sprite,
    skillIcon: cc.Sprite,
    skillDesc: cc.RichText,
    unlockDesc: cc.Label,
    mask: cc.Node
  },
  Init(t) {
    this.ConfigMgr || (this.ConfigMgr = Utils.getRootModel("ConfigMgr"));
    this.data = t;
    var e = this.data.id;
    var i = LanguageMgr.getLocalizedString("TcoDesc_" + e);
    this.skillDesc.string = "<outline color=black width=2><b>" + i + "</b></outline>";
    var o = this.ConfigMgr.getTcoConfig(e);
    var n = o.icon;
    var a = o.iconBg;
    AssetMgr.loadIconTexture(this.skillIcon, "skill/" + n);
    AssetMgr.loadIconTexture(this.skillBg, "skill/" + a);
  },
  setStateAndLevel(t, e) {
    var i = this.data.unlock;
    this.setMask(t == Define.CARD_STATE.unlock || e < i);
  },
  setMask(t) {
    if (t) {
      this.mask.active = true;
      this.unlockDesc.string = LanguageMgr.getLocalizedString("unlock_level", [this.data.unlock]);
    } else {
      this.mask.active = false;
    }
  }
});