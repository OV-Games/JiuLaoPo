var $z1UiComponent = require("UiComponent");
var $z1BattleTcoOption = require("BattleTcoOption");
cc.Class({
  extends: $z1UiComponent,
  data: null,
  closeCallback: null,
  properties: {
    refreshBtnsPanel: cc.Node,
    btnRefresh: cc.Node,
    refreshTimesLabel: cc.Label,
    btnClaimAll: cc.Node,
    claimAllTimesLabel: cc.Label,
    optionList: [$z1BattleTcoOption]
  },
  onInit(t) {
    var e = this;
    var i = t.choices;
    this.initOptions(i);
    this.updateRefreshBtn();
    this.updateClaimAllBtn();
    this.canChoose = false;
    this.refreshBtnsPanel.active = false;
    cc.tween(this).delay(.8).call(function () {
      e.refreshBtnsPanel.active = true;
      e.canChoose = true;
      GlobalEvent.emit("ON_SHOW_BATTLE_TCO_PANEL");
    }).start();
  },
  initOptions(t) {
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      this.optionList[e].init(e, i, this.onChooseItem.bind(this));
    }
    AudioMgr.playEffect("ui_battle_tcoin");
  },
  onChooseItem(t) {
    var e = this;
    if (this.canChoose) {
      this.canChoose = false;
      this.refreshBtnsPanel.active = false;
      BattleTcoMgr.onChoseTco(t);
      this.optionList.forEach(function (t) {
        t.onOver();
      });
      AudioMgr.playEffect("ui_battle_tcochoice");
      cc.tween(this).delay(.6).call(function () {
        e.closePanel();
      }).start();
    }
  },
  onRefreshChoices(t) {
    var e = this;
    this.updateRefreshBtn();
    this.initOptions(t);
    cc.tween(this).delay(.8).call(function () {
      e.refreshBtnsPanel.active = true;
      e.canChoose = true;
    }).start();
  },
  updateRefreshBtn() {
    var t = Define.BATTLE_TCO_REFRESH_TIMES - BattleTcoMgr.refreshTimes;
    if (t <= 0) {
      this.btnRefresh.active = false;
    } else {
      this.btnRefresh.active = true;
      this.refreshTimesLabel.string = "剩余次数" + t + "/" + Define.BATTLE_TCO_REFRESH_TIMES;
    }
  },
  updateClaimAllBtn() {
    var t = Define.BATTLE_TCO_CLAIM_ALL_TIMES - BattleTcoMgr.claimAllTimes;
    if (t <= 0) {
      this.btnClaimAll.active = false;
    } else {
      this.btnClaimAll.active = true;
      this.claimAllTimesLabel.string = "剩余次数" + t + "/" + Define.BATTLE_TCO_CLAIM_ALL_TIMES;
    }
  },
  onPressedRefresh() {
    BattleTcoMgr.refreshOptions(this.refreshChoices.bind(this));
  },
  refreshChoices(t) {
    var e = this;
    if (t) {
      this.canChoose = false;
      this.refreshBtnsPanel.active = false;
      this.optionList.forEach(function (t) {
        t.onOver();
      });
      cc.tween(this).delay(.6).call(function () {
        e.onRefreshChoices(t);
      }).start();
    }
  },
  onPressedClaimAll() {
    BattleTcoMgr.calimAll(this.onClaimAll.bind(this));
  },
  onClaimAll() {
    var t = this;
    this.canChoose = false;
    this.refreshBtnsPanel.active = false;
    this.optionList.forEach(function (t) {
      t.isChosen = true;
      t.onOver();
    });
    AudioMgr.playEffect("ui_battle_tcochoice");
    cc.tween(this).delay(.6).call(function () {
      t.closePanel();
    }).start();
  }
});