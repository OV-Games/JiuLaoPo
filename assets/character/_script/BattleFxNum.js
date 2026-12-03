var $z1BattleFx = require("BattleFx");
cc.Class({
  extends: $z1BattleFx,
  properties: {
    tipLabel: cc.Label,
    contentLabel: cc.Label
  },
  init(t, e) {
    this.setTip(this.tipLabel, t.tip);
    this.setTip(this.contentLabel, t.content);
    this._super(t, e);
  },
  setTip(t, e) {
    if (t) {
      t.node.active = e;
      t.string = e;
    }
  }
});