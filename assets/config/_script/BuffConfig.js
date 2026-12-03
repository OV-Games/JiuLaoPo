module.exports = {
  config: {
    tcoAddDamage25: {
      component: "BuffProperty",
      maxCount: 999,
      params: "damageMulti|0|25",
      checkSum: 1e3
    },
    tcoAddCritRate25: {
      component: "BuffProperty",
      maxCount: 999,
      params: "critRate|0|25",
      checkSum: 1e3
    },
    tcoReduceEnemySpeed5: {
      component: "BuffProperty",
      maxCount: 999,
      params: "speed|-5",
      checkSum: 1e3
    },
    tcoAddCoin30: {
      component: "BuffAddCoin",
      maxCount: 999,
      params: "30",
      checkSum: 1e3
    },
    tcoAddMaxHp5: {
      component: "BuffProperty",
      maxCount: 999,
      params: "maxHp|5",
      checkSum: 1e3
    },
    tcoAddAttackSpeed5: {
      component: "BuffProperty",
      maxCount: 999,
      params: "attackSpeed|0|5",
      checkSum: 1e3
    },
    tcobuff_hero1_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bulletSubCount|0|1",
      checkSum: 2
    },
    tcobuff_hero1_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero1_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "critRate|0|25",
      checkSum: 2
    },
    tcobuff_hero1_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "critDamage|0|50",
      checkSum: 2
    },
    tcobuff_hero2_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero2_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "repel|0|100",
      checkSum: 2
    },
    tcobuff_hero2_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadTime|-50",
      checkSum: 2
    },
    tcobuff_hero2_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "magazine|50",
      checkSum: 2
    },
    tcobuff_hero4_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "penetrate|0|1",
      checkSum: 2
    },
    tcobuff_hero4_2: {
      component: "BuffReplaceBullet",
      maxCount: 1,
      params: "bullet_50_crit|2|critRate:100",
      checkSum: 2
    },
    tcobuff_hero4_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "replaceBulletInterval|0|-1",
      checkSum: 2
    },
    tcobuff_hero4_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero3_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "repel|0|200",
      checkSum: 2
    },
    tcobuff_hero3_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bulletCount|0|4",
      checkSum: 2
    },
    tcobuff_hero3_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "critRate|0|25",
      checkSum: 2
    },
    tcobuff_hero3_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "maxHp|30",
      checkSum: 2
    },
    tcobuff_hero5_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero5_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bombRangeMulti|0|30",
      checkSum: 2
    },
    tcobuff_hero5_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadTime|-30",
      checkSum: 2
    },
    tcobuff_hero5_4: {
      component: "BuffAddBuffOnHitTarget",
      maxCount: 1,
      params: "tcobuff_hero5_4_effect|50",
      checkSum: 2
    },
    tcobuff_hero5_4_effect: {
      component: "BuffProperty",
      maxCount: 1,
      fxId: "FxInjury",
      params: "damageCeepen|20",
      duration: 3,
      checkSum: 5
    },
    tcobuff_hero7_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero7_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "critRate|0|25",
      checkSum: 2
    },
    tcobuff_hero7_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|0|1",
      checkSum: 2
    },
    tcobuff_hero7_4: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "shopRefreshDiscount|20",
      checkSum: 2
    },
    tcobuff_hero9_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero9_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|25",
      checkSum: 2
    },
    tcobuff_hero9_3: {
      component: "BuffReviveAlly",
      maxCount: 1,
      params: "1|50",
      checkSum: 2
    },
    tcobuff_hero9_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reviveAllyHp|100",
      checkSum: 2
    },
    tcobuff_hero8_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|15",
      checkSum: 2
    },
    tcobuff_hero8_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|30",
      checkSum: 2
    },
    tcobuff_hero8_3: {
      component: "BuffPropertyNeibour",
      maxCount: 1,
      params: "maxHp|10",
      checkSum: 2
    },
    tcobuff_hero8_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero6_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|10",
      checkSum: 2
    },
    tcobuff_hero6_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|20",
      checkSum: 2
    },
    tcobuff_hero6_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero6_4: {
      component: "BuffPropertyNeibour",
      maxCount: 1,
      params: "actionSpeed|20",
      checkSum: 2
    },
    tcobuff_hero10_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|10",
      checkSum: 2
    },
    tcobuff_hero10_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadTime|-20",
      checkSum: 2
    },
    tcobuff_hero10_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "critRate|0|10",
      checkSum: 2
    },
    tcobuff_hero10_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bulletCount|0|2",
      checkSum: 2
    },
    tcobuff_hero11_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero11_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "repel|0|400",
      checkSum: 2
    },
    tcobuff_hero11_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero11_4: {
      component: "BuffPropertyByAttackInterval",
      maxCount: 1,
      params: "2|bulletCount|0|1",
      checkSum: 2
    },
    tcobuff_hero12_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|25",
      checkSum: 2
    },
    tcobuff_hero12_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "reloadSpeed|20",
      checkSum: 2
    },
    tcobuff_hero12_3: {
      component: "BuffAddAbnormalStateOnHitTarget",
      maxCount: 1,
      params: "stun|20|2",
      checkSum: 2
    },
    tcobuff_hero12_3_effect: {
      component: "BuffAddAbnormalStateOnHitTarget",
      maxCount: 1,
      params: "stun|20|3",
      duration: 2,
      checkSum: 4
    },
    tcobuff_hero12_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "targetCount|0|1",
      checkSum: 2
    },
    tcobuff_support_1: {
      component: "BuffAddCoin",
      maxCount: 99,
      params: "30",
      checkSum: 100
    },
    tcobuff_support_2: {
      component: "BuffProperty",
      maxCount: 10,
      params: "maxHp|5",
      checkSum: 11
    },
    tcobuff_support_3: {
      component: "BuffProperty",
      maxCount: 10,
      params: "speed|-5",
      checkSum: 11
    },
    tcobuff_support_4: {
      component: "BuffProperty",
      maxCount: 10,
      params: "actionSpeed|5",
      checkSum: 11
    },
    tcobuff_support_5: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "shopRefreshExtraCard|1",
      checkSum: 2
    },
    tcobuff_support_6: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "shopRefreshPurpleRate|1",
      checkSum: 2
    },
    tcobuff_support_7: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "settleRewardMulti|30",
      checkSum: 2
    },
    tcobuff_support_8: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "extraCoinReward|10",
      checkSum: 2
    },
    tcobuff_support_9: {
      component: "BuffBattleParam",
      maxCount: 1,
      params: "tcoExpMulti|30",
      checkSum: 2
    },
    tcobuff_support_10: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bossDamageMulti|0|50",
      checkSum: 2
    },
    tcobuff_support_11: {
      component: "BuffPropertyByUnitCount",
      maxCount: 1,
      params: "damageMulti|0|1",
      checkSum: 2
    },
    tcobuff_support_12: {
      component: "BuffPropertyByUnitCount",
      maxCount: 1,
      params: "damageMulti|0|2",
      checkSum: 2
    },
    tcobuff_support_13: {
      component: "BuffProperty",
      maxCount: 1,
      params: "bossDamageMulti|0|30",
      checkSum: 2
    },
    tcobuff_support_14: {
      component: "BuffProperty",
      maxCount: 1,
      params: "damageMulti|0|5",
      checkSum: 2
    },
    boss_repel: {
      component: "BuffAddPropertyByInterval",
      maxCount: 1,
      params: "1|antiRepel|0|3",
      checkSum: 2
    },
    hopper_repel: {
      component: "BuffAddPropertyByInterval",
      maxCount: 1,
      params: "1|antiRepel|0|10",
      checkSum: 2
    },
    tcobuff_loong_1_1: {
      component: "BuffProperty",
      params: "attack|25|0",
      checkSum: 1
    },
    tcobuff_loong_1_2: {
      component: "BuffProperty",
      params: "attackInterval|25|0",
      checkSum: 1
    },
    tcobuff_loong_1_3: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_1_4: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_1_5: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_2_0: {
      component: "BuffNewWeapon",
      params: "bullet_laser_loong",
      checkSum: 1
    },
    tcobuff_loong_2_1: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_2_2: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_2_3: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_3_0: {
      component: "BuffNewWeapon",
      params: "bullet_mortar_loong",
      checkSum: 1
    },
    tcobuff_loong_3_1: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_3_2: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_3_3: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_3_4: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_4_0: {
      component: "BuffNewWeapon",
      params: "bullet_mine_loong",
      checkSum: 1
    },
    tcobuff_loong_4_1: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_4_2: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_4_3: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_4_4: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_5_0: {
      component: "BuffNewWeapon",
      params: "airAid_loong",
      checkSum: 1
    },
    tcobuff_loong_5_1: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_5_2: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_5_3: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_loong_5_4: {
      component: "BuffProperty",
      checkSum: 1
    },
    tcobuff_hero13_1: {
      component: "BuffProperty",
      maxCount: 1,
      params: "sawRangeMulti|0|50",
      checkSum: 2
    },
    tcobuff_hero13_2: {
      component: "BuffProperty",
      maxCount: 1,
      params: "attack|25|0",
      checkSum: 2
    },
    tcobuff_hero13_3: {
      component: "BuffProperty",
      maxCount: 1,
      params: "sawLifeTimeMulti|0|100",
      checkSum: 2
    },
    tcobuff_hero13_4: {
      component: "BuffProperty",
      maxCount: 1,
      params: "maxHp|30",
      checkSum: 2
    }
  }
};