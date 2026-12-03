var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  buffComponents: null,
  properties: {},
  onInit() {
    this._super();
    this.destroyAllBuffComponents();
  },
  onStartBattle() {
    this._super();
    if (this.buffComponents) {
      for (var t in this.buffComponents) {
        this.buffComponents[t].onStartBattle();
      }
    }
  },
  onBattleEnd() {
    this._super();
    if (this.buffComponents) {
      for (var t in this.buffComponents) {
        this.buffComponents[t].onBattleEnd();
      }
    }
  },
  onUse() {
    this._super();
    this.onEvent("ADD_BUFF", this.addBuff);
    this.onEvent("REMOVE_BUFF", this.removeBuff);
    this.onEvent("BUFF_COMPONENT_REMOVE", this.removeBuffComponent);
  },
  onUnuse() {
    this._super();
    this.offEvent("ADD_BUFF", this.addBuff);
    this.offEvent("REMOVE_BUFF", this.removeBuff);
    this.offEvent("BUFF_COMPONENT_REMOVE", this.removeBuffComponent);
    this.destroyAllBuffComponents();
  },
  destroyAllBuffComponents() {
    if (this.buffComponents) {
      for (var t in this.buffComponents) {
        this.buffComponents[t].destroy();
      }
    }
    this.buffComponents = {};
  },
  addBuff(t, e) {
    if (t) {
      var i = ConfigMgr.getBuffConfig(t);
      if (i) {
        e = e || 1;
        var n = this.buffComponents[t];
        if (!n) {
          if (!(n = this.owner.addBattleComponent(i.component))) {
            return void console.error("init buff component failed!", t);
          }
          n.init(t, i);
          this.buffComponents[t] = n;
        }
        n.addCount(e);
      } else {
        console.error("add buff error! no buff config:", t);
      }
    } else {
      console.error("add buff error! buff id is null");
    }
  },
  removeBuff(t, e) {
    var i = this.buffComponents[t];
    i && i.removeCount(e);
  },
  removeBuffComponent(t) {
    if (this.buffComponents[t]) {
      this.buffComponents[t] = undefined;
      delete this.buffComponents[t];
    }
  }
});