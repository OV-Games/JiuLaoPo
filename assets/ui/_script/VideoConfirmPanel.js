var $z1UiComponent = require("UiComponent");
var $z1AdIcon = require("AdIcon");
cc.Class({
  extends: $z1UiComponent,
  confirmCallback: null,
  cancelCallback: null,
  closeCallback: null,
  properties: {
    contentLabel: cc.RichText,
    confirmLabel: cc.Label,
    titleLabel: cc.Label,
    adIcon: $z1AdIcon
  },
  onInit(t) {
    this.confirmCallback = t.confirmCallback;
    this.cancelCallback = t.cancelCallback;
    this.titleLabel.string = t.title || "提示";
    this.contentLabel.string = t.content || "";
    this.confirmLabel.string = t.confirmText || "免费";
    this.isBattleAd = t.isBattleAd || false;
    this.adIcon.setIcon(this.isBattleAd);
  },
  onConfirm() {
    this.closeCallback = this.confirmCallback;
    this.closePanel();
  },
  onCancel() {
    this.closeCallback = this.cancelCallback;
    this.closePanel();
  },
  onClosed() {
    this.closeCallback && this.closeCallback();
  }
});