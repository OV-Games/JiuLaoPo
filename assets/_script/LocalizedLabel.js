cc.Class({
  extends: cc.Component,
  label: null,
  properties: {
    strId: {
      tooltip: "文本id",
      default: ""
    },
    _strId: {
      tooltip: "文本id",
      get() {
        return this.strId || "";
      },
      set(t) {
        this.strId = t;
        "" != this.strId && this.updateLabel();
      }
    }
  },
  onLoad() {
    this.label = this.getComponent(cc.Label) || this.getComponent(cc.RichText);
    this.updateLabel();
    GlobalEvent.on("LANGUAGE_CHANGED", this.updateLabel, this);
    GlobalEvent.on("GAME_CONFIG_INITED", this.updateLabel, this);
  },
  updateLabel() {
    this.label && (Utils.isStringNull(this.strId) || (this.label.string = LanguageMgr.getLocalizedString(this.strId)));
  },
  setId(t) {
    this._strId = t;
    this.updateLabel();
  },
  onDestroy() {
    GlobalEvent.off("LANGUAGE_CHANGED", this.updateLabel, this);
    GlobalEvent.off("GAME_CONFIG_INITED", this.updateLabel, this);
  }
});