var $z1HeroAI = require("HeroAI");
cc.Class({
  extends: $z1HeroAI,
  magazine: null,
  stateComponent: null,
  target: null,
  attackRange: null,
  targetYList: null,
  properties: {
    aimX: 610,
    intervalY: 100
  },
  onInit() {
    this._super();
    this.magazine = this.owner.getProperty("magazine");
    this.initAttackRange();
    this.updateAttackProgress();
    this.attackCD = 0;
    this.reloadCD = 0;
  },
  onStartBattle() {
    this._super();
    this.initAttackRange();
    this.magazine = this.owner.getProperty("magazine");
    this.attackCD = 0;
    this.reloadCD = 0;
    this.updateAttackProgress();
  },
  update(t) {
    if (!BattleMgr.isPause) {
      this.checkReloadCD(t);
      BattleMgr.isInBattle() && (this.owner.isDead() || (this.checkAttackCD(t), this.attackCD <= 0 && this.magazine > 0 && this.stateComponent.canSwitchState(Define.ROLE_STATE.ATTACK) && (this.target = MonsterMgr.getRandomMonster(this.owner.worldPosition, this.attackRange), this.target || TeamEnergyMgr.isEnergyEffective() ? this.setToAttack() : this.setToIdle())));
    }
  },
  onAnimAttack() {
    if (this.target) {
      this.shoot(this.target.worldPosition);
    } else {
      var t = this.owner.worldPosition;
      var e = cc.v2(t.x + 600, t.y);
      this.shoot(e);
    }
  },
  setToIdle() {
    this.stateComponent.switchState(Define.ROLE_STATE.DOWN);
  },
  shoot(t) {
    t.x = this.aimX;
    var e = this.owner.getProperty("bulletCount");
    e > 0 && this.fire(t, e);
  },
  fire(t, e) {
    var i = this.owner.getProperty("targetCount", 1);
    if (i > 1) {
      var n = .5 * this.intervalY * (i - 1);
      for (var o = 0; o < i; o++) {
        this.shootBullet(new cc.v2(this.aimX, t.y + n), e);
        n -= this.intervalY;
      }
    } else {
      this.shootBullet(t, e);
    }
    AudioMgr.playEffect(this.owner.config.fireSound);
    if (!TeamEnergyMgr.isEnergyEffective()) {
      this.magazine -= 1;
      this.updateAttackProgress();
    }
  },
  shootBullet(t, e) {
    var i = {
      templateId: this.owner.config.bullet,
      position: t,
      extraData: {
        bombCount: e
      }
    };
    MagicUnitMgr.newMagicUnit(i, this.owner);
  },
  getBulletAngle() {
    var t = 10 * this.owner.getProperty("scatterAngle");
    return (Utils.random(0, 2 * t) - t) / 10;
  },
  reloadBullet() {
    this.stateComponent.switchState(Define.ROLE_STATE.RELOAD);
    this.reloadTime = this.owner.getProperty("reloadTime");
    this.reloadCD = this.reloadTime;
    this.updateAttackProgress();
  },
  reloadOver() {
    this.setToIdle();
    this.magazine = this.owner.getProperty("magazine");
  },
  updateAttackProgress() {
    if (this.reloadCD <= 0) {
      this.attackProgress.progress = this.magazine / this.owner.getProperty("magazine");
    } else {
      this.attackProgress.progress = 1 - this.reloadCD / this.reloadTime;
    }
  },
  onAttackEnd() {
    if (this.magazine <= 0) {
      this.reloadBullet();
    } else {
      this.setToIdle();
    }
  }
});