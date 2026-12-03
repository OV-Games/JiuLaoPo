cc.Class({
  extends: cc.Component,
  isPause: null,
  properties: {},
  onLoad() {
    this.isPause = false;
    cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    GlobalEvent.on("ON_START_BATTLE", this.onStartBattle, this);
  },
  onStartBattle() {
    this.isPause = false;
  },
  onKeyUp(t) {
    switch (t.keyCode) {
      case cc.macro.KEY.p:
        this.onPressedPause();
    }
  },
  onPressedPause() {
    this.isPause = !this.isPause;
    if (this.isPause) {
      BattleMgr.addPauseLock();
    } else {
      BattleMgr.releasePauseLock();
    }
  },
  onDestroy() {
    cc.systemEvent.off(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    GlobalEvent.off("ON_START_BATTLE", this.onStartBattle, this);
  }
});