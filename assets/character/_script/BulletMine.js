var $z1MagicUnit = require("MagicUnit");
var n = cc.Enum({
  Fly: 1,
  Ready: 2,
  Idle: 3,
  Blast: 4
});
cc.Class({
  extends: $z1MagicUnit,
  _speedX: null,
  _speedY: null,
  _state: null,
  properties: {
    readyAnim: "",
    blastAnim: "",
    bombMagicUnit: "bomb",
    flyTime: 1,
    triggerRange: 50,
    attackRange: 100
  },
  init(t, e) {
    this._super(t, e);
    this.node.angle = t.angle || 0;
    this.updateSpeed(t);
    this._state = n.Fly;
  },
  updateSpeed(t) {
    this._speedX = t.offset.x / this.flyTime;
    this._speedY = t.offset.y / this.flyTime;
  },
  onAnimFinished() {
    switch (this._state) {
      case n.Fly:
        this.onFlyEnd();
        break;
      case n.Ready:
        this.onReady();
        break;
      case n.Blast:
        this.removeSelf();
    }
  },
  onFlyEnd() {
    this._state = n.Ready;
    this.animation.play(this.readyAnim);
  },
  onReady() {
    this._state = n.Idle;
  },
  onTrigger() {
    this._state = n.Blast;
    this.animation.play(this.blastAnim);
  },
  onAttack() {
    var t = this.worldPosition;
    var e = {
      templateId: this.bombMagicUnit,
      position: t,
      launcher: this.launcher
    };
    MagicUnitMgr.newMagicUnit(e, this.launcher);
  },
  update(t) {
    if (BattleMgr && !BattleMgr.isPause) {
      if (this._state == n.Fly) {
        this.checkMove(t);
        this.updateZIndex();
      } else {
        this._state == n.Idle && this.checkEnemyIn();
      }
    }
  },
  checkMove(t) {
    var e = t * this._speedX;
    var i = t * this._speedY;
    this.node.x += e;
    this.node.y += i;
  },
  checkEnemyIn() {
    MonsterMgr.hadMonsterInRange(this.worldPosition, this.triggerRange) && this.onTrigger();
  }
});