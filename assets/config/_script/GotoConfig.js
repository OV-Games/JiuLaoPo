var t;
module.exports = {
  config: (t = {
    Stage: {
      moduleName: "StageMgr",
      checkSum: 1
    },
    Equipment: {
      moduleName: "EquipmentMgr",
      checkSum: 1
    },
    HeroUpgrade: {
      moduleName: "EquipmentMgr",
      subPage: "HeroUpgradePanel",
      checkSum: 1
    },
    Talent: {
      moduleName: "NewTalentMgr",
      conditionType: "talent",
      checkSum: 1
    },
    TalentGacha: {
      moduleName: "NewTalentMgr",
      conditionType: "talent",
      checkSum: 1
    },
    Synthesis: {
      moduleName: "EquipmentMgr",
      subPage: "EquipmentSynthesisPanel",
      checkSum: 1
    },
    Smelting: {
      moduleName: "EquipmentMgr",
      subPage: "EquipmentSynthesisPanel",
      event: "OPEN_SMELTING_TAB",
      checkSum: 1
    },
    Box: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_BOX",
      checkSum: 1
    },
    ChallengeCoin: {
      moduleName: "ChallengeMgr",
      conditionType: "challenge",
      checkSum: 1
    },
    Purchase: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_GEM",
      needSupportPay: 1,
      checkSum: 2
    },
    ChallengeClone: {
      moduleName: "ChallengeMgr",
      conditionType: "challenge",
      checkSum: 1
    },
    VIP: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_VIP_CARD",
      needSupportPay: 1,
      checkSum: 2
    },
    SVIP: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_VIP_CARD",
      needSupportPay: 1,
      checkSum: 2
    },
    Gift: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_GIFT",
      needSupportPay: 1,
      checkSum: 2
    },
    ChallengeTower: {
      moduleName: "ChallengeMgr",
      conditionType: "challenge",
      checkSum: 1
    },
    Challenge: {
      moduleName: "ChallengeMgr",
      conditionType: "challenge",
      checkSum: 1
    },
    Video: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_GIFT|SHOP_PANEL_TAB_ad_package;ad_package",
      needSupportPay: 1,
      checkSum: 2
    },
    WeeklyPackage: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_GIFT|SHOP_PANEL_TAB_weekly_package;weekly_package",
      needSupportPay: 1,
      checkSum: 2
    },
    DailyPackage: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_GIFT|SHOP_PANEL_TAB_daily_package;daily_package",
      needSupportPay: 1,
      checkSum: 2
    },
    GemShop: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_EXCHANGE|SHOP_PANEL_TAB_gemShop;gemShop",
      checkSum: 1
    },
    EquipShop: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_EXCHANGE|SHOP_PANEL_TAB_equipShop;equipShop",
      checkSum: 1
    },
    ScrollExchange: {
      subPage: "ScrollExchangePanel",
      checkSum: 1
    },
    SweepStage: {
      moduleName: "StageMgr",
      event: "GOTO_SWEEP_CHAPTER",
      checkSum: 1
    },
    SkinBox: {
      moduleName: "ShopMgr",
      conditionType: "shop",
      event: "SHOP_PANEL_SCROLL_TO_BOX",
      checkSum: 1
    }
  }, t.Box = {
    moduleName: "ShopMgr",
    conditionType: "shop",
    event: "SHOP_PANEL_SCROLL_TO_BOX",
    checkSum: 1
  }, t.Leichong = {
    moduleName: "StageMgr",
    subPage: "PurchaseRewardPanel",
    needSupportPay: 1,
    checkSum: 2
  }, t.PassStage = {
    moduleName: "StageMgr",
    event: "GOTO_SWEEP_CHAPTER",
    checkSum: 1
  }, t.Task = {
    moduleName: "StageMgr",
    conditionType: "dailytask",
    subPage: "TaskPanel",
    checkSum: 1
  }, t.StageChallenge = {
    moduleName: "StageMgr",
    conditionType: "heroChallenge",
    event: "GOTO_SWEEP_CHAPTER",
    checkSum: 1
  }, t.LatestStage = {
    moduleName: "StageMgr",
    event: "GOTO_LASTEST_CHAPTER",
    checkSum: 1
  }, t)
};