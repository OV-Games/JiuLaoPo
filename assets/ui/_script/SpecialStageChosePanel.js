var $z1SubStageChosePanel = require("SubStageChosePanel");
cc.Class({
  extends: $z1SubStageChosePanel,
  properties: {},
  onInit(t) {
    this.stageType = t.stageType;
    var e = t.stageCount;
    var i = t.currIndex;
    this.itemList = this.itemList || [];
    for (var n = 0; n < e; n++) {
      if (!this.itemList[n]) {
        var o = cc.instantiate(this.itemPrefab);
        o.parent = this.itemPanel;
        this.itemList[n] = o.getComponent("SubStageChoseItem");
      }
      this.itemList[n].node.active = true;
      this.itemList[n].init(n, n > i, this.onChoseItem.bind(this), LanguageMgr.getLocalizedString(this.stageType + "_" + n));
    }
    if (this.itemList.length > e) {
      for (var a = e; a < this.itemList.length; a++) {
        this.itemList[a].node.active = false;
      }
    }
  }
});