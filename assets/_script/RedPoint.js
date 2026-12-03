cc.Class({
  extends: cc.Component,
  isDirty: null,
  dataModule: null,
  properties: {
    path: "",
    updateEvent: [cc.String],
    redPoint: cc.Node,
    redPointLabel: cc.Label,
    unlockModuleName: "",
    clearOnOpen: false
  },
  onLoad() {
    var t = this;
    this.RedPointMgr = Utils.getRootModel("RedPointMgr");
    this.updateEvent.forEach(function (e) {
      GlobalEvent.on(e, t.onUpdateEvent, t);
    });
    this.isDirty = false;
    Utils.isStringNull(this.unlockModuleName) || GlobalEvent.on(this.unlockModuleName + "_UNLOCK", this.onUpdateEvent, this);
    this.RedPointMgr.registRedPointUpdateCallback(this.path, this.updateRedPointCount.bind(this));
  },
  start() {
    this.updateRedPointCount();
  },
  update() {
    if (this.isDirty) {
      this.updateRedPointCount();
      this.RedPointMgr.onRedPointUpdate(this.path);
      this.isDirty = false;
    }
  },
  onUpdateEvent() {
    this.isDirty = true;
  },
  updateRedPointCount() {
    if (Utils.isStringNull(this.unlockModuleName) || ModuleUnlockMgr.isModuleUnlock(this.unlockModuleName)) {
      var t = this.RedPointMgr.getRedPointCount(this.path);
      if (t > 0) {
        this.redPoint.active = true;
        this.redPointLabel && (this.redPointLabel.string = t);
      } else {
        this.redPoint.active = false;
      }
    } else {
      this.redPoint.active = false;
    }
  },
  onPressed() {
    if (this.clearOnOpen) {
      cc.sys.localStorage.setItem(this.path, Utils.getDateNumber());
      this.isDirty = true;
    }
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});