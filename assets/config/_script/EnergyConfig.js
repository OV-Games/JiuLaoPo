module.exports = {
  config: {
    stage: {
      max: 20,
      extra: "vip|20",
      recoverTime: 20,
      default: 20,
      recoverProperty: "energyRecover",
      maxProperty: "energyMax",
      checkSum: 61
    },
    talent: {
      max: 9,
      recoverTime: 1440,
      default: 1,
      recoverProperty: "talentShopRefreshRecover",
      maxProperty: "talentShopRefreshMax",
      checkSum: 1451
    },
    coin: {
      max: 5,
      recoverTime: 780,
      default: 1,
      recoverProperty: "challengeCoinRecover",
      maxProperty: "challengeCoinMax",
      checkSum: 787
    },
    clone: {
      max: 3,
      recoverTime: 1320,
      default: 1,
      recoverProperty: "challengeCloneRecover",
      maxProperty: "challengeCloneMax",
      checkSum: 1325
    },
    tower: {
      max: 2,
      recoverTime: 2880,
      default: 1,
      recoverProperty: "towerRecover",
      maxProperty: "towerMax",
      checkSum: 2884
    }
  }
};