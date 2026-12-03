var i;
require("Utils");
var n = {
  PLAYER_ARCHIVE_KEY: "player_data_0",
  PLAYER_DATA_VERSION: 1,
  LOGIN_COOKIE_TIME: 259200,
  SERVER_RESPONSE_TIME_OUT: 10,
  SERVER_ARCHIVE_INTERVAL: 300,
  HEART_DANCE_INTERVAL: 60,
  BACKGROUND_RESTART_INTERVAL: 600,
  SAVE_LOCAL_TIME_TO_SERVER_DELAY: 10,
  INTERNET_TIME_URL: "https://api.m.taobao.com/rest/api3.do?api=mtop.common.getTimestamp",
  ONE_DAY_TIME: 86400,
  UI_PANEL_ZINDEX: 800,
  UI_POP_PANEL_ZINDEX: 900,
  UI_MAX_ZINDEX: 1e3,
  UI_TIP_ZINDEX: 1100,
  BATTLE_ROLE_MAX_INDEX: 2e3,
  UI_ERR_TIP_ZINDEX: 3e3,
  UI_PREFAB_PATH: "prefabs/",
  COMMON_PREFAB_PATH: "prefabs/common/",
  CHARACTER_PREFAB_PATH: "prefabs/character/",
  DEFAULT_PLAY_POINT: 20,
  DEFAULT_MAX_PLAY_POINT: Utils.encodeNumber(20),
  ENERGY_AUTO_INCREASE_TIME: Utils.encodeNumber(720),
  EXCHANGE_ENERGY_QUANTITY_VIDEO: Utils.encodeNumber(5),
  EXCHANGE_ENERGY_QUANTITY: Utils.encodeNumber(10),
  EXCHANGE_ENERGY_COST_GEM: Utils.encodeNumber(100),
  DAILY_EXCHANGE_ENERGY_TIMES: {
    gem: 4,
    video: 8
  },
  MAX_PLAY_POINT: 200,
  MAIN_GUIDE_START_STEP: "guide_battle",
  GUIDE_TYPE: {
    MAIN: "main",
    BRANCH: "branch"
  },
  SCENE_NAME: {
    LOGIN: "login",
    MAIN: "main",
    BATTLE: "battle",
    SUB_BATTLE: "subBattle",
    ENDLESS: "endless",
    PAO_WU: "paowu"
  },
  LANGUAGE: {
    EN: "en",
    ZHCN: "zhcn",
    ZHTW: "zhtw"
  },
  LANGUAGE_NAME: {
    en: "English",
    zhcn: "简体中文",
    zhtw: "繁体中文"
  },
  BUNDLE: {
    FONT: "font",
    MAIN_SCENE: "mainScene",
    CONFIG: "config",
    ICON: "icon",
    UI: "ui",
    BATTLE_SCENE: "battleScene",
    CHARACTER: "character",
    SOUND: "sound",
    BGM: "bgm",
    SPINE: "spine",
    SUB_BATTLE: "subBattle"
  },
  NESSASERY_BUNDLES: ["config"],
  DELAY_BUNDLES: ["icon", "ui", "mainScene", "spine", "character", "battleScene", "font", "subBattle", "sound", "bgm", "paowu"],
  STAGE_TYPE: {
    MAIN: "main",
    SUB: "sub",
    BOSS: "boss",
    LOONG: "loong",
    HUN: "hun",
    ENDLESS: "endless",
    MATCH3: "match3",
    STONE: "stone",
    BRIDGE: "bridge",
    HOPPER: "hopper",
    CHONG: "chong",
    SNAKE: "snake"
  },
  ROOM_TYPE: {
    NORMAL: "normal",
    BOSS: "boss"
  },
  SUB_BATTLE_UNLOCK_STAGE: {
    sub: 3,
    boss: 3,
    loong: 4,
    hun: 5,
    match3: 5,
    stone: 5,
    hopper: 5,
    chong: 5,
    snake: 5
  },
  EXTRA_REWARD_MODE: {
    NONE: 0,
    VIDEO: 1,
    SHARE: 2
  },
  TCO_VIDEO_REFRESH_TIMES: 3,
  TCO_TYPE: {
    SKILL: "skill",
    ENHANCE: "enhance",
    PROPERTY: "property"
  },
  TCO_TYPE_NAME: {
    skill: "技能",
    enhance: "强化",
    property: "属性"
  },
  TCO_TYPE_COLOR: {
    skill: cc.color(255, 120, 60, 255),
    enhance: cc.color(100, 100, 255, 255),
    property: cc.color(255, 255, 255, 255)
  },
  GRID_LEVEL_COLOR: [cc.Color.WHITE, cc.color(170, 255, 109, 255), cc.color(34, 232, 255, 255), cc.color(163, 72, 255, 255), cc.color(255, 222, 55, 255)],
  GRID_LEVEL_ICON: ["texture/ui_ad_bag_lv1", "texture/ui_ad_bag_lv2", "texture/ui_ad_bag_lv3", "texture/ui_ad_bag_lv4", "texture/ui_ad_bag_lv5"],
  GRID_SIZE: 100,
  GRID_SIZE_HALF: 50,
  BATTLE_CARD_TYPE: {
    HERO: "hero",
    GRID: "grid"
  },
  CAMERA_MOVE_SCALE: .8,
  CAMERA_MOVE_OFFSET_X: 200,
  CAMERA_MOVE_OFFSET_Y: -50,
  CAMERA_MOVE_TIME: .3,
  BATTLE_SPEED_UP_TIME_SCALE: 1.5,
  BATTLE_SPEED_UP_UNLOCK_TIMES: 10,
  BATTLE_TCO_REFRESH_TIMES: 10,
  BATTLE_TCO_CLAIM_ALL_TIMES: 3,
  BATTLE_SHOP_REFRESH_COST: 15,
  BATTLE_SHOP_VIDEO_REFRESH_TIMES_LIMIT: 1,
  BATTLE_SHOP_VIDEO_GET_GRID_TIMES_LIMIT: 3,
  BATTLE_SHOP_VIDEO_GET_COIN_TIMES_LIMIT: 10,
  BATTLE_SHOP_VIDEO_GET_COIN_COUNT: 30,
  BATTLE_DEFAULT_COIN: 5,
  BATTLE_TEAM_ENERGY_MAX: 2e3,
  BATTLE_TEAM_ENERGY_RECOVER_SPEED: 10,
  BATTLE_TEAM_ENERGY_CONSUME_SPEED: 300,
  ENDLESS_BATTLE_SHOP_VIDEO_REFRESH_TIMES_LIMIT: 1,
  ENDLESS_BATTLE_DEFAULT_COIN: 30,
  ENDLESS_BATTLE_SHOP_VIDEO_GET_GRID_TIMES_LIMIT: 5,
  ENDLESS_BATTLE_SHOP_VIDEO_GET_COIN_TIMES_LIMIT: 3,
  BULLET_REPEL_DECREASE_RATE: 3,
  REPEL_SPEED_DECREASE_RATE: 1e3,
  BATTLE_BAG_GRID_START_X: -240,
  BATTLE_BAG_GRID_START_Y: 612,
  MONSTER_START_MIN_Y: -100,
  MONSTER_START_MAX_Y: 700,
  MONSTER_START_MIN_X: 1070,
  MONSTER_START_MAX_X: 1070,
  MATCH_MONSTER_START_MIN_X: 770,
  MATCH_MONSTER_START_MAX_X: 770,
  SUB_BATTLE_MIN_X: 50,
  SUB_BATTLE_MAX_X: 670,
  SUB_BATTLE_MIN_Y: 260,
  SUB_BATTLE_MAX_Y: 1600,
  SUB_BATTLE_PROPERTY_BOARD_SPEED: 110,
  SUB_MONSTER_START_MIN_X: 50,
  SUB_MONSTER_START_MAX_X: 670,
  SUB_MONSTER_START_Y: 1600,
  SUB_MONSTER_WAVE_WIDTH: 200,
  BULLET_PENETRATE_ATTACK_RATE: 0,
  BULLET_PENETRATE_REPEL_RATE: .25,
  DAMAGE_RANDOM_RANGE: .05,
  ATTACK_MIN_DAMAGE: 1,
  CHARACTER_ON_HIT_COLOR: cc.color(200, 90, 90, 255),
  BATTLE_PROPERTY: {
    maxHp: "maxHp",
    attack: "attack",
    defence: "defence",
    speed: "speed",
    critRate: "critRate",
    critDamage: "critDamage",
    attackInterval: "attackInterval",
    attackSpeed: "attackSpeed",
    reloadTime: "reloadTime",
    reloadSpeed: "reloadSpeed",
    actionSpeed: "actionSpeed",
    repel: "repel",
    antiRepel: "antiRepel",
    penetrate: "penetrate",
    antiPenetrate: "antiPenetrate",
    damageMulti: "damageMulti",
    magazine: "magazine",
    bulletCount: "bulletCount",
    damageDeepen: "damageDeepen",
    reviveAllyHp: "reviveAllyHp",
    bulletSubCount: "bulletSubCount",
    bombRangeMulti: "bombRangeMulti",
    bullet: "bullet",
    sawRangeMulti: "sawRangeMulti",
    sawAttackSpeedMulti: "sawAttackSpeedMulti",
    sawLifeTimeMulti: "sawLifeTimeMulti"
  },
  COPY_HERO_PROPERTIES: ["attack", "penetrate", "repel", "bulletCount", "attackSpeed", "sawRangeMulti", "sawAttackSpeedMulti", "sawLifeTimeMulti"],
  BATTLE_PARAM: {
    shopRefreshDiscount: "shopRefreshDiscount",
    tcoExpMulti: "tcoExpMulti",
    extraCoinReward: "extraCoinReward",
    settleRewardMulti: "settleRewardMulti",
    shopRefreshExtraCard: "shopRefreshExtraCard",
    shopRefreshLv2Rate: "shopRefreshLv2Rate"
  },
  ENTITY_TYPE: {
    HERO: "hero",
    MONSTER: "monster",
    MAGIC_UNIT: "magic_unit",
    BULLET: "bullet",
    SUB_HERO: "sub_hero",
    LOONG_HERO: "loong_hero",
    PROPERTY_BOARD: "property_board",
    TCO_BOX: "tco_box"
  },
  ROLE_STATE: {
    NONE: "none",
    IDLE: "idle",
    DOWN: "down",
    JUMP: "jump",
    ATTACK: "attack",
    WALK: "walk",
    RELOAD: "reload",
    HIT: "hit",
    DEAD: "dead"
  },
  ROLE_STATE_WEIGHT: {
    NONE: 0,
    IDLE: 1,
    DOWN: 1,
    JUMP: 1,
    ATTACK: 5,
    WALK: 1,
    RELOAD: 5,
    HIT: 9,
    DEAD: 10
  },
  BATTLE_ABNORMAL_STATE: {
    STUN: "stun",
    SLEEP: "sleep",
    FREEZE: "freeze",
    POISON: "poison",
    BLEED: "bleed"
  },
  BATTLE_RESULT: {
    FAIL: 0,
    SUCCESS: 1,
    SURRENDER: 2,
    TIME_OUT: 3
  },
  PROPERTY_NAME: {
    maxHp: "生命",
    attack: "攻击",
    defence: "防御"
  },
  ECONOMIC_RESOURCE: {
    COIN: "coin",
    GEM: "gem"
  },
  ECONOMIC_RESOURCE_LIST: ["coin", "gem", "ad_ticket", "card_1", "card_2", "card_3", "card_4", "card_5", "card_6", "card_7", "card_8", "card_9", "card_10", "card_11", "card_12"],
  ITEM: {
    COIN: "coin",
    GEM: "gem",
    AD_TICKET: "ad_ticket"
  },
  PLAYER_DEFAULT_ITEMS: [{
    id: "coin",
    quantity: 500
  }],
  ITEM_TYPE: {
    COMMON: "Common",
    ECONOMIC: "Economic",
    ENERGY: "Energy",
    CARD: "Card",
    RANDOM_CARD: "RandomCard",
    RANDOM_ITEM: "RandomItem"
  },
  DROP_ITEM_TYPE: {
    TICKET: "ticket",
    STONE: "stone",
    EQUIPMENT: "equipment",
    MATERIAL: "material",
    GEM: "gem"
  },
  MAX_DROP_ITEM_COUNT_ONCE: 2,
  ITEM_QUALITY: {
    GREY: "grey",
    WHITE: "white",
    GREEN: "green",
    BLUE: "blue",
    PURPLE: "purple",
    ORANGE: "orange",
    RED: "red",
    COLORFUL: "colorful",
    GOD: "god",
    CARD: "card"
  },
  ITEM_QUALITY_SORT_WEIGHT: {
    grey: 1,
    white: 2,
    green: 3,
    blue: 4,
    purple: 5,
    orange: 6,
    red: 7,
    colorful: 8,
    god: 9
  },
  TALENT_QUALITY_COLOR: {
    white: new cc.color(206, 238, 205),
    green: new cc.color(157, 240, 161),
    blue: new cc.color(82, 231, 255),
    purple: new cc.color(209, 67, 245),
    orange: new cc.color(255, 239, 65)
  },
  ITEM_TAG: {
    LIMIT: "limit",
    MYSTERY: "mystery"
  },
  EQUIPMENT_QUALITY_NAME: {
    grey: "残次",
    white: "普通",
    green: "精良",
    blue: "稀有",
    purple: "史诗",
    orange: "传奇",
    red: "至尊",
    colorful: "神话",
    god: "神器"
  },
  EQUIPMENT_QUALITY_SPRITE: {
    grey: "quality/white",
    white: "quality/white",
    green: "quality/green",
    blue: "quality/blue",
    purple: "quality/purple",
    orange: "quality/orange",
    red: "quality/red",
    colorful: "quality/colorful",
    god: "quality/colorful"
  },
  PLATFORM_SCRIPT_CONFIG: {
    common: {
      Share: "CommonShare",
      DataMgr: "CommonDataMgr",
      PlatformUtils: "CommonUtils",
      GameAnalytics: "CommonGameAnalytics",
      Ads: "CommonAds",
      PayUtils: "CommonPayUtils"
    },
    ios: {
      DataMgr: "IosDataMgr",
      PlatformUtils: "IosPlatformUtils",
      Ads: "IosAds",
      GameAnalytics: "IosGameAnalytics",
      PayUtils: "CommonPayUtils"
    },
    android: {
      DataMgr: "AndroidDataMgr",
      PlatformUtils: "AndroidPlatformUtils",
      Ads: "AndroidAds",
      GameAnalytics: "FattoyGameAnalytics",
      PayUtils: "AndroidPayUtils"
    },
    wechat: {
      DataMgr: "wechatDataMgr",
      PlatformUtils: "WechatUtils",
      Ads: "WechatAds",
      Share: "WechatShare",
      GameAnalytics: "wechatGameAnalytics"
    },
    tt: {
      DataMgr: "ttDataMgr",
      PlatformUtils: "ttPlatformUtils",
      Ads: "ttAds",
      Share: "ttShare",
      GameAnalytics: "ttGameAnalytics"
    },
    ks: {
      DataMgr: "ksDataMgr",
      PlatformUtils: "ksPlatformUtils",
      Ads: "ksAds",
      Share: "ksShare",
      GameAnalytics: "ksGameAnalytics"
    }
  },
  PLATFORM_LIST: {
    ios: "ios",
    fattoyTest: "fattoyTest",
    test: "test",
    tx: "tx",
    ks: "ks",
    ksx: "ksx",
    all: "all",
    android: "android"
  },
  SERVER_HOST: {
    IOS: "https://ws.fattoy.cn",
    ANDROID: "https://ws.fattoy.cn",
    TEST: "https://wsarchive.fattoy.cn"
  },
  CARD_BG: {
    grey: "qualityBg/ui_hm_card_0",
    green: "qualityBg/ui_hm_card_1",
    blue: "qualityBg/ui_hm_card_2",
    purple: "qualityBg/ui_hm_card_3",
    orange: "qualityBg/ui_hm_card_4",
    lock: "qualityBg/ui_hm_card_90"
  },
  CARD_STAR_BG: {
    green: "qualityBg/ui_hm_card_1_st",
    blue: "qualityBg/ui_hm_card_2_st",
    purple: "qualityBg/ui_hm_card_3_st",
    orange: "qualityBg/ui_hm_card_3_st"
  },
  ITEM_BG: {
    green: "itemBG/ui_n_item_q_a",
    blue: "itemBG/ui_n_item_q_b",
    purple: "itemBG/ui_n_item_q_c"
  },
  CARD_LIT_BG: {
    green: "qualityBg/ui_ad_b_rc_a1",
    blue: "qualityBg/ui_ad_b_rc_a2",
    purple: "qualityBg/ui_ad_b_rc_a3"
  },
  BATTLE_CARD_MAX_LIMIT: 8,
  SLOT_UNLOCK_CHAPTER: {
    6: 2,
    7: 4
  },
  CARD_MAX_LEVEL: 10,
  CARD_STATE: {
    unlock: 0,
    rest: 1,
    battle: 2
  },
  CARD_PROPERTY_ICON: (i = {
    type: "property/ui_hm_card_dt_at_type",
    attackSpeed: "property/ui_hm_card_dt_at_speed",
    attack: "property/ui_hm_card_dt_at_atk",
    attackRange: "property/ui_hm_card_dt_at_range",
    maxHp: "property/ui_hm_card_dt_at_hp",
    attackInterval: "property/ui_hm_card_dt_at_cd",
    addCoin: "property/ui_hm_card_dt_at_effect",
    addShields: "property/ui_hm_card_dt_at_effect",
    addEngry: "property/ui_hm_card_dt_at_effect",
    addHp: "property/ui_hm_card_dt_at_effect",
    addAttack: "property/ui_hm_card_dt_at_effect"
  }, i.addShields = "property/ui_hm_card_dt_at_effect", i),
  LANGUAGE_GROUP: {
    COMMON: "COMMON"
  },
  DAILY_TIME: 86400,
  COMMON_BOX_REFRESH_INTERVAL: 3600,
  DAILY_SHOP_REFRESH_COUNT: 15,
  ENERGY_INCREASE_TIME: 300,
  COMMON_BOX_EXP: 30,
  RARE_BOX_EXP: 200,
  SHOP_PRODUCT_DISCOUNT_RATE: [{
    discount: 100,
    weight: 1e3
  }, {
    discount: 90,
    weight: 100
  }, {
    discount: 80,
    weight: 50
  }, {
    discount: 70,
    weight: 20
  }],
  BOX_REWARD_ID: {
    COMMON: "normal",
    RARE: "huge"
  },
  SWEEP_TIME_LIMIT: 5,
  SWEEP_AD_TIME_LIMIT: 5,
  SIDE_BAR_REWARD: [{
    id: "gem",
    quantity: 50
  }],
  DESK_TOP_REWARD: [{
    id: "gem",
    quantity: 50
  }],
  FEED_SUBSCRIBE_REWARD: [{
    id: "gem",
    quantity: 50
  }],
  REVIVE_TIME: {
    main: 1,
    endless: 0
  },
  REVIVE_ADD_COIN: 30,
  FREE_GEM: "gem_free",
  FREE_COIN: "coin_free",
  SUB_BATTLE_REWARD: [{
    id: "coin",
    quantity: 50
  }],
  ENDLESS_BATTLE_REWARD: [{
    id: "coin",
    quantity: 50
  }],
  SUB_BATTLE_STAGE_CHOSE: true,
  ATTACK_SPEED_MAX_VALUE: 4e4,
  SUB_BATTLE_STAGE_COUNT: {
    sub: 5,
    boss: 1,
    loong: 3,
    hun: 1,
    match3: 3,
    stone: 3,
    tunnel: 4,
    bridge: 1,
    hopper: 3,
    chong: 5,
    snake: 2
  },
  DRAGON_COLOR: ["texture/Dragon/db_0", "texture/Dragon/db_1", "texture/Dragon/db_2", "texture/Dragon/db_3", "texture/Dragon/db_4", "texture/Dragon/db_5", "texture/Dragon/db_6"],
  DRAGON_SPEED: 150,
  DRAGON_BACK_SPEED: 2e3,
  MAIN_SCENE_NAME: {
    main: "battle",
    endless: "endless"
  },
  SUB_SCENE_NAME: {
    sub: "subBattle",
    boss: "subBattle",
    loong: "loong",
    hun: "subBattle",
    match3: "match3",
    stone: "stone",
    tunnel: "tunnel",
    bridge: "subBattle",
    hopper: "hopper",
    chong: "loong",
    snake: "loong",
    paowu: "paowu"
  },
  SUB_LOADING_TYPE: {
    sub: "subBattle",
    boss: "subBattle",
    loong: "loong",
    hun: "subBattle",
    match3: "match3",
    stone: "stone",
    tunnel: "tunnel",
    bridge: "subBattle",
    hopper: "hopper",
    chong: "chong",
    snake: "snake",
    paowu: "paowu"
  },
  SHOW_SUB_BG2: {
    bridge: true
  },
  HIDE_SUB_BARRIER: {
    bridge: true,
    hopper: [false, false, true]
  },
  SUB_BG_ICON_PATH: {
    chong: {
      0: "texture/ui_l_bg",
      1: "texture/ui_l_bg",
      2: "texture/ui_l_bg",
      3: "texture/ui_l_bg",
      4: "texture/ui_l_bg"
    },
    snake: {
      0: "texture/ui_ny_bg",
      1: "texture/ui_ny_bg"
    }
  },
  SUB_DAMAGE_NUMBER_SWITCH: {
    hun: true,
    hopper: [false, false, true]
  },
  CAN_RESTART_CONFIG: {
    match3: true,
    stone: true
  },
  LOONG_NODE_MIN_COUNT: 3,
  LOONG_NODE_MAX_COUNT: 20,
  LOONG_BATTLE_START_X: -10,
  LOONG_BATTLE_CREATE_X: -90,
  LOONG_BATTLE_CREATE_Y: 1450,
  LOONG_NODE_INTERVAL_X: 40,
  LOONG_BATTLE_MIN_Y: 360,
  LOONG_BOMB_INTERVAL: .05,
  LOONG_TCO_POSITION_MIN_Y: 900,
  ROOM_2_STAGE_TYPE: {
    r: "main",
    e: "endless"
  },
  ENDLESS_MAX_GROUP: 10,
  ENDLESS_CIRCULATE_START_GROUP: 5,
  ENELESS_ROOM_GROUP: [{
    start: 0,
    interval: 3,
    index: 0
  }, {
    start: 3,
    interval: 5,
    index: 1
  }, {
    start: 8,
    interval: 8,
    index: 2
  }, {
    start: 16,
    interval: 11,
    index: 3
  }, {
    start: 27,
    interval: 14,
    index: 4
  }, {
    start: 41,
    interval: 20,
    index: 5
  }, {
    start: 61,
    interval: 40,
    index: 6
  }, {
    start: 101,
    interval: 40,
    index: 7
  }, {
    start: 141,
    interval: 99999,
    index: 8
  }],
  TCO_MAX_LEVEL: 99,
  BATTLE_AD_REWARD_SCENE: {
    VIDEO_RRESH: {
      main: "BattleVideoRefresh",
      endless: "BattleVideoRefreshEndless"
    },
    VIDEO_COIN: {
      main: "BattleVideoCoin",
      endless: "BattleVideoCoinEndless"
    },
    VIDEO_GRID: {
      main: "BattleShopGrid",
      endless: "BattleShopGridEndless"
    },
    VIDEO_TCO_REFRESH: {
      main: "BattleTcoRefresh",
      endless: "BattleTcoRefreshEndless"
    },
    VIDEO_TCO_CLAIM: {
      main: "BattleTcoClaimAll",
      endless: "BattleTcoClaimAllEndless"
    },
    VIDEO_LV3CARD: {
      main: "BattleLv3Card",
      endless: "BattleLv3CardEndless"
    },
    VIDEO_GRAD3: {
      main: "BattleGrid3",
      endless: "BattleGrid3Endless"
    }
  },
  HOPPER_MONSTER_POS_SETTING: {
    0: [700, 600, 200, 220, 500],
    1: [700, 600, 200, 220, 500],
    2: [0, 0, 0, 0, 0]
  },
  TASK_TYPE: {
    STORY: "story"
  },
  TASK_STATE: {
    COMPLETED: "Completed",
    STANDARDS: "Standards",
    RUNNING: "Running",
    FAIL: "Fail",
    NONE: "None"
  },
  SUB_REWARD_BOX_ICON: [{
    defaultValue: "shop/ui_st_chest_1",
    snake: "ui_st_s_1"
  }, {
    defaultValue: "shop/ui_st_chest_2",
    snake: "ui_st_s_2"
  }, {
    defaultValue: "shop/ui_st_chest_l"
  }],
  LOONG_SETTLE_ICON: {
    defaultValue: {
      index: 0
    },
    chong: {
      index: 0
    },
    loong: [{
      index: 0
    }, {
      index: 0
    }, {
      index: 1,
      skin: 1
    }],
    snake: {
      index: 1,
      skin: 3
    }
  }
};
window.Define = n;