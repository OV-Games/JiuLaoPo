var $z1GameItem = require("GameItem");
cc.Class({
  extends: $z1GameItem,
  properties: {},
  onLoad() {
    this.registClass(Define.ITEM_TYPE.COMMON);
  },
  getIconPrefab() {
    return "CommonItemIcon";
  }
});