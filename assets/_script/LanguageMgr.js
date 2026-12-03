cc.Class({
  extends: cc.Component,
  languageConfig: null,
  properties: {
    language: {
      visible: false,
      get() {
        return this._language;
      },
      set(t) {
        if (t !== this._language) {
          this._language = t;
          GlobalEvent.emit("LANGUAGE_CHANGED", t);
        }
      }
    }
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window.LanguageMgr = this;
    this.language = cc.sys.localStorage.getItem("language") || this.getDefaultLanguage();
  },
  init(t) {
    this.languageConfig = t;
  },
  setLanguage(t) {
    this.language = t;
    cc.sys.localStorage.setItem("language", t);
  },
  getDefaultLanguage() {
    switch (cc.sys.languageCode) {
      case "en":
      case "en-us":
      case "en-gb":
      case "en-ca":
        return Define.LANGUAGE.EN;
      case "zh-cn":
      case "zh-sg":
        return Define.LANGUAGE.ZHCN;
      case "zh-hk":
      case "zh-tw":
        return Define.LANGUAGE.ZHTW;
      default:
        return Define.LANGUAGE.ZHCN;
    }
  },
  getWordsById(t) {
    if (this.languageConfig) {
      return this.languageConfig[t];
    } else {
      return "id";
    }
  },
  hasLocalizedString(t) {
    var e = this.getWordsById(t);
    return !(!e || !e[this.language] && !e[Define.LANGUAGE.ZHCN]);
  },
  getRawLocalizedString(t, e) {
    var i = this.getWordsById(t);
    if (i) {
      return i[this.language] || i[Define.LANGUAGE.ZHCN] || (cc.error("多语言文本未配置：", this.language, t), "" + t);
    } else {
      return e || cc.error("多语言文本未配置：", t), "" + t;
    }
  },
  getLocalizedString(t, e) {
    var i = this.getRawLocalizedString(t, 1);
    var n = {
      params: e,
      tag: this.getRawLocalizedString.bind(this)
    };
    return Utils.evalString(i, n);
  }
});