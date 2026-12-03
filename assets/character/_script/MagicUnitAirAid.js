var $z1MagicUnit = require("MagicUnit");
cc.Class({
  extends: $z1MagicUnit,
  timer: null,
  bombCount: null,
  isStartBomb: null,
  bombInterval: null,
  properties: {
    bombMagicUnit: "",
    bombNode: cc.Node,
    bombDuration: .6,
    attackRange: 120
  },
  init(t, e) {
    this._super(t, e);
    t.extraData = t.extraData || {};
    this.bombCount = t.extraData.bombCount || 1;
    this.isStartBomb = false;
    this.bombInterval = this.bombDuration / (this.bombCount - 1);
  },
  onStartBomb() {
    this.isStartBomb = true;
    this.onAttack();
    this.timer = this.bombInterval;
  },
  update(t) {
    if (BattleMgr && !BattleMgr.isPause && this.isStartBomb && this.timer > 0) {
      this.timer -= t;
      if (this.timer <= 0) {
        this.onAttack(), this.timer += this.bombInterval;
      }
    }
  },
  getAttackPosition() {
    return this.bombNode.convertToWorldSpaceAR(cc.v2(0, 0));
  },
  onAttack() {
    var t = this.getAttackPosition();
    var e = {
      templateId: this.bombMagicUnit,
      position: t,
      launcher: this.launcher
    };
    MagicUnitMgr.newMagicUnit(e, this.launcher);
  }
});