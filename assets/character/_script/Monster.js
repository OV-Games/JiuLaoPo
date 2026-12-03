var $z1BattleEntity = require("BattleEntity");
cc.Class({
  extends: $z1BattleEntity,
  properties: {},
  onInit() {
    this.armor = 0;
    this.setHpFull();
    this._super();
    this.node.scale = this.config.scale || 1;
  },
  onUse() {
    this._super();
    if (this.data.buffList) {
      for (var t = 0; t < this.data.buffList.length; t++) {
        var e = this.data.buffList[t];
        this.addBuff(e);
      }
    }
  },
  onDead() {
    this._super();
    this.removeSelf();
    this.showDeadFx();
    !this.isSelfKill && window.BattleTcoMgr && BattleTcoMgr.addExp(this.config.tcoExp || 0);
  },
  onHitTarget() {},
  showDeadFx() {
    if (BattleMgr.isSubBattle()) {
      var t = {
        position: this.worldPosition,
        zIndex: this.node.zIndex + 1,
        dir: Utils.getRightDir(),
        angle: 90
      };
      this.showFx(this.config.deadFx, t);
    } else {
      var e = {
        position: this.worldPosition,
        zIndex: this.node.zIndex + 1,
        dir: this.backDir
      };
      this.showFx(this.config.deadFx, e);
    }
  },
  showDamageNum(t, e) {
    if (BattleMgr.isSubBattle()) {
      var i = Define.SUB_DAMAGE_NUMBER_SWITCH[BattleMgr.stageType];
      i && "object" == typeof i && (i = i[BattleMgr.stageIndex]);
      if (i) {
        var n = {
          tip: t = Math.round(t),
          position: cc.v2(this.node.x, this.node.y + 50),
          zIndex: this.node.zIndex + 1
        };
        if (e) {
          this.showFx("damageNumCritLoong", n);
        } else {
          this.showFx("damageNumLoong", n);
        }
      }
    } else {
      this._super(t, e);
    }
  },
  onRemove() {
    this._super();
    MonsterMgr.onMonsterOver(this);
  }
});