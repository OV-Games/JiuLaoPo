var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {},
  onInit(t) {
    this.callback = t.callback;
  },
  onPressedRevive() {
    var t = this;
    ExtraRewardMgr.getExtraReward("BattleVideoRevive", {
      fail() {
        t.callback && t.callback.fail && t.callback.fail();
        t.closePanel();
      },
      success() {
        t.callback && t.callback.success && t.callback.success();
        t.closePanel();
      }
    });
  },
  onPressedCancel() {
    this.callback && this.callback.fail && this.callback.fail();
    this.closePanel();
  },
  onClosed() {}
});