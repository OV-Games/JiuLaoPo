var $z1Share = require("Share");
var n = {
  imageUrlId: "share_01",
  imageUrl: "https://wind-1256713453.cos.ap-guangzhou.myqcloud.com/wind/500x400.jpg",
  title: "这关能不能一次过就看你了！"
};
cc.Class({
  extends: $z1Share,
  PlayerMgr: null,
  properties: {},
  start() {
    this.init();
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
    // try {
    //   tt.showShareMenu({
    //     withShareTicket: true
    //   });
    //   tt.uma.onShareAppMessage(function () {
    //     return n;
    //   }.bind(this));
    // } catch (t) {
    //   console.log(t);
    // }
  }
});