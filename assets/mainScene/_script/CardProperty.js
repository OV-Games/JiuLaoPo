cc.Class({
  extends: cc.Component,
  properties: {
    nameLabel: cc.Label,
    valueLabel: cc.RichText,
    icon: cc.Sprite
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.StageMgr = Utils.getRootModel("StageMgr");
  },
  Init(t) {
    this.nameLabel.string = LanguageMgr.getLocalizedString("Property_" + t.id);
    var e;
    var i = "" + t.value;
    t.multi && (i += "x" + t.multi);
    t.unit && (i += t.unit);
    if (t.addValue > 0) {
      e = "+" + t.addValue;
    } else {
      t.addValue < 0 && (e = "" + t.addValue);
    }
    if (e) {
      t.multi && (e += "x" + t.multi);
      t.unit && (e += t.unit);
      i += "<color=#6fe766>" + e + "</color>";
    }
    this.valueLabel.string = "<size=18><b>" + i + "</b></size>";
    AssetMgr.loadIconTexture(this.icon, Define.CARD_PROPERTY_ICON[t.id]);
  }
});