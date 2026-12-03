cc.Class({
  extends: cc.Component,
  tcoId: null,
  callback: null,
  isChosen: null,
  properties: {
    descLabel: cc.RichText,
    iconBg: cc.Sprite,
    icon: cc.Sprite,
    button: cc.Button,
    animation: cc.Animation,
    recommend: cc.Node,
    inAnimName: "BattleTcoPanel_skillcard_in",
    outAnimName: "BattleTcoPanel_skillcard_close",
    clickAnimName: "BattleTcoPanel_skillcard_click"
  },
  init(t, e, i) {
    var n = this;
    this.tcoId = e.id;
    this.callback = i;
    var o = LanguageMgr.getLocalizedString("TcoDesc_" + this.tcoId);
    this.descLabel.string = "<outline color=black width=2><b>" + o + "</b></outline>";
    var a = ConfigMgr.getTcoConfig(this.tcoId);
    AssetMgr.loadIconTexture(this.iconBg, "skill/" + a.iconBg);
    AssetMgr.loadIconTexture(this.icon, "skill/" + a.icon);
    this.isChosen = false;
    this.animation.stop();
    this.button.node.x = -700;
    var s = .1 * t;
    if (e.isRecommend) {
      this.recommend.active = true;
    } else {
      this.recommend.active = false;
    }
    cc.tween(this.node).delay(s).call(function () {
      n.comeInScreen();
    }).start();
  },
  comeInScreen() {
    this.node.opacity = 255;
    this.button.interactable = true;
    this.animation.play(this.inAnimName);
    AudioMgr.playEffect("ui_draw_card");
  },
  onPressedOption() {
    this.isChosen = true;
    this.callback && this.callback(this.tcoId);
  },
  onOver() {
    if (this.node.active) {
      this.button.interactable = false;
      if (this.isChosen) {
        this.playChosenAnimation();
      } else {
        this.goOutScreen();
      }
    }
  },
  playChosenAnimation() {
    this.button.interactable = false;
    this.animation.play(this.clickAnimName);
  },
  goOutScreen() {
    this.button.interactable = false;
    this.animation.play(this.outAnimName);
  }
});