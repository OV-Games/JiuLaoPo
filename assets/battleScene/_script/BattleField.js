cc.Class({
  extends: cc.Component,
  properties: {
    groundLayer: cc.Node,
    battleModelLayer: cc.Node,
    topLayer: cc.Node,
    uiLayer: cc.Node,
    bgList: {
      default: [],
      type: cc.Sprite
    }
  },
  onLoad() {
    window.BattleField = this;
    GlobalEvent.on("SWITCH_BAG_MODE", this.onGotoBag, this);
    GlobalEvent.on("SWITCH_BATTLE_MODE", this.onGotoBattle, this);
  },
  init(t) {
    var e = this;
    this.node.x = 0;
    AssetMgr.loadSpriteFrame(Define.BUNDLE.BATTLE_SCENE, "texture/" + t.battleBg, function (t, i) {
      t || e.bgList.forEach(function (t) {
        t.spriteFrame = i;
      });
    });
  },
  onGotoBattle() {},
  onGotoBag() {},
  onDestroy() {
    window.BattleField = null;
    GlobalEvent.off("SWITCH_BAG_MODE", this.switchToBagMode, this);
    GlobalEvent.off("SWITCH_BATTLE_MODE", this.switchToBattleMode, this);
  }
});