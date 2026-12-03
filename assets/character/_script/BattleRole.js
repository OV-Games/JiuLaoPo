cc.Class({
  extends: cc.Component,
  prefab: null,
  modelScale: null,
  isUnregistEvents: null,
  pauseTimer: null,
  isPause: null,
  properties: {
    rootNode: cc.Node,
    spriteNode: cc.Node,
    dir: {
      visible: false,
      get() {
        return this._dir || Utils.getRightDir();
      },
      set(t) {
        if (this._dir !== t) {
          this._dir = t;
          this.updateSpriteDir();
        }
      }
    },
    backDir: {
      visible: false,
      get() {
        return this.getBackDir(this.dir);
      }
    }
  },
  init(t) {
    this.templateId = t.templateId;
    this.prefab = t.prefab;
    this.dir = t.dir || Utils.getRightDir();
    this.modelScale = t.scale || 1;
    this.pauseTimer = 0;
    this.isPause = false;
    this.registEvents();
    this.isInited = true;
  },
  updateSpriteDir() {
    if (this.spriteNode) {
      if (this.dir.x > 0) {
        this.spriteNode.scaleX = Math.abs(this.spriteNode.scaleX);
      } else {
        this.spriteNode.scaleX = -1 * Math.abs(this.spriteNode.scaleX);
      }
    }
  },
  registEvents() {
    GlobalEvent.on("ON_BATTLE_PAUSE", this.onBattlePause, this);
    GlobalEvent.on("ON_BATTLE_RESUME", this.onBattleResume, this);
    this.isUnregistEvents = false;
  },
  unregistEvents() {
    this.offAllEvents();
    GlobalEvent.targetOff(this);
    this.isUnregistEvents = true;
  },
  turnBack() {
    this.dir = this.backDir;
  },
  getBackDir(t) {
    return cc.v2(-1 * t.x, -1 * t.y);
  },
  onBattlePause() {
    this.pause();
  },
  onBattleResume() {
    this.onResume();
  },
  onPause() {
    this.pauseTimer > 0 && !this.isPause && this.pause();
  },
  onResume() {
    this.pauseTimer <= 0 && this.isPause && this.resume();
  },
  pauseForTime(t, e) {
    if (e) {
      this.pauseTimer = t;
    } else {
      this.pauseTimer += t;
    }
    this.onPause();
  },
  pause() {
    this.isPause = true;
    this.emitEvent("ON_PAUSE");
  },
  resume() {
    this.isPause = false;
    this.emitEvent("ON_RESUME");
  },
  onEvent(t, e, i) {
    undefined === i && (i = this);
    this.node.on(t, e, i);
  },
  offEvent(t, e, i) {
    undefined === i && (i = this);
    this.node.off(t, e, i);
  },
  emitEvent(t, e, i, n, o, s) {
    this.node.emit(t, e, i, n, o, s);
  },
  offAllEvents() {
    this.node.targetOff(this);
  },
  removeSelf() {
    this.isInited = false;
    this.unregistEvents();
    this.emitEvent("ON_REMOVE");
    this.onRemove();
  },
  onRemove() {},
  getSpritePosition() {
    if (this.spriteNode) {
      return this.spriteNode.convertToWorldSpaceAR(cc.v2(0, 0));
    } else {
      return this.node.position;
    }
  },
  onDestroy() {
    this.isUnregistEvents || this.unregistEvents();
  }
});