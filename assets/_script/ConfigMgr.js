function i(t, e) {
  var i = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (i) {
    return (i = i.call(t)).next.bind(i);
  }
  if (Array.isArray(t) || (i = n(t)) || e && t && "number" == typeof t.length) {
    i && (t = i);
    var r = 0;
    return function () {
      if (r >= t.length) {
        return {
          done: true
        };
      } else {
        return {
          done: false,
          value: t[r++]
        };
      }
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function n(t, e) {
  if (t) {
    if ("string" == typeof t) {
      return r(t, e);
    }
    var i = Object.prototype.toString.call(t).slice(8, -1);
    "Object" === i && t.constructor && (i = t.constructor.name);
    if ("Map" === i || "Set" === i) {
      return Array.from(t);
    } else {
      if ("Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) {
        return r(t, e);
      } else {
        return undefined;
      }
    }
  }
}
function r(t, e) {
  (null == e || e > t.length) && (e = t.length);
  var i = 0;
  for (var n = new Array(e); i < e; i++) {
    n[i] = t[i];
  }
  return n;
}
cc.Class({
  extends: cc.Component,
  isConfigInit: null,
  LanguageConfig: null,
  StageConfig: null,
  needCheckConfigList: null,
  isCheckingConfig: null,
  properties: {},
  onLoad() {
    window.ConfigMgr = this;
    cc.game.addPersistRootNode(this.node);
    this.isConfigInit = false;
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.CONFIG, this.initConfigs, this);
    this.needCheckConfigList = [];
    this.isCheckingConfig = false;
  },
  initConfigs() {
    if (!this.isConfigInit) {
      this.RoomConfig = require("RoomConfig").config;
      this.CardConfig = require("CardConfig").config;
      this.CardUpgradeCostConfig = require("CardUpgradeCostConfig").config;
      this.CharacterConfig = require("CharacterConfig").config;
      this.CharacterStateConfig = require("CharacterStateConfig").config;
      this.ItemConfig = require("ItemConfig").config;
      this.BuffConfig = require("BuffConfig").config;
      this.TCOConfig = require("TCOConfig").config;
      this.BattleFxConfig = require("BattleFxConfig").config;
      this.MagicUnitConfig = require("MagicUnitConfig").config;
      this.CardLevelPropertyConfig = require("CardLevelPropertyConfig").config;
      this.BoxLevelConfig = require("BoxLevelConfig").config;
      this.DailySignInConfig = require("DailySignInConfig").config;
      this.TaskConfig = require("TaskConfig").config;
      this.SoundConfig = require("SoundConfig").config;
      this.GuideConfig = require("GuideConfig").config;
      this.LanguageConfig = require("LanguageConfig").config;
      this.EnergyConfig = require("EnergyConfig").config;
      this.ShopConfig = require("ShopConfig").config;
      this.ModuleUnlockConfig = require("ModuleUnlockConfig").config;
      this.GotoConfig = require("GotoConfig").config;
      this.PropertyBoardConfig = require("PropertyBoardConfig").config;
      this.PropertyBoardGroupConfig = require("PropertyBoardGroupConfig").config;
      this.LoongTcoConfig = require("LoongTcoConfig").config;
      this.MonsterPoolConfig = require("MonsterPoolConfig").config;
      this.EndlessRoomConfig = require("EndlessRoomConfig").config;
      this.StoryConfig = require("StoryConfig").config;
      this.parseBoxPoolConfig();
      this.parseCardUpgradeCostConfig();
      this.parseStageConfig();
      this.parseRoomConfig();
      this.parseEndlessRoomConfig();
      this.parseItemConfig();
      this.parseShopConfig();
      this.isConfigInit = true;
      GlobalEvent.emit("GAME_CONFIG_INITED");
      console.log("初始化++++++++++");

      // // 给所有角色攻击力加1
      // for (var characterId in this.CharacterConfig) {
      //   if (this.CharacterConfig.hasOwnProperty(characterId)) {
      //     var character = this.CharacterConfig[characterId];
      //     if (character.attack !== undefined && typeof character.attack === 'number') {
      //        character.attack += 1;
      //       // console.log("🔧 增加卡牌等级属性攻击力:", characterId, "新攻击:", character.attack);
      //     }
      //   }
      // }

      // 给所有卡牌等级属性配置的攻击力加1
      for (var cardLevelKey in this.CardLevelPropertyConfig) {
        if (this.CardLevelPropertyConfig.hasOwnProperty(cardLevelKey)) {
          var cardLevel = this.CardLevelPropertyConfig[cardLevelKey];
          if (cardLevel.attack !== undefined && typeof cardLevel.attack === 'number') {
            cardLevel.attack += 1;
            cardLevel.maxHp += 1;
            
            // console.log("🔧 增加卡牌等级属性攻击力:", cardLevelKey, "新攻击:", cardLevel.attack);
          }
        }
      }

      


      }

     
      
  },
 
  checkPropertyBoardConfig() {
    for (var t in this.PropertyBoardGroupConfig) {
      if (Object.prototype.hasOwnProperty.call(this.PropertyBoardGroupConfig, t)) {
        var e = this.PropertyBoardGroupConfig[t];
        var i = e.leftPool.split("|");
        var n = e.rightPool.split("|");
        for (var r = 0; r < i.length; r++) {
          var o = i[r];
          this.PropertyBoardConfig[o] || this.LoongTcoConfig[o] || console.error("-----配置错误-----", o);
        }
        for (var a = 0; a < n.length; a++) {
          var s = n[a];
          this.PropertyBoardConfig[s] || this.LoongTcoConfig[s] || console.error("-----配置错误-----", s);
        }
      }
    }
  },
  getPoolItemList(t, e) {
    var i = this.getBoxPoolConfig(t);
    if (!i) {
      return e;
    }
    var n = i.itemWeightList;
    if ("pool" == i.type) {
      for (var r = 0; r < n.length; r++) {
        var o = n[r];
        this.getPoolItemList(o.id, e);
      }
    } else if ("item" == i.type) {
      for (var a = 0; a < n.length; a++) {
        var s = n[a];
        e.push({
          id: s.id,
          quantity: s.min || 1,
          params: s.params
        });
      }
    }
    return e;
  },
  addCheckConfig(t, e) {
    for (var i = 0; i < this.needCheckConfigList.length; i++) {
      if (this.needCheckConfigList[i] === e) {
        return;
      }
    }
    this.needCheckConfigList.push({
      name: t,
      config: t
    });
    this.unschedule(this.startCheckConfigSum);
    this.scheduleOnce(this.startCheckConfigSum, 5);
  },
  startCheckConfigSum() {
    this.isCheckingConfig = true;
  },
  update() {
    this.isCheckingConfig && this.checkConfigSum();
  },
  checkConfigSum() {
    if (this.needCheckConfigList.length <= 0) {
      this.isCheckingConfig = false;
    } else {
      var t = this.needCheckConfigList.pop();
      this._checkConfigSum(t);
    }
  },
  _checkConfigSum(t) {
    var e = t.config;
    if (e && e.checkSum && !(e.checkSum <= 1)) {
      var i = 1;
      for (var n in e) {
        if (e.hasOwnProperty(n)) {
          var r = e[n];
          "number" == typeof r && "checkSum" !== n && (i += r);
        }
      }
      if (Math.abs(i - e.checkSum) >= .01) {
        console.error("-----检测到配置被改动----", e);
        GlobalEvent.emit("ADD_CONFIG_CHEAT", t.name, t.config);
      }
    }
  },
  getAttackTagList(t) {
    if (!t.tagList) {
      if (t.tags) {
        t.tagList = t.tags.split("|");
      } else {
        t.tagList = [];
      }
    }
    return t.tagList;
  },
  parseStageConfig() {
    var e = require("StageConfig").config;
    this.StageConfig = {};
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      var r = n.stageType;
      this.StageConfig[r] || (this.StageConfig[r] = []);
      this.StageConfig[r][n.index] = n;
    }
  },
  getStageConfig(t, e, i) {
    t = t || Define.STAGE_TYPE.MAIN;
    if (this.StageConfig[t]) {
      var n = this.StageConfig[t][e];
      i && this.addCheckConfig("StageConfig", n);
      return n;
    }
  },
  getStageDropConfig(t, e) {
    var i = this.getStageConfig(t, e);
    if (i) {
      if (!i.dropList) {
        var n = i.dropReward.split(";");
        var r = [];
        for (var o = 0; o < n.length; o++) {
          var a = n[o].split("|");
          var s = a[0];
          var c = parseInt(a[1]);
          r.push({
            id: s,
            quantity: c
          });
        }
        i.dropList = r;
      }
      return i.dropList;
    }
  },
  getStageConfigListByType(t) {
    t = t || Define.STAGE_TYPE.MAIN;
    if (this.StageConfig[t]) {
      return this.StageConfig[t];
    } else {
      return [];
    }
  },
  getStageName(t, e) {
    var i = this.getStageConfig(t, e);
    if (i) {
      return i.name;
    }
  },
  getAllStageConfig() {
    return this.StageConfig[Define.STAGE_TYPE.MAIN];
  },
  parseRoomConfig() {
    this.RoomListConfig = {};
    for (var t in this.RoomConfig) {
      var e = t.split("_");
      if (!(e.length < 2)) {
        var i = Define.ROOM_2_STAGE_TYPE[e[0].slice(0, 1)];
        var n = parseInt(e[0].slice(1, e[0].length));
        var r = parseInt(e[1]);
        i || cc.error("配置错误", t);
        NaN != n && NaN != r || cc.error("配置错误", t);
        this.RoomListConfig[i] || (this.RoomListConfig[i] = {});
        this.RoomListConfig[i][n] || (this.RoomListConfig[i][n] = []);
        this.RoomListConfig[i][n][r - 1] = t;
      }
    }
  },
  parseEndlessRoomConfig() {
    this.EndlessRoomListConfig = {};
    for (var t in this.EndlessRoomConfig) {
      var e = this.EndlessRoomConfig[t];
      var i = e.roomType;
      var n = e.group - 1;
      this.EndlessRoomListConfig[i] || (this.EndlessRoomListConfig[i] = []);
      var r = this.EndlessRoomListConfig[i];
      if (Utils.isInteger(n)) {
        r[n] || (r[n] = []);
        r[n].push(t);
      }
    }
  },
  _getStageRoomList(t, e) {
    this.RoomListConfig[t] && this.RoomListConfig[t][e] || this.parseRoomConfig();
    return this.RoomListConfig[t] && this.RoomListConfig[t][e];
  },
  getStageRoomList(t, e) {
    t = t || Define.STAGE_TYPE.MAIN;
    var i = this._getStageRoomList(t, e);
    var n = [];
    if (!i) {
      return n;
    }
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      this.getRoomConfig(o).roomType == Define.ROOM_TYPE.NORMAL && n.push(o);
    }
    return n;
  },
  getEndlessRoomList(t) {
    this.EndlessRoomListConfig[t] || this.parseEndlessRoomConfig();
    return this.EndlessRoomListConfig[t];
  },
  getEndlessRoomConfig(t) {
    return this.EndlessRoomConfig[t];
  },
  getRoomConfig(t) {
    return this.RoomConfig[t];
  },
  parseRangeInfo(t) {
    if (!Utils.isStringNull(t)) {
      var e = t.split("|");
      var i = {};
      i.shape = e[0];
      i.x = Utils.parseIntParams(e[1]) || 0;
      i.y = Utils.parseIntParams(e[2]) || 0;
      switch (i.shape) {
        case Define.RANGE_SHAPE.CIRCLE:
          i.radius = Utils.parseIntParams(e[3]) || 0;
          break;
        case Define.RANGE_SHAPE.RECT:
          i.width = Utils.parseIntParams(e[3]) || 0;
          i.height = Utils.parseIntParams(e[4]) || 0;
      }
      return i;
    }
  },
  getCardConfig(t) {
    return this.CardConfig[t];
  },
  getAllCardList() {
    var t = [];
    for (var e in this.CardConfig) {
      this.CardConfig.hasOwnProperty(e) && t.push(e);
    }
    return t;
  },
  getAllHeroCardList() {
    var t = [];
    for (var e in this.CardConfig) {
      this.CardConfig.hasOwnProperty(e) && "hero" == this.CardConfig[e].type && t.push(e);
    }
    return t;
  },
  getCardProperty(t, e) {
 
    var i = this.CardLevelPropertyConfig[t + "_" + e];
    var n = {};
    for (var r in i) {
      "checkSum" !== r && (n[r] = i[r]);
    }
    // console.log("🔍 getCardProperty 调用:", t, "等级:", e);
    // console.log("🔍 原始配置:", JSON.stringify(i));
    return n;
    // console.log("获取配置+++");
    // var i = this.CardLevelPropertyConfig[t + "_" + e];
    // var n = {};
    // for (var r in i) {
    //     if ("checkSum" !== r) {
    //         n[r] = i[r];
    //         // 如果是攻击力属性，就+1
    //         if (r === "attack") {
    //             n[r] = i[r] + 1;
    //              console.log("🔧 增加卡牌攻击力:", t, "等级:", e, "原攻击:", i[r], "新攻击:", n[r]);
    //         }
    //     }
    // }
    // return n;
  },
  parseCardUpgradeCostConfig() {
    var e = require("CardUpgradeCostConfig").config;
    this.CardUpgradeCostConfig = {};
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      var r = n.quality;
      this.CardUpgradeCostConfig[r] || (this.CardUpgradeCostConfig[r] = []);
      this.CardUpgradeCostConfig[r][n.level] = n;
    }
  },
  getCardUpgradeCost(t, e) {
    t = t || Define.ITEM_QUALITY.GREEN;
    if (this.CardUpgradeCostConfig[t]) {
      var i = this.CardUpgradeCostConfig[t][e];
      if (i) {
        return {
          coin: i.cost,
          card: i.cards
        };
      }
    }
  },
  getCharacterConfig(t) {
    return this.CharacterConfig[t];
   
  },
  canChangeCharacterState(t, e) {
    return !!Utils.isStringNull(t) || !!this.CharacterStateConfig[t] && this.CharacterStateConfig[t][e];
  },
  getCharacterProperties(t) {
    console.log("getCharacterProperties+++++");
    var e = this.getCharacterConfig(t);
    if (e) {
    
      return {
        roleId: t,
        templateId: t,
        name: e.name,
        prefab: e.prefab,
        scale: e.scale,
        type: e.type,
        dropTag: e.dropTag,
        walkVelocity: e.walkVelocity,
        standardVelocity: e.standardVelocity,
        runVelocity: e.runVelocity,
        comeOutAnim: e.comeOutAnim,
        maxHp: e.maxHp,
        defence: e.defence,
        attack: e.attack,
        repel: e.repel,
        antiRepel: e.antiRepel,
        icon: e.icon,
        strike: e.strike,
        crit: e.crit || 0,
        dodge: e.dodge || 0,
        antiStrike: e.antiStrike,
        downTime: e.downTime,
        pauseTime: e.pauseTime,
        stiff: e.stiff,
        antiStiff: e.antiStiff,
        aiInfo: e.aiInfo,
        dropMulti: e.dropMulti,
        coin: e.coin,
        coinCount: e.coinCount
      };
    }
    cc.error("角色配置错误，无角色id", t);
  },
  getCharacterBuffList(t) {
    var e = this.getCharacterConfig(t);
    if (!e) {
      return [];
    }
    if (e.buffList) {
      return e.buffList;
    }
    if (!e.defaultBuffs) {
      return [];
    }
    var n;
    var r = [];
    for (var o = i(e.defaultBuffs.split("|")); !(n = o()).done;) {
      var a = n.value.split(";");
      if (a.length > 1) {
        for (var s = 0; s < a[1]; s++) {
          r.push(a[0]);
        }
      } else {
        r.push(a[0]);
      }
    }
    e.buffList = r;
    return r;
  },
  getItemConfig(t) {
    return this.ItemConfig[t];
  },
  parseItemConfig() {
    this.ItemIndex2Id = {};
    for (var t in this.ItemConfig) {
      var e = this.ItemConfig[t];
      this.ItemIndex2Id[e.index] = t;
    }
  },
  getItemIndex(t) {
    var e = this.getItemConfig(t);
    if (e) {
      return e.index;
    } else {
      return -1;
    }
  },
  getItemIdByIndex(t) {
    return this.ItemIndex2Id[t];
  },
  getBuffConfig(t) {
    return this.BuffConfig[t];
  },
  getBuffDesc(t) {
    var e = this.BuffConfig[t];
    if (!e || e.isNotShow) {
      return "";
    } else {
      return LanguageMgr.getLocalizedString("buff_desc_" + t);
    }
  },
  getBattleFxConfig(t) {
    return this.BattleFxConfig[t];
  },
  getTcoConfig(t) {
    return this.TCOConfig[t];
  },
  parseTcoConfig(t) {
    if (!t.conditionList) {
      var e = [];
      for (var i = 1; i < 5; i++) {
        var n = t["preConditions" + i];
        if (!Utils.isStringNull(n)) {
          var r = n.split("|");
          var o = [];
          for (var a = 0; a < r.length; a++) {
            var s = r[a].split(":");
            s[1] = Utils.parseIntParams(s[1]);
            o.push(s);
          }
          e.push(o);
        }
      }
      t.conditionList = e;
      return t;
    }
  },
  getTcoConditionList(t) {
    var e = this.getTcoConfig(t);
    if (e) {
      e.conditionList || (e = this.parseTcoConfig(e));
      return e.conditionList;
    }
  },
  getBoxLevelConfig(t) {
    return this.BoxLevelConfig[t];
  },
  getAllTcoOptions() {
    return this.TCOConfig;
  },
  getMagicUnitConfig(t) {
    return this.MagicUnitConfig[t];
  },
  getAllEquipmentList() {
    return this.EquipmentConfig;
  },
  parseEquipmentList() {
    this.EquipmentIndex2Id = {};
    for (var t in this.EquipmentConfig) {
      var e = this.EquipmentConfig[t];
      this.EquipmentIndex2Id[e.index] = t;
    }
  },
  getEquipmentTemplateIdByIndex(t) {
    return this.EquipmentIndex2Id[t];
  },
  getEquipmentConfig(t, e) {
    var i = this.EquipmentConfig[t];
    e && this.addCheckConfig("EquipmentConfig", i);
    return i;
  },
  getEquipmentLevelConfigAll() {
    return this.EquipmentLevelConfig;
  },
  getEquipmentLevelConfig(t, e) {
    var i = this.EquipmentLevelConfig[t - 1];
    e && this.addCheckConfig("EquipmentLevelConfig", i);
    return i;
  },
  getEquipmentFightPoint(t, e, i) {
    if (e > this.getEquipmentMaxLevel(t)) {
      return 0;
    }
    var n = this.getEquipmentConfig(t);
    var r = n.extraFightPoint || 0;
    return this.getEquipmentLevelConfig(e, i)["fp_" + n.quality] + r;
  },
  getRoleCardBg(t) {
    return Define.CARD_BG[t];
  },
  getRoleCardStar(t) {
    return Define.CARD_STAR_BG[t];
  },
  getItemIconBg(t) {
    return Define.ITEM_BG[t];
  },
  getDailySignInConfig(t) {
    return this.DailySignInConfig[t % this.DailySignInConfig.length];
  },
  getTaskConfig(t) {
    return this.TaskConfig[t];
  },
  parseTreasureBoxConfig() {
    this.treasureBoxConfig = {};
    var e = require("TreasureBoxConfig").config;
    for (var i in e) {
      var n = e[i];
      var r = [];
      for (var o = 1; o < 99; o++) {
        var a = n["itemPool" + o];
        if (Utils.isStringNull(a)) {
          break;
        }
        r.push(a);
      }
      this.treasureBoxConfig[i] = {
        rewardCount: n.rewardCount,
        poolList: r
      };
    }
  },
  getTreasureBoxConfig(t) {
    var e = this.treasureBoxConfig[t];
    if (e) {
      return e;
    }
    cc.error("No treasure box config:", t);
  },
  parseItemPoolConfig(t) {
    var e = [];
    for (var i = 1; i < 99; i++) {
      var n = t["item" + i];
      if (Utils.isStringNull(n)) {
        break;
      }
      var r = (n = n.split("|"))[0];
      var o = Utils.parseIntParams(n[1]) || 1;
      var a = Utils.parseIntParams(n[2]) || 1;
      var s = n[3];
      var c = t["weight" + i] || 1;
      e.push({
        id: r,
        min: o,
        max: a,
        params: s,
        weight: c
      });
    }
    t.itemList = e;
    return t;
  },
  getRandomItems(t, e, i) {
    "string" == typeof t && (t = t.split("|"));
    Utils.isNull(e) && (e = 99999);
    "number" == typeof i && (i = Utils.newRandomObj(i));
    i = i || Utils.newRandomObj(this.PlatformUtils.getRealServerTime());
    var n = [];
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      n.push(this.randomPoolResult(o, i));
      if (n.length >= e) {
        break;
      }
    }
    return ItemMgr.getFinalItemList(n, i);
  },
  getBoxPoolConfig(t) {
    var e = this.boxPoolConfig[t];
    if (e) {
      if (e.itemWeightList) {
        return e;
      }
      cc.error("No itemlist", t);
    } else {
      cc.error("No box pool config:", t);
    }
  },
  getRewardListFromConfig(t, e) {
    var i = [];
    e = e || "reward";
    for (var n = 1; n < 99; n++) {
      var r = t[e + n];
      if (Utils.isStringNull(r)) {
        break;
      }
      var o = (r = r.split("|"))[0];
      var a = Utils.parseIntParams(r[1]);
      var s = r[2];
      i.push({
        id: o,
        quantity: a,
        params: s
      });
    }
    return i;
  },
  getGuideConfig(t) {
    return this.GuideConfig[t];
  },
  getGuideIdByIndex(t) {
    return this.guide_index_2_id[t];
  },
  getStoryConfig(t) {
    return this.StoryConfig[t];
  },
  parseGuideRewardConfig() {
    this.guide_flag_list = {};
    this.guide_index_2_id = {};
    for (var t in this.GuideConfig) {
      var e = this.GuideConfig[t];
      var i = e.finishFlag;
      this.guide_index_2_id[e.index] = t;
      i && (this.guide_flag_list[i] = e.index);
    }
  },
  getGuideFinishFlagIndex(t) {
    return this.guide_flag_list[t];
  },
  getFinishFlagByIndex(t) {
    var e = this.guide_index_2_id[t];
    if (!e) {
      return null;
    }
    var i = this.GuideConfig[e];
    if (i) {
      return i.finishFlag;
    } else {
      return null;
    }
  },
  getLanguageConfig() {
    return this.LanguageConfig;
  },
  getWordsById(t) {
    return this.LanguageConfig[t];
  },
  parseBoxPoolConfig() {
    this.boxPoolConfig = {};
    var e = require("BoxPoolConfig").config;
    for (var i in e) {
      var n = 0;
      var r = [];
      var o = e[i];
      switch (o.type) {
        case "pool":
          for (var a = 1; a < 99; a++) {
            var s = o["item" + a];
            if (Utils.isStringNull(s)) {
              break;
            }
            var c = o["weight" + a] || 0;
            if (c > 0) {
              n += c;
              r.push({
                id: s,
                weight: n
              });
            }
          }
          break;
        case "item":
          for (var u = 1; u < 99; u++) {
            var l = o["item" + u];
            if (Utils.isStringNull(l)) {
              break;
            }
            var h = o["weight" + u] || 0;
            if (h > 0) {
              var d = (l = l.split("|"))[0];
              var f = Utils.parseIntParams(l[1]) || 1;
              var g = Utils.parseIntParams(l[2]);
              null == g && (g = f);
              var p = l[3];
              n += h;
              r.push({
                id: d,
                min: f,
                max: g,
                params: p,
                weight: n
              });
            }
          }
      }
      this.boxPoolConfig[i] = {
        type: o.type,
        maxWeight: n,
        itemWeightList: r
      };
    }
  },
  randomPoolResult(t, e) {
    var i = this.boxPoolConfig[t];
    if (i) {
      var n = Utils.randomByPipeSeed(e, 0, i.maxWeight);
      var r = i.itemWeightList;
      var o = null;
      for (var a = 0; a < r.length; a++) {
        var s = r[a];
        if (n <= s.weight) {
          o = s;
          break;
        }
      }
      if (!o) {
        return null;
      }
      if ("pool" == i.type) {
        return this.randomPoolResult(o.id, e);
      }
      if ("item" == i.type) {
        var c;
        c = o.min == o.max ? o.min : Utils.randomByPipeSeed(e, o.min, o.max);
        return {
          id: o.id,
          quantity: c,
          params: o.params
        };
      }
      return null;
    }
    cc.error("No box pool config:", t);
  },
  getGotoConfig(t) {
    return this.GotoConfig[t];
  },
  getModuleUnlockConfig(t) {
    return this.ModuleUnlockConfig[t];
  },
  getAllModuleUnlockList() {
    return this.ModuleUnlockConfig;
  },
  parseConfigRewardList(t, e, i) {
    var n = [];
    for (var r = 0; r < i.length; r++) {
      var o = i[r];
      if (t[o]) {
        var a = t[o].split("|");
        var s = {
          id: a[0],
          quantity: Utils.parseIntParams(a[1])
        };
        a.length > 2 && (s.params = a[2]);
        n.push(s);
      }
    }
    t[e] = n;
  },
  getShopConfig(t) {
    return this.ShopConfig[t];
  },
  getShopProductPool() {
    var t = this.shopProductPool;
    return JSON.parse(JSON.stringify(t));
  },
  getShopPoolWeightDic() {
    return this.shopPoolWeightDic;
  },
  parseShopConfig() {
    this.shopPoolWeightDic = {};
    this.shopProductPool = {};
    this.ShopTypeProductConfig = {};
    for (var t in this.ShopConfig) {
      var e = this.ShopConfig[t];
      e.priceData = this.parseReward(e, "price");
      e.itemData = this.parseReward(e, "item");
      var i = e.type;
      if (i) {
        this.ShopTypeProductConfig[i] || (this.ShopTypeProductConfig[i] = []);
        this.ShopTypeProductConfig[i].push(t);
        var n = e.pool;
        var r = e.weight;
        if (n && r) {
          this.shopPoolWeightDic[n] || (this.shopPoolWeightDic[n] = {
            type: i,
            maxWeight: 0,
            itemWeightList: []
          });
          var o = this.shopPoolWeightDic[n];
          e.probability && (o.probability = e.probability);
          o.maxWeight += r;
          o.itemWeightList.push({
            id: t,
            weight: o.maxWeight
          });
        }
      }
    }
    for (var a in this.shopPoolWeightDic) {
      var s = this.shopPoolWeightDic[a];
      var c = s.type;
      this.shopProductPool[c] || (this.shopProductPool[c] = []);
      if (s.probability) {
        this.shopProductPool[c].push({
          id: a,
          weight: s.probability
        });
      } else {
        this.shopProductPool[c].push(a);
      }
    }
  },
  parseReward(t, e) {
    var i = t[e];
    if (i) {
      var n = i.split("|");
      var r = n[0];
      if (!(n.length < 2 || Utils.isStringNull(r))) {
        return {
          id: r,
          quantity: Utils.parseIntParams(n[1]),
          params: n[2]
        };
      }
    }
  },
  parseRewardItems(t, e) {
    var i = [];
    var n = t[e];
    if (!n) {
      return i;
    }
    var r = n.split(";");
    for (var o = 0; o < r.length; o++) {
      var a = r[o].split("|");
      var s = a[0];
      if (!(a.length < 2 || Utils.isStringNull(s))) {
        var c = {
          id: s,
          quantity: Utils.parseIntParams(a[1]),
          params: a[2]
        };
        i.push(c);
      }
    }
    return i;
  },
  getAllShopProduct() {
    return this.ShopConfig;
  },
  getPropertyBoardConfig(t) {
    return this.PropertyBoardConfig[t];
  },
  getLoongTcoConfig(t) {
    return this.LoongTcoConfig[t];
  },
  getMonsterPoolConfig(t) {
    return this.MonsterPoolConfig[t];
  },
  getPropertyBoardGroupConfig(t) {
    return this.PropertyBoardGroupConfig[t];
  },
  getEnergyConfig(t) {
    return this.EnergyConfig[t];
  },
  getAllEnergyConfig() {
    return this.EnergyConfig;
  },
  parseMultiRewardConfig(t, e, i) {
    var n = [];
    var r = 0;
    for (var o = 1; o < 99; o++) {
      var a = t[i + o];
      if (Utils.isStringNull(a)) {
        break;
      }
      var s = (a = a.split("|"))[0];
      var c = Utils.parseIntParams(a[1]);
      var u = a[2];
      n.push({
        id: s,
        quantity: c,
        params: u
      });
      r = o;
    }
    if (r > 0) {
      t[e] = n;
      for (var l = 1; l <= r; l++) {
        delete t[i + l];
      }
    }
  },
  checkConfig() {
    for (var t in this.ItemConfig) {
      var e = this.ItemConfig[t];
      if (e.icon) {
        this.getWordsById("item_name_" + t) || cc.error("道具" + t + "未配置名称文本");
        this.getWordsById("item_desc_" + t) || cc.error("道具" + t + "未配置描述文本");
      }
      if (e.getWay) {
        var i = e.getWay.split("|");
        for (var n = 0; n < i.length; n++) {
          var r = i[n];
          this.GotoConfig[r];
          this.getWordsById("goto_aim_" + r) || cc.error("前往" + r + "未配置名称文本");
        }
      }
    }
    for (var o in this.CharacterConfig) {
      // console.log("角色配置信息");
      if (!(o.indexOf("test_") >= 0)) {
        var a = this.CharacterConfig[o];
        "boss" != a.type && "elite" != a.type || this.getWordsById("character_name_" + o) || cc.error("角色" + o + "未配置名称");
      }
    }
    for (var s in this.DamageEffectConfig) {
      this.DamageEffectConfig[s].damagesStatisticsTag && (this.getWordsById("statistics_" + s) || cc.error("伤害效果" + s + "未配置统计名称"));
    }
  },
  parseItem(t, e) {
    undefined === e && (e = "|");
    var i = t.split(e);
    return {
      id: i[0],
      quantity: parseInt(i[1]),
      params: i[2]
    };
  },
  parseItemList(t, e, i) {
    undefined === e && (e = ";");
    undefined === i && (i = "|");
    var n = [];
    var r = t.split(e);
    for (var o in r) {
      var a = r[o];
      var s = this.parseItem(a, i);
      n.push(s);
    }
    return n;
  },
  parseList(t, e, i) {
    undefined === i && (i = ";");
    if (!t) {
      return [];
    }
    var n = t.split(i);
    var r = [];
    for (var o in n) {
      var a = n[o];
      var s = e && e(a) || a;
      r.push(s);
    }
    return r;
  },
  parseStrList(t, e) {
    undefined === e && (e = ";");
    return this.parseList(t, null, e);
  },
  parseIntList(t, e) {
    undefined === e && (e = ";");
    return this.parseList(t, parseInt, e);
  },
  onDestroy() {
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.CONFIG, this.initConfigs, this);
  }
});