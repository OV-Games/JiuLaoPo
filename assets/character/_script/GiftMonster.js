var $z1Monster = require("Monster");
cc.Class({
  extends: $z1Monster,
  hitSoundCD: null,
  properties: {
    boxNode: cc.Sprite
  },
  onInit() {
    this._super();
    this.checkRewardBox();
  },
  checkRewardBox() {
    this.isShowBox = !Utils.isStringNull(this.data.tcoGroup);
    this.boxNode && (this.boxNode.node.active = false);
  },
  onDead() {
    this.checkTco();
    this._super();
  },
  checkTco() {
    if (!this.isShowBox) {
      return false;
    }
    var t = this.node.position.y;
    PropertyBoardMgr.newPropertyBoardLoong(this.data.tcoGroup, t);
    return true;
  }
});