var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    editBox: cc.EditBox
  },
  onInit(t) {
    if (t.code) {
      this.editBox.string = t.code;
    } else {
      this.editBox.string = "";
    }
  },
  onPressedConfirm() {
    var t = this;
    PlayerMgr.checkRedeemCode(this.editBox.string, function (e, i) {
      if (e) {
        Utils.showTip(e);
      } else {
        UiMgr.openPanel("ItemsPanel", {
          itemList: i,
          zIndex: t.node.zIndex + 1
        });
      }
    });
  }
});