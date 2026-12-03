var $z1EconomicItem = require("EconomicItem");
cc.Class({
  extends: $z1EconomicItem,
  properties: {},
  onLoad() {
    this.registClass(Define.ITEM_TYPE.CARD);
    this.EconomicMgr = Utils.getRootModel("EconomicMgr");
  },
  getIcon(t, e) {
    var i = e;
    var n = ConfigMgr.getCardConfig(i).level1;
    var r = ConfigMgr.getCharacterConfig(n);
    return {
      spine: r.spine,
      skin: r.skin
    };
  },
  getIconPrefab() {
    return "CardItemIcon";
  }
});