var $z1BattleRole = require("BattleRole");
cc.Class({
  extends: $z1BattleRole,
  isFollow: null,
  isFollowDir: null,
  offsetPos: null,
  duration: null,
  playAnimOnLoad: null,
  removeOnAnimOver: null,
  animationName: null,
  config: null,
  launcher: null,
  lifeTime: null,
  properties: {
    animation: cc.Animation
  },
  onLoad() {
    this.animation.on(cc.Animation.EventType.FINISHED, this.onAnimFinished, this);
  },
  init(t, e) {
    this._super(t);
    this.launcher = t.launcher;
    this.useCache = t.useCache;
    if (e.randomAngle) {
      this.node.angle = Utils.random(0, 360);
    } else {
      this.node.angle = t.angle || 0;
    }
    this.isPause = false;
    var i = e.x || 0;
    var n = e.y || 0;
    if (t.position) {
      this.node.x = t.position.x + i;
      this.node.y = t.position.y + n;
    } else {
      this.node.x = i;
      this.node.y = n;
    }
    this.node.scale = e.scale || 1;
    this.config = e;
    this.isFollow = e.isFollow;
    this.isFollowDir = e.isFollowDir;
    this.playAnimOnLoad = e.playAnimOnLoad;
    this.removeOnAnimOver = e.removeOnAnimOver;
    this.duration = e.lifeTime || -1;
    this.isFollow && this.launcher && this.launcher.node && (this.offsetPos = cc.v2(t.position.x - this.launcher.node.x, t.position.y - this.launcher.node.y));
    if (t.zIndex) {
      this.node.zIndex = t.zIndex;
    } else if (e.zIndex) {
      this.node.zIndex = e.zIndex;
    } else {
      this.node.zIndex = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y);
    }
    e.isOnHpBar && (this.dir = Utils.getRightDir());
    this.animationName = e.animationName;
    this.removeCallback = t.removeCallback;
    t.initCallback && t.initCallback(this);
  },
  onAddToScene() {
    if (this.playAnimOnLoad) {
      this.playAnimation(this.animationName);
    } else {
      this.hideEffect();
    }
  },
  hideEffect() {
    this.spriteNode.active = false;
  },
  update(t) {
    if (!this.isPause) {
      if (this.isFollow && this.launcher && this.launcher.node) {
        this.node.x = this.launcher.node.x + this.offsetPos.x, this.node.y = this.launcher.node.y + this.offsetPos.y;
      }
      this.isFollowDir && this.launcher && (this.dir = this.launcher.dir);
      if (this.duration && this.duration > 0) {
        this.duration -= t, this.duration <= 0 && this.removeSelf();
      }
    }
  },
  onAnimFinished() {
    if (this.removeOnAnimOver) {
      this.removeSelf();
    } else {
      this.hideEffect();
    }
  },
  playAnimation(t, e) {
    this.spriteNode.active = true;
    var i = this.animation.play(t);
    if (e) {
      if (e.speed) {
        i.speed = e.speed;
      } else if (e.duration) {
        i.speed = i.duration / e.duration;
      } else {
        e.maxTime && i.duration > e.maxTime && (i.speed = i.duration / e.maxTime);
      }
    }
  },
  pause() {
    this._super();
    this.animation.pause();
  },
  resume() {
    this._super();
    this.animation.resume();
  },
  playSound(t) {
    AudioMgr.playEffect(t);
  },
  onRemove() {
    this._super();
    BattleFxMgr.onBattleFxRemove(this.config.prefab, this);
    this.removeCallback && this.removeCallback();
  }
});