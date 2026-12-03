var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  stateComponent: null,
  animationComponent: null,
  properties: {
    anim: cc.Animation,
    hitAnim: "",
    normalAnim: "",
    loopCount: 3
  },
  onInit() {
    this._super();
    this.stateComponent = this.getComponent("StateComponent");
    this.animationComponent = this.getComponent("SpineAnimComponent");
  },
  onUse() {
    this._super();
    this.onEvent("ON_LOONG_HEAD_HIT", this.onLoongNodeRemove, this);
    this.onEvent("ON_ANIM_END", this.onAnimEnd);
  },
  onUnuse() {
    this._super();
    this.offEvent("ON_LOONG_HEAD_HIT", this.onLoongNodeRemove, this);
    this.offEvent("ON_ANIM_END", this.onAnimEnd);
  },
  onLoongNodeRemove() {
    if (this.anim) {
      this.playHitAnim();
    } else {
      this.onHit();
    }
  },
  playHitAnim() {
    if (this.hitAnim) {
      this.currentLoop = 0;
      this.anim.on("finished", this.onAnimationFinished, this);
      this.anim.play(this.hitAnim);
    }
  },
  onAnimationFinished() {
    this.currentLoop += 1;
    if (this.currentLoop < this.loopCount) {
      this.anim.play(this.hitAnim);
    } else {
      this.anim.off("finished", this.onAnimationFinished, this);
      this.normalAnim && this.anim.play(this.normalAnim);
    }
  },
  onHit() {
    this.stateComponent.switchState(Define.ROLE_STATE.HIT);
  },
  onHitAnd() {
    this.stateComponent.switchState(Define.ROLE_STATE.IDLE);
  },
  onAnimEnd() {
    if (BattleMgr.isInBattle()) {
      switch (this.stateComponent.state) {
        case Define.ROLE_STATE.HIT:
          this.onHitAnd();
      }
    }
  }
});