var $z1NavigationPage = require("NavigationPage");
cc.Class({
  extends: $z1NavigationPage,
  restCardList: null,
  unlockCardList: null,
  battleCardList: null,
  showState: null,
  properties: {
    restCardLayout: cc.Layout,
    unlockCardLayout: cc.Layout,
    rootLayout: cc.Layout,
    battleCardRoot: cc.Node,
    column: 4,
    btnSetBattle: cc.Node,
    btnSetRest: cc.Node,
    battleCountLabel: cc.RichText
  },
  onLoad() {
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.showState = false;
    this.restCardList = [];
    this.unlockCardList = [];
    this.battleCardList = [];
    GlobalEvent.on("CARD_UPGRADE", this.onCardStateChange, this);
    GlobalEvent.on("CARD_SET_BATTLE", this.onCardStateChange, this);
  },
  beforeOpen() {
    this.updateCards();
    this.setStateBtnActive(false);
    GlobalEvent.emit("CARD_PANEL_READY_OPEN");
    GlobalEvent.on("CURR_STAGE_CHANGED", this.updateCards, this);
  },
  updateCards() {
    this.updateBattleCards();
    this.updateRestCards();
    this.updateUnlockCards();
  },
  onCardStateChange() {
    this.updateBattleCards();
    this.updateRestCards();
  },
  updateBattleCards() {
    var t = this;
    var e = this.CardMgr.getBattleCardList();
    this.removeAllCards(this.battleCardList);
    for (var i = 0; i < e.length; i++) {
      this.CardMgr.addCard(this.battleCardRoot, "roleCard", {
        id: e[i],
        state: Define.CARD_STATE.battle,
        showState: this.showState
      }, function (e) {
        t.battleCardList.push(e);
      });
    }
    this.battleCountLabel.string = this.CardMgr.getBattleCardCountStr();
  },
  updateCardList(t, e, i, o) {
    var n = Math.ceil(t.length / this.column);
    var a = 245;
    this.removeAllCards(i);
    for (var s = 0; s < t.length; s++) {
      this.CardMgr.addCard(e.node, "roleCard", {
        id: t[s],
        state: o,
        showState: this.showState
      }, function (t) {
        i.push(t);
        a = t.node.height;
      });
    }
    if (n > 0) {
      var r = n * (a + e.spacingY) + e.paddingTop + e.paddingBottom;
      e.node.setContentSize(e.node.width, r);
    } else {
      e.node.setContentSize(e.node.width, 0);
    }
  },
  updateRestCards() {
    var t = this.CardMgr.getRestCardList();
    this.updateCardList(t, this.restCardLayout, this.restCardList, Define.CARD_STATE.rest);
  },
  updateUnlockCards() {
    var t = this.CardMgr.getUnlockCardList();
    this.updateCardList(t, this.unlockCardLayout, this.unlockCardList, Define.CARD_STATE.unlock);
  },
  ChangeCardState(t, e, i) {
    if (t) {
      GlobalEvent.emit("OPEN_SET_BATTLE");
    } else {
      if (!this.checkCanQuitSetBattle(i)) {
        return;
      }
      GlobalEvent.emit("OPEN_QUIT_SET");
    }
    e && GlobalEvent.emit("MODULE_SET_LOCK" + this.node.name, t, this.checkLocked.bind(this));
    this.setStateBtnActive(t);
    this.showState = t;
  },
  checkCanQuitSetBattle(t) {
    if (!this.CardMgr.IsFull()) {
      if (t) {
        var e = LanguageMgr.getLocalizedString("card_not_full");
        Utils.showTip(e);
      }
      return false;
    }
    return true;
  },
  checkLocked() {
    this.checkCanQuitSetBattle(true);
  },
  setStateBtnActive(t) {
    this.btnSetBattle.active = !t;
    this.btnSetRest.active = t;
  },
  setBattle() {
    AudioMgr.playEffect("ui_main_lineup");
    this.ChangeCardState(true, true);
    GlobalEvent.emit("ENTER_EDIT_MODE");
  },
  setRest() {
    AudioMgr.playEffect("ui_main_lineup");
    this.ChangeCardState(false, true, true);
    GlobalEvent.emit("EXIT_EDIT_MODE");
  },
  onOpened() {
    GlobalEvent.emit("CARD_PANEL_OPENED");
  },
  onClosed() {
    GlobalEvent.off("CURR_STAGE_CHANGED", this.updateCards, this);
    this.ChangeCardState(false);
  },
  removeAllCards(t) {
    for (var e in t) {
      var i = t[e];
      this.CardMgr.removeCard(i.node, "roleCard");
    }
    t.length = 0;
  }
});