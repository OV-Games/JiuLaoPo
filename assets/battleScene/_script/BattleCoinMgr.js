cc.Class({
  extends: cc.Component,
  _coin: null,
  properties: {
    coin: {
      visible: false,
      get() {
        return this._coin;
      },
      set(t) {
        this._coin = t;
        this.updateCoin();
      }
    },
    coinLabel: cc.Label,
    coinIcon: cc.Node
  },
  onLoad() {
    window.BattleCoinMgr = this;
  },
  init(t, e) {
    t = t || {};
    e = e || Define.BATTLE_DEFAULT_COIN;
    if (Utils.isNull(t.coin)) {
      this.coin = e;
    } else {
      this.coin = t.coin;
    }
  },
  consumeCoint(t) {
    return !(this.coin < t || (this.coin -= t, 0));
  },
  addCoin(t) {
    t = Math.round(t);
    this.coin += t;
  },
  updateCoin() {
    this.coinLabel.string = this.coin;
    GlobalEvent.emit("BATTLE_COIN_UPDATE");
  },
  getSaveData() {
    return {
      coin: this.coin
    };
  },
  getCoinIconPosition() {
    return this.coinIcon.convertToWorldSpaceAR(cc.v2(0, 0));
  },
  onDestroy() {
    window.BattleCoinMgr = null;
  }
});