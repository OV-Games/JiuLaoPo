var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  currAnim: null,
  currTimeScale: null,
  isAnimFinished: null,
  properties: {
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    },
    normalMaterial: cc.Material,
    grayMaterial: cc.Material
  },
  onLoad() {
    this.onEvent("ON_STATE_CHANGED", this.onStateChanged);
    this.onEvent("ON_PAUSE", this.onPause);
    this.onEvent("ON_RESUME", this.onResume);
    this.spineSkeleton.setCompleteListener(this.onAnimEnd.bind(this));
    this.spineSkeleton.setEventListener(this.onAnimEvent.bind(this));
  },
  onInit() {
    this._super();
    this.currTimeScale = 1;
    if (this.owner.entityType === Define.ENTITY_TYPE.HERO) {
      this.playAnimByState(Define.ROLE_STATE.DOWN);
    } else {
      this.playAnimByState(Define.ROLE_STATE.IDLE);
    }
  },
  onPause() {
    this.spineSkeleton.timeScale = 0;
  },
  onResume() {
    this.spineSkeleton.timeScale = this.currTimeScale;
  },
  onAnimEnd(t) {
    var e = t.animation ? t.animation.name : "";
    if (e === this.currAnim) {
      this.isAnimFinished = true;
      this.emitEvent("ON_ANIM_END", e);
    }
  },
  onAnimEvent(t, e) {
    switch (e.data.name) {
      case "on_attack":
        this.emitEvent("ON_ANIM_ATTACK");
    }
  },
  onStateChanged(t, e) {
    if (this.grayMaterial && this.normalMaterial) {
      if (e === Define.ROLE_STATE.DEAD) {
        this.spineSkeleton.setMaterial(0, this.grayMaterial);
        this.spineSkeleton.markForRender(true);
      } else {
        this.spineSkeleton.setMaterial(0, this.normalMaterial);
        this.spineSkeleton.markForRender(true);
      }
    }
    this.playAnimByState(e);
  },
  playAnimByState(t) {
    var e = this.spineSkeleton.animation;
    var i = false;
    var n = null;
    var o = 0;
    switch (t) {
      case Define.ROLE_STATE.IDLE:
        n = this.owner.config.idleAnim || "idle_1";
        i = true;
        break;
      case Define.ROLE_STATE.DOWN:
        n = this.owner.config.downAnim || "down_1";
        i = true;
        break;
      case Define.ROLE_STATE.JUMP:
        n = this.owner.config.jumpAnim || "jump_1";
        i = true;
        break;
      case Define.ROLE_STATE.WALK:
        n = this.owner.config.walkAnim || "walk";
        i = true;
        break;
      case Define.ROLE_STATE.RELOAD:
        n = this.owner.config.reloadAnim || "reload_1";
        i = true;
        break;
      case Define.ROLE_STATE.ATTACK:
        n = this.owner.config.attackAnim || "attack";
        o = this.owner.getProperty(Define.BATTLE_PROPERTY.attackInterval) + .1;
        i = false;
        break;
      case Define.ROLE_STATE.DEAD:
        n = this.owner.config.deadAnim || "dead_1";
        i = false;
        break;
      case Define.ROLE_STATE.HIT:
        n = this.owner.config.hitAnim || "hit_1";
        i = false;
    }
    if (n) {
      t !== Define.ROLE_STATE.HIT && e && e !== n && this.spineSkeleton.setMix(e, n, .1);
      this.playAnim(n, i, o);
    }
  },
  playAnim(t, e, i) {
    // console.log("播放1");
    this.isAnimFinished = false;
    this.currAnim = t;
    if (this.spineSkeleton) {
      if (i && i > 0) {
        this.spineSkeleton.setAnimation(0, t, e).animation.duration, this.currTimeScale = 1;
      } else {
        this.currTimeScale = 1, this.spineSkeleton.setAnimation(0, t, e);
      }
      this.spineSkeleton.timeScale = this.currTimeScale;
    }
    // console.log("播放2");
  }
});