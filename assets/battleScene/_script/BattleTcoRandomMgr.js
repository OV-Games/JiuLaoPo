var $z1TcoRandomMgr = require("TcoRandomMgr");
cc.Class({
  extends: $z1TcoRandomMgr,
  unlockedOptionList: null,
  currOptions: null,
  CardMgr: null,
  properties: {},
  onLoad() {
    this.CardMgr = Utils.getRootModel("CardMgr");
  },
  init() {
    this._super();
    this.StageMgr = Utils.getRootModel("StageMgr");
  },
  isTcoCanUse(t) {
    return this.isCardInBattle(t) && this._super(t);
  },
  checkUnlockCondition(t, e) {
    return this.CardMgr.getCardLevel(t) >= e;
  },
  isCardInBattle(t) {
    return "card" !== t.type || this.CardMgr.isCardInBattle(t.target);
  },
  getRandomChoices() {
    var t = this.StageMgr.getCurrStage();
    var e = BattleMgr.stageIndex;
    if (1 == t && 1 == e) {
      switch (BattleTcoMgr.getTcoCount()) {
        case 0:
          return [{
            id: "tco_hero2_1",
            isRecommend: true
          }, {
            id: "tco_support_3"
          }, {
            id: "tco_support_4"
          }];
      }
    }
    return this._getRandomChoices(this.currOptions, 3);
  },
  _isCardInBattlefield(t) {
    var e = BattleCardMgr.cardList;
    for (var i in e) {
      if (e[i].cardId == t) {
        return true;
      }
    }
    return false;
  },
  isTcoValid(t) {
    var e = t.type;
    var i = t.quality;
    return "card" == e && this._isCardInBattlefield(t.target) || "common" == e && ("blue" == i || "purple" == i);
  }
});