cc.Class({
  extends: cc.Component,
  owner: null,
  properties: {},
  init() {},
  setOwner(t) {
    this.owner = t;
  },
  onInit() {},
  onStartBattle() {},
  onBattleEnd() {},
  onUse() {},
  onUnuse() {},
  onEvent(t, e) {
    this.node && this.node.on(t, e, this);
  },
  onceEvent(t, e) {
    this.node && this.node.once(t, e, this);
  },
  offEvent(t, e) {
    this.node && this.node.off(t, e, this);
  },
  emitEvent(t, e, i, n, o, s) {
    this.node && this.node.emit(t, e, i, n, o, s);
  },
  offAllEvents() {
    this.node && this.node.targetOff(this);
  }
});