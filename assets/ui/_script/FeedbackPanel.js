var $z1UiComponent = require("UiComponent");
require("ItemIcon");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    content: cc.Node,
    resIcon: cc.Node,
    bg: cc.Node,
    toggleRoot: cc.Node,
    editBox: cc.EditBox
  },
  onInit() {
    this.content.active = true;
    this.resIcon.active = false;
    this.bg.active = true;
    this.resIcon.active = false;
    this.reset();
  },
  onPressed() {
    var t = this;
    this.content.active = false;
    this.resIcon.active = true;
    this.bg.active = false;
    this.scheduleOnce(function () {
      t.resIcon.active = false;
      t.closePanel();
    }, 1);
  },
  reset() {
    this.editBox.string = "";
    var t = this.toggleRoot.getComponentsInChildren(cc.Toggle);
    for (var e in t) {
      t[e].isChecked = false;
    }
  }
});