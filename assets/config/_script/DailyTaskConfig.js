module.exports = {
  config: {
    1: {
      taskDesc: "消耗体力",
      taskPosition: 0,
      type: "costEnergy",
      target: 40,
      reward: "coin|100",
      gotoAim: "Stage",
      checkSum: 41
    },
    2: {
      taskDesc: "击杀boss",
      taskPosition: 1,
      type: "killBoss",
      target: 1,
      reward: "coin|100",
      gotoAim: "StageChallenge",
      checkSum: 3
    },
    3: {
      taskDesc: "通关/扫荡",
      taskPosition: 2,
      type: "completeStage",
      target: 5,
      reward: "coin|100",
      gotoAim: "Stage",
      checkSum: 8
    },
    4: {
      taskDesc: "看广告",
      taskPosition: 3,
      type: "watchAd",
      target: 10,
      reward: "coin|100",
      checkSum: 14
    },
    5: {
      taskDesc: "合成4级角色",
      taskPosition: 4,
      type: "synthesisRole",
      target: 5,
      reward: "coin|100",
      checkSum: 10
    },
    6: {
      taskDesc: "开宝箱",
      taskPosition: 5,
      type: "openBox",
      target: 2,
      reward: "coin|100",
      checkSum: 8
    }
  }
};