var $z1BattleEntity = require("BattleEntity");
cc.Class({
  extends: $z1BattleEntity,
  animFinished: null,
  launcher: null,
  properties: {
    animation: cc.Animation
  },
  onLoad() {
    this.animation.on("finished", this.onAnimFinished, this);
  },
  init(t, e) {
    this._super(t, e);
    this.node.angle = t.angle || 0;
    this.node.scale = e.scale || 1;
    this.launcher = t.launcher;
    this.animFinished = false;
    this.animation.play();
  },
  onAnimFinished() {
    this.animFinished = true;
    this.checkOver();
  },
  checkOver() {
    this.animFinished && this.removeSelf();
  },
  pause() {
    this._super();
    this.animation.pause();
  },
  resume() {
    this._super();
    this.animation.resume();
  },
  update() {
    BattleMgr.isInBattle() && !BattleMgr.isPause && this.updateZIndex();
  },
  updateZIndex() {
    var t = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y) + (this.config.zIndexOffset || 0);
    this.node.zIndex = t;
  },
  onHitTarget(t, e) {
    this.launcher.onHitTarget(t, e);
  },
  playSound(t) {
    AudioMgr.playEffect(t);
  },
  onRemove() {
    this._super();
    MagicUnitMgr.onMagicUnitOver(this);
  }
});