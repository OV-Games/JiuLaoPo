var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    paoWuPanel: cc.Node,
    paoWuBtnSprite: cc.Node,
    subGamePanel: cc.Node,
    subGameBtnSprite: cc.Node
  },
  onInit() {
    var t = PlatformUtils.getLaunchSubGames();
    if (t && "paowu" == t) {
      this.onPressedPaoWu();
    } else {
      this.onPressedSubGame();
      this.paoWuBtnSprite.active = false;
      this.subGameBtnSprite.active = false;
    }
  },
  onPressedSubGame() {
    this.subGamePanel.active = true;
    this.paoWuPanel.active = false;
    this.subGameBtnSprite.color = cc.Color.WHITE;
    this.paoWuBtnSprite.color = new cc.Color(200, 200, 200);
  },
  onPressedPaoWu() {
    this.subGamePanel.active = false;
    this.paoWuPanel.active = true;
    this.subGameBtnSprite.color = new cc.Color(200, 200, 200);
    this.paoWuBtnSprite.color = cc.Color.WHITE;
  }
});