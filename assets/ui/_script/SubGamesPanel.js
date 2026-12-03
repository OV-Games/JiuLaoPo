var $z1UiComponent = require("UiComponent");
var $z1SubGamesBtn = require("SubGamesBtn");
cc.Class({
  extends: $z1UiComponent,
  positions: null,
  isChosen: null,
  subGame: null,
  cancelCallback: null,
  closeCallback: null,
  properties: {
    btns: [$z1SubGamesBtn]
  },
  onInit(t) {
    this.subGame = t.subGame;
    this.cancelCallback = t.cancelCallback;
    this.closeCallback = null;
    for (var e = 0; e < this.btns.length; e++) {
      var i = this.btns[e];
      i.init(this.onPressedSubGame.bind(this), this.subGame == i.stageType);
    }
  },
  onPressedSubGame(t, e) {
    if (this.subGame === t) {
      this.startSubBattle(t, e);
    } else {
      var i = Define.SUB_BATTLE_UNLOCK_STAGE[t] || 3;
      UiTipMgr.showTip("主线通过第" + i + "关后可解锁");
    }
  },
  startSubBattle(t, e) {
    GlobalEvent.emit("CLOSE_ALL_UI_PANEL");
    GlobalEvent.emit("SHOW_MASK_ALL");
    GlobalEvent.emit("BEFORE_GOTO_BATTLE", t, e);
    Utils.loadSceneWithTransform(Define.SUB_SCENE_NAME[t], Define.SUB_LOADING_TYPE[t], function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", t, e);
    });
  },
  onCancel() {
    this.closeCallback = this.cancelCallback;
    this.closePanel();
  },
  onClosed() {
    this.closeCallback && this.closeCallback();
  }
});