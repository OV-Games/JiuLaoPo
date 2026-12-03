cc.Class({
  extends: cc.Component,
  properties: {},
  registClass(t) {
    ItemMgr.addItemClass(t, this);
  },
  canAdd(t, e) {
    return e;
  },
  onAdd(t, e, i) {
    return [{
      id: t,
      quantity: e,
      params: i
    }];
  },
  getFinalItem(t, e, i) {
    return [{
      id: t,
      quantity: e,
      params: i
    }];
  },
  getQuantity() {
    return 0;
  },
  getIcon(t) {
    return ConfigMgr.getItemConfig(t).icon;
  },
  getQuality(t) {
    return ConfigMgr.getItemConfig(t).quality;
  },
  getQualityBg(t, e) {
    var i = this.getQuality(t, e);
    return ConfigMgr.getItemIconBg(i);
  },
  getName(t) {
    var e = "item_name_" + t;
    return LanguageMgr.getLocalizedString(e);
  },
  getDesc(t) {
    var e = "item_desc_" + t;
    return LanguageMgr.getLocalizedString(e);
  },
  canDeduct() {
    return true;
  },
  onDeduct() {
    return true;
  },
  getIconPrefab() {
    return "CommonItemIcon";
  }
});