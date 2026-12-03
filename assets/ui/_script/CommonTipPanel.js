var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    contentLabel: cc.Label,
    titleLabel: cc.Label
  },
  onInit(t) {
    if (t.title) {
      this.titleLabel.node.active = true;
      this.titleLabel.string = t.title;
    } else {
      this.titleLabel.node.active = false;
    }
    if (t.content) {
      this.contentLabel.node.active = true;
      this.contentLabel.string = t.content;
    } else {
      this.contentLabel.node.active = false;
    }
  }
});