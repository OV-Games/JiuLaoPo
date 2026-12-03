cc.Class({
  extends: cc.Component,
  properties: {},
  start() {
    this.getComponent(cc.Label).string = PlatformUtils.getGameVersion();
  },
  copyOpenId() {
    if (DataMgr.openId) {
      PlatformUtils.copyContentToClipboard(DataMgr.openId, function (t) {
        if (t) {
          UiTipMgr.showTip("复制成功");
        } else {
          UiTipMgr.showTip("复制失败");
        }
      });
    } else {
      UiTipMgr.showTip("数据尚未加载完成，请稍后");
    }
  }
});