cc.Class({
  extends: cc.Component,
  properties: {
    onSpriteFrame: cc.SpriteFrame,
    offSpriteFrame: cc.SpriteFrame,
    sprite: cc.Sprite
  },
  onLoad() {
    GlobalEvent.on("ON_START_BATTLE", this.onStartBattle, this);
  },
  onStartBattle() {
    this.updateSprite();
  },
  onPressedTimeScale() {
    if (BattleMgr.isSpeedUpUnlocked()) {
      this.switchTimeScale();
    } else {
      this.watchVideoToSpeedUp();
    }
  },
  switchTimeScale() {
    if (BattleMgr.timescale < Define.BATTLE_SPEED_UP_TIME_SCALE) {
      BattleMgr.timescale = Define.BATTLE_SPEED_UP_TIME_SCALE;
    } else {
      BattleMgr.timescale = 1;
    }
    this.updateSprite();
  },
  watchVideoToSpeedUp() {
    var t = this;
    BattleMgr.addPauseLock();
    var e = Define.BATTLE_SPEED_UP_UNLOCK_TIMES - PlayerMgr.battle_speed_up_video_times;
    UiMgr.openPanel("VideoConfirmPanel", {
      title: "视频解锁",
      isBattleAd: true,
      content: "是否观看视频解锁本场战斗加速？\n（再观看" + e + "次永久解锁）",
      confirmText: "加速",
      confirmCallback() {
        BattleMgr.releasePauseLock();
        t._watchVideoToSpeedUp();
      },
      cancelCallback() {
        BattleMgr.releasePauseLock();
      }
    });
  },
  _watchVideoToSpeedUp() {
    var t = this;
    BattleMgr.addPauseLock();
    ExtraRewardMgr.getExtraReward("BattleSpeedUp", {
      fail() {
        BattleMgr.releasePauseLock();
      },
      success() {
        BattleMgr.releasePauseLock();
        PlayerMgr.battle_speed_up_video_times++;
        BattleMgr.speedUpUnlocked = 1;
        t.switchTimeScale();
      }
    });
  },
  updateSprite() {
    if (BattleMgr.timescale < Define.BATTLE_SPEED_UP_TIME_SCALE) {
      this.sprite.spriteFrame = this.offSpriteFrame;
    } else {
      this.sprite.spriteFrame = this.onSpriteFrame;
    }
  },
  onDestroy() {
    GlobalEvent.off("ON_START_BATTLE", this.onStartBattle, this);
  }
});