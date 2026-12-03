var $z1Share = require("Share");
var n = {
  imageUrlId: "share_01",
  imageUrl: "https://wind-1256713453.cos.ap-guangzhou.myqcloud.com/wind/500x400.jpg",
  title: "这关能不能一次过就看你了！"
};
cc.Class({
  extends: $z1Share,
  properties: {},
  start() {
    this.init();
    window.wx && wx.onShow(function () {
      console.log("launchOptions", wx.getLaunchOptionsSync());
    });
  },
  isSupportShare() {
    return true;
  },
  isSupportMainShare() {
    return false;
  },
  isShareReward() {
    return false;
  },
  init() {
    try {
      wx.showShareMenu({
        withShareTicket: true
      });
      wx.uma.onShareAppMessage(function () {
        return n;
      }.bind(this));
    } catch (t) {
      console.log(t);
    }
  }
});