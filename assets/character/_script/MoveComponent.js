var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  properties: {},
  onInit() {
    this._super();
    this.stateComponent = this.getComponent("StateComponent");
  },
  update(t) {
    if (BattleMgr.isInBattle() && !BattleMgr.isPause) {
      var e = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y);
      this.node.zIndex = e;
      this.canMove() && this.move(t);
      this.owner.repelSpeed > 0 && this.moveByRepel(t);
    }
  },
  moveByRepel(t) {
    var e = this.owner.repelSpeed / this.owner.getProperty("speed");
    var i = this.owner.speedX * e * t;
    var n = this.owner.speedY * e * t;
    this.node.x -= i;
    this.node.y -= n;
    this.owner.repelSpeed -= t * Define.REPEL_SPEED_DECREASE_RATE;
  },
  canMove() {
    return this.stateComponent.state === Define.ROLE_STATE.WALK;
  },
  getSpeedX() {
    return this.owner.speedX;
  },
  move(t) {
    var e = this.getSpeedX() * t;
    var i = this.owner.speedY * t;
    this.node.x += e;
    this.node.y += i;
  }
});