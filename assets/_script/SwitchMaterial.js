cc.Class({
  extends: cc.Component,
  isEnable: null,
  properties: {
    targetSprite: cc.Sprite,
    switchMaterial: cc.Material,
    normalMaterial: cc.Material
  },
  setSwitchMaterial(t) {
    if (this.isEnable != t) {
      if (t) {
        this.targetSprite.setMaterial(0, this.normalMaterial);
      } else {
        this.targetSprite.setMaterial(0, this.switchMaterial);
      }
      this.isEnable = t;
    }
  }
});