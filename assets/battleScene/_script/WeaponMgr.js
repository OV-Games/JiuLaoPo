cc.Class({
  extends: cc.Component,
  properties: {
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    }
  },
  onLoad() {
    window.WeaponMgr = this;
  },
  getWeaponAttachment(t) {
    return this.spineSkeleton.getAttachment(t, t);
  },
  onDestroy() {
    window.WeaponMgr = null;
  }
});