cc.Class({
  extends: cc.Component,
  properties: {},
  playSound(t) {
    AudioMgr.playEffect(t);
  },
  playButtonSound(t, e) {
    AudioMgr.playEffect(e);
  }
});