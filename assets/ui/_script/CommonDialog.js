var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  confirmCallback: null,
  cancelCallback: null,
  closeCallback: null,
  properties: {
    contentLabel: cc.Label,
    confirmLabel: cc.Label,
    titleLabel: cc.Label,
    cancelLabel: cc.Label,
    closeBtn: cc.Node
  },
  onInit(t) {
    this.confirmCallback = t.confirmCallback;
    this.cancelCallback = t.cancelCallback;
    this.titleLabel.string = t.title || "提示";
    this.contentLabel.string = t.content || "";
    this.confirmLabel.string = t.confirmText || "确定";
    this.cancelLabel.string = t.cancelText || "取消";
    if (t.needClose) {
      this.closeBtn.active = true;
    } else {
      this.closeBtn.active = false;
    }
    GlobalEvent.on("UI_PANEL_OPENED_GuideMaskPanel", this.closePanel, this);
  },
  onOpened() {
    UiMgr.isUiOpened("GuideMaskPanel") && this.closePanel();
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
    GlobalEvent.off("UI_PANEL_OPENED_GuideMaskPanel", this.closePanel, this);
  }
});