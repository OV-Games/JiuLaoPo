var $z1Monster = require("Monster");
cc.Class({
  extends: $z1Monster,
  minY: null,
  maxY: null,
  backTimes: null,
  properties: {
    minX: -130,
    maxX: 850,
    yRange: 100,
    xSpeed: 100,
    ySpeed: 100,
    maxBackTimes: 4
  },
  onInit() {
    this._super();
    this.minY = this.node.y - this.yRange;
    this.maxY = this.node.y + this.yRange;
    this.ySpeed = -Math.abs(this.ySpeed);
    this.backTimes = 0;
    if (Utils.random(100) > 50) {
      this.node.x = this.maxX;
      this.xSpeed = -Math.abs(this.xSpeed);
    } else {
      this.node.x = this.minX;
      this.xSpeed = Math.abs(this.xSpeed);
    }
    this.node.zIndex = Define.BATTLE_ROLE_MAX_INDEX;
  },
  update(t) {
    if (BattleMgr.isInBattle() && !BattleMgr.isPause) {
      this.node.x += this.xSpeed * t;
      this.node.y += this.ySpeed * t;
      (this.ySpeed > 0 && this.node.y > this.maxY || this.ySpeed < 0 && this.node.y < this.minY) && (this.ySpeed = -this.ySpeed);
      if (this.xSpeed > 0 && this.node.x > this.maxX || this.xSpeed < 0 && this.node.x < this.minX) {
        this.xSpeed = -this.xSpeed, this.backTimes++, this.backTimes >= this.maxBackTimes && this.removeSelf();
      }
    }
  },
  onDead() {
    this.checkTco();
    this._super();
  },
  checkTco() {
    if (!this.data.tcoGroup) {
      return false;
    }
    var t = this.node.position.y;
    PropertyBoardMgr.newPropertyBoardLoong(this.data.tcoGroup, t);
    return true;
  }
});