var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  buffId: null,
  config: null,
  fx: null,
  tagList: null,
  properties: {
    count: {
      visible: false,
      get() {
        return this._count || 0;
      },
      set(t) {
        this._count = t;
        this.onCountChanged();
      }
    },
    duration: {
      visible: false,
      get() {
        return this._duration || 0;
      },
      set(t) {
        this._duration = Math.max(0, t);
        this.onDurationChanged();
      }
    }
  },
  init(t, e) {
    this.buffId = t;
    this.config = e;
    this.tagList = [];
    Utils.isStringNull(e.tags) || (this.tagList = e.tags.split("|"));
    this.count = 0;
    this.config && !Utils.isStringNull(this.config.removeEvent) && this.onEvent(this.config.removeEvent, this.removeAll);
    this.config && !Utils.isStringNull(this.config.onAddEvent) && this.emitEvent(this.config.onAddEvent, this);
    this.onInit();
  },
  onInit() {},
  onStartBattle() {},
  onBattleEnd() {},
  parseParamList(t) {
    t.paramList || (t.paramList = {});
  },
  getParam(t) {
    this.config.paramList || this.parseParamList(this.config);
    return this.config.paramList[t];
  },
  addCount(t) {
    if (this.config) {
      var e = this.getCanAddCount(this.config, t);
      if (e > 0) {
        this.count += e;
        this.onAddCount(e);
      }
    }
  },
  getConfigDuration() {
    var t = this.config.duration || 0;
    for (var e = 0; e < this.tagList.length; e++) {
      var i = this.tagList[e];
      t += this.owner.getProperty(i + "BuffDuration");
    }
    return t;
  },
  getCanAddCount(t, e) {
    var i = e;
    var n = t.maxCount;
    var o = this.count;
    if (n) {
      if (o >= n) {
        i = 0;
      } else {
        o + e > n && (i = n - o);
      }
    }
    if (!Utils.isNull(t.duration)) {
      var s = this.getConfigDuration();
      if (this.duration) {
        if (t.isResetDuration) {
          this.duration = s;
        } else {
          this.duration += i * s;
        }
        i = 0;
      } else {
        if (t.isResetDuration) {
          this.duration = s;
        } else {
          this.duration = i * s;
        }
        i = 1;
      }
    }
    return i;
  },
  onCountChanged() {
    this.isShowCount && GlobalEvent.emit("ON_SHOWN_BUFF_COUNT_CHANGED", this.buffId, this.count);
  },
  onAddCount(t) {
    if (!(t <= 0)) {
      if (this.fx) {
        this.fx.playAnimation();
      } else {
        Utils.isStringNull(this.config.fxId) || this.addBuffFx(this.config.fxId);
      }
    }
  },
  update(t) {
    this.owner.isDead() || this.duration && this.duration > 0 && (this.duration -= t, this.duration <= 0 && this.owner.removeBuff(this.buffId));
  },
  checkNeedRemove() {
    this.count <= 0 && this.removeSelf();
  },
  removeCount(t) {
    var e = t = t || 1;
    this.count < t && (e = this.count);
    e > 0 && this.onRemoveCount(e);
    this.count -= e;
    this.checkNeedRemove();
  },
  removeAll() {
    this.removeCount(this.count);
  },
  onRemoveCount() {},
  addBuffFx(t) {
    var e = this;
    if (this.fx) {
      this.fx.playAnimation();
    } else {
      this.owner.showFx(t, {
        initCallback(t) {
          e.onFxInit(t);
        },
        removeCallback(t) {
          e.onFxRemove(t);
        }
      });
    }
  },
  onFxInit(t) {
    this.fx && this.fx.removeSelf();
    if (this.count <= 0) {
      t.removeSelf();
    } else {
      this.fx = t;
    }
  },
  onFxRemove(t) {
    t === this.fx && (this.fx = null);
  },
  onRemove() {
    GlobalEvent.emit("ON_BUFF_REMOVED", this.buffId);
  },
  removeSelf() {
    this.fx && this.fx.removeSelf();
    this.config && !Utils.isStringNull(this.config.onRemoveEvent) && this.emitEvent(this.config.onRemoveEvent, this);
    this.onRemove();
    this.emitEvent("BUFF_COMPONENT_REMOVE", this.buffId, this);
    this.destroy();
  }
});