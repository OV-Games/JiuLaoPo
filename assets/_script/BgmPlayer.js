cc.Class({
  extends: cc.Component,
  properties: {
    bgmId: ""
  },
  start() {
    AudioMgr.playBGM(this.bgmId);
  }
});