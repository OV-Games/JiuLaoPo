cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window.GameMgr = this;
    GlobalEvent.on("GAME_CONFIG_INITED", this.onGameConfigInited, this);
  },
  onGameConfigInited() {
    LanguageMgr.init(ConfigMgr.LanguageConfig);
    AudioMgr.init(ConfigMgr.SoundConfig);
  },
  onDestroy() {
    window.GameMgr = null;
    GlobalEvent.targetOff(this);
  }
});