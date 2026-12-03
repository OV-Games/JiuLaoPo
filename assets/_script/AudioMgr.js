cc.Class({
  extends: cc.Component,
  soundConfig: null,
  isMute: null,
  muteCount: null,
  playingBGM: null,
  isPlayingBgm: null,
  playingEffects: null,
  playedEffects: null,
  soundBundle: null,
  bgmBundle: null,
  audioClipList: null,
  properties: {
    bgmVolume: {
      visible: false,
      get() {
        return this._bgmVolume;
      },
      set(t) {
        this.setBgmVolume(t);
      }
    },
    effectVolume: {
      visible: false,
      get() {
        return this._effectVolume;
      },
      set(t) {
        this.setEffectVolume(t);
      }
    }
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    window.AudioMgr = this;
    this.isMute = false;
    this.playingBGM = null;
    this.isPlayingBgm = false;
    this.playingEffects = [];
    this.playedEffects = [];
    this.audioClipList = {};
    this._bgmVolume = cc.sys.localStorage.getItem("bgmVolume");
    GlobalEvent.once("BUNDLE_LOADED_" + Define.BUNDLE.BGM, this.onBgmBundleLoaded, this);
    GlobalEvent.once("BUNDLE_LOADED_" + Define.BUNDLE.SOUND, this.onSoundBundleLoaded, this);
    GlobalEvent.on("ON_AUDIO_INTERUPTION_END", this.turnOnAudio, this);
    GlobalEvent.on("ON_GAME_SHOW", this.onVideoClose, this);
    GlobalEvent.on("VIDEO_AD_CLOSE", this.onVideoClose, this);
    this.onBgmBundleLoaded();
    this.onSoundBundleLoaded();
    this.loadAudioSetting();
  },
  init(t) {
    this.soundConfig = t;
  },
  loadAudioSetting() {
    var t = cc.sys.localStorage.getItem("bgmVolume");
    this._bgmVolume = t ? parseFloat(t) : 1;
    cc.audioEngine.setMusicVolume(this._bgmVolume);
    var e = cc.sys.localStorage.getItem("effectVolume");
    this._effectVolume = e ? parseFloat(e) : 1;
    cc.audioEngine.setEffectsVolume(this._effectVolume);
  },
  updateAudioState() {
    if (this.muteCount <= 0) {
      this.normalMode();
    } else {
      this.muteMode();
    }
  },
  turnOffAudio() {
    this.muteCount++;
    this.updateAudioState();
  },
  turnOnAudio() {
    this.muteCount--;
    this.updateAudioState();
  },
  removeFromPlayingList(t) {
    for (var e = 0; e < this.playingEffects.length; e++) {
      if (this.playingEffects[e].id === t) {
        this.playingEffects.splice(e, 1);
        break;
      }
    }
  },
  onBgmBundleLoaded() {
    this.bgmBundle = cc.assetManager.getBundle(Define.BUNDLE.BGM);
    this.bgmBundle && this.playingBGM && this.playBGM(this.playingBGM);
  },
  onSoundBundleLoaded() {
    this.soundBundle = cc.assetManager.getBundle(Define.BUNDLE.SOUND);
  },
  getSoundConfig(t) {
    if (this.soundConfig) {
      return this.soundConfig[t];
    }
  },
  playBGM(t) {
    var e = this;
    if ((!this.isPlayingBgm || this.playingBGM != t) && (this.playingBGM = t, this.bgmBundle)) {
      var i = this.getSoundConfig(t);
      if (i) {
        var n = this.audioClipList[t];
        if (n) {
          this._playBGM(n, i.loop, i.volume);
        } else {
          this.bgmBundle.load(i.url, cc.AudioClip, function (n, r) {
            if (!n) {
              r.name = t;
              e.audioClipList[t] = r;
              e._playBGM(r, i.loop, i.volume);
            }
          });
        }
      }
    }
  },
  _playBGM(t, e, i) {
    if (t.name == this.playingBGM) {
      this.isPlayingBgm = true;
      
      // 修复：确保BGM音量在0-1范围内
      var volume = i;
      if (volume > 1) {
        volume = 1;
      }
      
      cc.audioEngine.playMusic(t, e, volume);
      (this.isMute || this.bgmVolume <= 0) && cc.audioEngine.pauseMusic();
    }
  },
  setBgmVolume(t) {
    this._bgmVolume = t;
    cc.sys.localStorage.setItem("bgmVolume", t);
    cc.audioEngine.setMusicVolume(t);
    if (t <= 0) {
      cc.audioEngine.pauseMusic();
    } else {
      cc.audioEngine.resumeMusic();
    }
  },
  pauseBGM() {
    cc.audioEngine.pauseMusic();
  },
  stopBGM() {
    this.isPlayingBgm = false;
    cc.audioEngine.stopMusic();
    this.playingBGM = null;
  },
  onVideoClose() {
    this.isPlayingBgm && (this.isMute || this.bgmVolume <= 0 || (cc.audioEngine.pauseMusic(), cc.audioEngine.resumeMusic()));
  },
  setEffectVolume(t) {
    this._effectVolume = t;
    cc.sys.localStorage.setItem("effectVolume", t);
    cc.audioEngine.setEffectsVolume(t);
  },
  update() {
    this.playedEffects.length > 0 && (this.playedEffects = []);
  },
  playEffect(t) {
    var e = this;
    if (!(this.isMute || this.effectVolume <= 0) && this.soundBundle && !Utils.isStringNull(t) && !(this.playedEffects.indexOf(t) >= 0)) {
      this.playedEffects.push(t);
      var i = this.getSoundConfig(t);
      if (i) {
        i.canMultiPlay || this.stopEffect(t);
        var n = this.audioClipList[t];
        if (n) {
          this._playEffect(n, i.loop, i.volume);
        } else {
          this.soundBundle.load(i.url, cc.AudioClip, function (n, r) {
            if (!n) {
              r.name = t;
              e.audioClipList[t] = r;
              e._playEffect(r, i.loop, i.volume);
            }
          });
        }
      } else {
        cc.error("No sound effect config:", t);
      }
    }
  },
  _playEffect(t, e, i) {
    var n = this;
    
    // 修复：确保音效音量在0-1范围内
    var volume = i * this.effectVolume;
    if (volume > 1) {
      volume = 1;
    }
    
    var r = cc.audioEngine.play(t, e, volume);
    this.playingEffects.push({
      id: r,
      name: t.name,
      volume: i
    });
    cc.audioEngine.setFinishCallback(r, function () {
      n.removeFromPlayingList(r);
    });
  },
  pauseEffect(t) {
    for (var e = 0; e < this.playingEffects.length; e++) {
      this.playingEffects[e].name === t && cc.audioEngine.pause(this.playingEffects[e].id);
    }
  },
  resumeEffect(t) {
    if (!this.isMute) {
      for (var e = 0; e < this.playingEffects.length; e++) {
        this.playingEffects[e].name === t && cc.audioEngine.resume(this.playingEffects[e].id);
      }
    }
  },
  stopEffect(t) {
    for (var e = 0; e < this.playingEffects.length; e++) {
      if (this.playingEffects[e].name === t) {
        cc.audioEngine.stop(this.playingEffects[e].id);
        this.playingEffects.splice(e, 1);
        e--;
      }
    }
  },
  pauseAllEffects() {
    cc.audioEngine.pauseAllEffects();
  },
  resumeAllEffects() {
    this.isMute || cc.audioEngine.resumeAllEffects();
  },
  stopAllEffects() {
    cc.audioEngine.stopAllEffects();
    this.playingEffects = [];
  },
  muteMode() {
    this.isMute = true;
    cc.audioEngine.pauseMusic();
    this.stopAllEffects();
  },
  normalMode() {
    this.isMute = false;
    cc.audioEngine.resumeMusic();
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});