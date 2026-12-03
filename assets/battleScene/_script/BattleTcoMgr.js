var $z1TcoRandomMgr = require("TcoRandomMgr");
cc.Class({
  extends: cc.Component,
  exp: null,
  level: null,
  currChoices: null,
  tcoChosenList: null,
  refreshTimes: null,
  claimAllTimes: null,
  isInTco: null,
  buffData: null,
  properties: {
    expProgress: cc.ProgressBar,
    levelLabel: cc.Label,
    tcoRandomMgr: $z1TcoRandomMgr
  },
  onLoad() {
    window.BattleTcoMgr = this;
  },
  init(t) {
    undefined === t && (t = {});
    this.exp = t.exp || 0;
    this.level = t.level || 1;
    this.refreshTimes = t.refreshTimes || 0;
    this.claimAllTimes = t.claimAllTimes || 0;
    this.tcoChosenList = t.tcoChosenList || {};
    this.initBuffData(this.tcoChosenList);
    this.updateExpProgress();
    this.isInTco = false;
    this.tcoRandomMgr.init();
    GlobalEvent.emit("ON_BATTLE_TCO_INIT");
  },
  initBuffData() {
    this.buffData = {};
    for (var t in this.tcoChosenList) {
      if (Object.prototype.hasOwnProperty.call(this.tcoChosenList, t) && this.tcoChosenList[t] > 0) {
        var e = ConfigMgr.getTcoConfig(t);
        this.buffData[e.target] || (this.buffData[e.target] = []);
        this.buffData[e.target].push(e.buff);
      }
    }
  },
  addExp(t) {
    var e = BattleMgr.getParam(Define.BATTLE_PARAM.tcoExpMulti);
    e > 0 && (t = Math.floor(t * (1 + e / 100)));
    this.exp += t;
    this.checkUpdate();
    this.updateExpProgress();
  },
  updateExpProgress() {
    if (this.level > Define.TCO_MAX_LEVEL) {
      this.expProgress.progress = 1;
    } else {
      var t = this.getUpgradeNeedExp();
      this.expProgress && (this.expProgress.progress = this.exp / t);
      this.levelLabel && (this.levelLabel.string = this.level);
    }
  },
  getUpgradeNeedExp() {
    return 20 * this.level + 30;
  },
  checkUpdate() {
    if (!(this.level > Define.TCO_MAX_LEVEL)) {
      var t = this.getUpgradeNeedExp();
      if (this.exp >= t) {
        this.level++;
        this.exp -= t;
        BattleMgr.isOver() || this.startTco();
      }
    }
  },
  startTco() {
    if (this.tcoRandomMgr.checkStartTco()) {
      BattleMgr.addPauseLock();
      this.currChoices = this.tcoRandomMgr.getRandomChoices();
      this.isInTco = true;
      UiMgr.openPanel("BattleTcoPanel", {
        choices: this.currChoices,
        closeCallback() {
          BattleMgr.releasePauseLock();
          BattleMgr.onTcoOver();
        }
      });
    }
  },
  refreshOptions(t) {
    var e = this;
    this.refreshTimes >= Define.BATTLE_TCO_REFRESH_TIMES || ExtraRewardMgr.getExtraReward(BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_TCO_REFRESH), {
      fail() {},
      success() {
        e._refreshOptions(t);
      }
    });
  },
  _refreshOptions(t) {
    this.refreshTimes++;
    this.currChoices = this.tcoRandomMgr.getRandomChoices();
    t && t(this.currChoices);
  },
  calimAll(t) {
    var e = this;
    !this.currChoices || this.claimAllTimes >= Define.BATTLE_TCO_CLAIM_ALL_TIMES || ExtraRewardMgr.getExtraReward(BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_TCO_CLAIM), {
      fail() {},
      success() {
        e._claimAll(t);
      }
    });
  },
  _claimAll(t) {
    this.claimAllTimes++;
    for (var e = 0; e < this.currChoices.length; e++) {
      var i = this.currChoices[e].id;
      this.onChoseTco(i);
    }
    this.currChoices = null;
    t && t();
  },
  onChoseTco(t) {
    var e = this.tcoChosenList[t] || 0;
    this.tcoChosenList[t] = e + 1;
    var i = ConfigMgr.getTcoConfig(t);
    this.buffData[i.target] || (this.buffData[i.target] = []);
    this.buffData[i.target].push(i.buff);
    this.addBuffToTarget(i.target, i.buff);
    GlobalEvent.emit("ON_BATTLE_TCO_CHOSEN", t, this.tcoChosenList[t]);
  },
  getTcoCount() {
    var t = 0;
    for (var e in this.tcoChosenList) {
      if (Object.prototype.hasOwnProperty.call(this.tcoChosenList, e)) {
        var i = this.tcoChosenList[e];
        i > 0 && (t += i);
      }
    }
    return t;
  },
  getSaveData() {
    return {
      level: this.level,
      exp: this.exp,
      refreshTimes: this.refreshTimes,
      claimAllTimes: this.claimAllTimes,
      tcoChosenList: this.tcoChosenList
    };
  },
  getBuffList(t) {
    return this.buffData[t] || [];
  },
  addBuffToTarget(t, e) {
    switch (t) {
      case "hero":
        HeroMgr.addBuffToAllHero(e);
        break;
      case "randomHero":
        HeroMgr.addBuffToRandomHero(e);
        break;
      case "monster":
        MonsterMgr.addBuffToAllMonster(e);
        break;
      case "loong":
        HeroMgr.addBuffToHero(e);
        break;
      default:
        HeroMgr.addBuffToCardHero(t, e);
    }
  },
  onDestroy() {
    window.BattleTcoMgr = null;
  }
});