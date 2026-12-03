require("BattleComponent");
var $z1SubMonsterAI = require("SubMonsterAI");
var n = cc.Enum({
  ORING: 0,
  CHANGE: 1,
  OVER: 2
});
cc.Class({
  extends: $z1SubMonsterAI,
  properties: {},
  onInit() {
    this._super();
    this.initDirection();
  },
  initDirection() {
    this.directionSettings = BattleMgr.getMonsterPosSettings();
    if (this.directionSettings) {
      this.state = n.ORING;
    } else {
      this.state = n.OVER;
    }
  },
  update() {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      if (this.node.y <= Define.SUB_BATTLE_MIN_Y) {
        return BattleAttackMgr.onAttackTarget(this.owner, BattleMgr.getHero()), void this.owner.killSelf();
      } else {
        return void this.checkDirection();
      }
    }
  },
  checkDirection() {
    if (this.state != n.OVER) {
      if (this.state == n.ORING && this.node.x > this.directionSettings.leftX && this.node.x < this.directionSettings.rightX) {
        this.state = n.OVER;
      } else if (!(this.node.y > this.directionSettings.startPosY)) {
        if (this.state == n.ORING) {
          this.checkStartChangeDirection();
        } else {
          this.state == n.CHANGE && this.checkFinishChangeDirection();
        }
      }
    }
  },
  checkStartChangeDirection() {
    if (this.node.y <= this.directionSettings.startPosY) {
      this.state++;
      this.target_x = this.node.x + (this.node.x < 360 ? this.directionSettings.offsetX : -this.directionSettings.offsetX);
      this.owner.setTargetPosition(cc.v2(this.target_x, this.directionSettings.finishPosY), true);
    }
  },
  checkFinishChangeDirection() {
    var t = this.owner._speedX > 0 ? this.node.x >= this.target_x : this.node.x <= this.target_x;
    if (t = t || this.node.y <= this.directionSettings.finishPosY) {
      this.state++;
      this.owner.setTargetPosition(cc.v2(this.owner.worldPosition.x, -500), true);
    }
  }
});