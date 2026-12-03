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
var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  stepList: null,
  triggerHandlerList: null,
  finishHandlerList: null,
  properties: {
    flag_list: {
      visible: false,
      get() {
        return this.getDataByKey("flag_list");
      }
    }
  },
  onLoad() {
    this._super();
    this.stepList = {};
    this.triggerHandlerList = {};
    this.finishHandlerList = {};
    this.on("PLAYER_DATA_LOADED", this.onPlayerDataLoaded);
  },
  resetGuideMgr() {
    this.stepList = {};
    this.triggerHandlerList = {};
    this.finishHandlerList = {};
    this.offAll();
    this.checkGuide();
  },
  initDataKey() {
    this._super();
    this.addDataKey("flag_list");
  },
  initData() {
    this._super();
    this.setDataByKey("flag_list", {});
  },
  onDataLoaded() {},
  onPlayerDataLoaded() {
    this.checkGuide();
  },
  _getMainStep() {
    return this.stepList[Define.GUIDE_TYPE.MAIN];
  },
  isGuideBattleOver() {
    return 1 == this.getFlag("guide_battle");
  },
  getFlag(t) {
    return this.flag_list[t] || 0;
  },
  setFlag(t, e) {
    "object" != typeof this.flag_list && this.setDataByKey("flag_list", {});
    this.flag_list[t] = e;
    this.save();
  },
  getGuideConfig(t) {
    return ConfigMgr.getGuideConfig(t);
  },
  getGuideRewardConfig(t) {
    var e = ConfigMgr.getGuideConfig(t);
    return ConfigMgr.getRewardListFromConfig(e);
  },
  isGuideOver(t) {
    var e = this.getGuideConfig(t);
    return !!Utils.isStringNull(e.nextStep) || !!(e && e.finishFlag && this.getFlag(e.finishFlag));
  },
  checkGuide() {
    var t = this.findCurrGuide(Define.MAIN_GUIDE_START_STEP);
    this.getGuideConfig(t) && (this.isGuideOver(t) || this.startStep(Define.GUIDE_TYPE.MAIN, t));
  },
  findCurrGuide(t) {
    var e = this.getGuideConfig(t);
    if (e) {
      if (e && e.finishFlag && !this.getFlag(e.finishFlag)) {
        if (Utils.isStringNull(e.startStep)) {
          return t;
        } else {
          return e.startStep;
        }
      } else {
        if (Utils.isStringNull(e.nextStep)) {
          return t;
        } else {
          return this.findCurrGuide(e.nextStep);
        }
      }
    } else {
      return t;
    }
  },
  startStep(t, e, i) {
    var n = this.getGuideConfig(e);
    if (n) {
      this.stepList[t] = e;
      cc.log("startStep [" + t + "]:", e);
      this.emit("GUIDE_STEP_CHANGED", t, e);
      if (this.isGuideOver(e) || !this.canStartStep(n)) {
        cc.log("直接跳下一步");
        return void this.finishStep(t, e);
      }
      if (!i && !Utils.isStringNull(n.triggerEvents)) {
        var r = function () {
          this.triggerGuide(t, e);
        }.bind(this);
        this.triggerHandlerList[t] = r;
        cc.log("等待触发事件", n.triggerEvents);
        this.regTriggerEvent(n.triggerEvents, r);
        return 1;
      }
      this.triggerGuide(t, e);
    }
  },
  triggerGuide(t, e) {
    var n = this.getGuideConfig(e);
    if (n) {
      if (this.checkCanTriggerGuide(n)) {
        if (this.triggerHandlerList[t]) {
          this.unregTriggerEvent(n.triggerEvents, this.triggerHandlerList[t]);
          delete this.triggerHandlerList[t];
        }
        this.currGuideId = e;
        cc.log("triggerGuide[" + t + "]:", this.currGuideId);
        if (!Utils.isStringNull(n.onShowEvents)) {
          var r;
          for (var o = i(n.onShowEvents.split("|")); !(r = o()).done;) {
            var a = r.value;
            if (!Utils.isStringNull(a)) {
              var s = a.split(";");
              if (!Utils.isStringNull(s)) {
                var c = s[0];
                var u = s[1];
                if (Utils.isStringNull(u)) {
                  GlobalEvent.emit(c);
                } else {
                  GlobalEvent.emit(c, u);
                }
              }
            }
          }
        }
        if (!Utils.isStringNull(n.finishEvents)) {
          var l = function () {
            this.finishStep(t, e);
          }.bind(this);
          this.finishHandlerList[t] = l;
          this.regFinishEvent(n.finishEvents, l);
        }
        Utils.isStringNull(n.guidePanel) || UiMgr.openPanel(n.guidePanel, {
          guideId: this.currGuideId,
          zIndex: Define.UI_MAX_ZINDEX + 1
        });
      } else {
        cc.log("暂不满足触发条件", e);
      }
    }
  },
  finishStep(t, e) {
    var n = this.getGuideConfig(e);
    if (n && this.checkCanFinishGuide(n)) {
      if (this.finishHandlerList[t]) {
        this.unregFinishEvent(n.finishEvents, this.finishHandlerList[t]);
        delete this.finishHandlerList[t];
      }
      Utils.isStringNull(n.analyticsGuideName) || GlobalEvent.emit("ON_GUIDE_ANALITICS", n.analyticsGuideName);
      var r = this.getGuideRewardConfig(e);
      var o = this.getGuideConfig(n.nextStep);
      o && o.startStep;
      var a = n.finishFlag;
      Utils.isStringNull(a) || this.setFlag(a, 1);
      if (r && r.length > 0) {
        var s = ItemMgr.addItems(r);
        UiMgr.openPanel("GenericRewardPanel", {
          zIndex: Define.UI_GUIDE_INDEX,
          itemList: s
        });
      }
      if (!Utils.isStringNull(n.onCloseEvents)) {
        var c;
        for (var u = i(n.onCloseEvents.split("|")); !(c = u()).done;) {
          var l = c.value;
          if (!Utils.isStringNull(l)) {
            var h = l.split(";");
            if (!Utils.isStringNull(h)) {
              var d = h[0];
              var f = h[1];
              if (Utils.isStringNull(f)) {
                GlobalEvent.emit(d);
              } else {
                GlobalEvent.emit(d, f);
              }
            }
          }
        }
      }
      this.emit("ON_GUIDE_FINISHED", e);
      cc.log("finishStep[" + t + "]:", e);
      this.currGuideId = null;
      this.startStep(t, n.nextStep, n.isForceNext);
    }
  },
  canStartStep(t) {
    return !!Utils.isStringNull(t.startConditions) || this.checkConditions(t.startConditions);
  },
  checkCanTriggerGuide(t) {
    return (1 == t.index || !this.checkCurrScene(Define.SCENE_NAME.LOGIN)) && (!!Utils.isStringNull(t.triggerConditions) || this.checkConditions(t.triggerConditions));
  },
  checkCanFinishGuide(t) {
    return !!Utils.isStringNull(t.finishConditions) || this.checkConditions(t.finishConditions);
  },
  checkConditions(t) {
    var e;
    for (var n = i(t = t.split("|")); !(e = n()).done;) {
      var r = e.value;
      if (!this.checkCondition(r)) {
        return false;
      }
    }
    return true;
  },
  checkCondition(t) {
    var e = t.split(":");
    switch (e[0]) {
      case "deprecated":
        return false;
      case "item":
        var i = {
          id: e[1],
          quantity: Utils.parseIntParams(e[2]),
          params: e[3]
        };
        return ItemMgr.canDeductItem(i);
      case "itemCount":
        return ItemMgr.getItemQuantity(e[1], e[3]) == Utils.parseIntParams(e[2]);
      case "moduleUnlock":
        return this.checkModuleUnlock(e[1]);
      case "modelUnlock":
        return this.checkModelUnlock(e[1]);
      case "canGetStageReward":
        return this.checkCanGetStageReward();
      case "moduleNotOpened":
        return this.checkModulePanelNotOpened(e[1]);
      case "shopBoxFree":
        return this.checkShopBoxFree(e[1]);
      case "stagePass":
        return this.checkStagePass(Utils.parseIntParams(e[1]));
      case "currentStage":
        return Utils.getRootModel("StageMgr").getCurrStage() == Utils.parseIntParams(e[1]);
      case "currentRoom":
        return BattleMgr.currRoomIndex == Utils.parseIntParams(e[1]);
      case "lastBattleFailed":
        return this.checkLastBattleFailed();
      case "backFromBattle":
        return this.checkBackFromBattle();
      case "guideFlag":
        return this.checkGuideFlag(e[1]);
      case "currScene":
        return this.checkCurrScene(e[1]);
      case "uiOpened":
        return this.checkUiOpened(e[1]);
      case "battle":
        if (0 == Utils.parseIntParams(e[1])) {
          return !this.checkCurrScene(Define.SCENE_NAME.BATTLE);
        } else {
          return this.checkCurrScene(Define.SCENE_NAME.BATTLE);
        }
      case "battleCardAllInBag":
        if (0 == Utils.parseIntParams(e[1])) {
          return !this.checkBattleCardAllInBag();
        } else {
          return this.checkBattleCardAllInBag();
        }
      case "canApplyGridCard":
        return this.checkCanApplyGridCard();
      case "noflag":
        if (this.getFlag(e[1])) {
          return 0;
        } else {
          return 1;
        }
      case "cardLevel":
        var n = Utils.parseIntParams(e[2]);
        return this.checkCardLevel(e[1], n);
      default:
        return false;
    }
  },
  checkCardLevel(t, e) {
    return e == CardMgr.getCardLevel(t);
  },
  checkUiOpened(t) {
    return UiMgr.isUiOpened(t);
  },
  checkGuideFlag(t) {
    return this.getFlag(t);
  },
  checkBackFromBattle() {
    return !!Utils.getRootModel("StageMgr").lastBattleInfo;
  },
  checkLastBattleFailed() {
    var t = Utils.getRootModel("StageMgr");
    return !!t.lastBattleInfo && t.lastBattleInfo.result !== Define.BATTLE_RESULT.SUCCESS;
  },
  checkStagePass(t) {
    return Utils.getRootModel("StageMgr").isStagePassed(t);
  },
  checkShopBoxFree(t) {
    return "free" === Utils.getRootModel("ShopMgr").getOpenBoxCost(t).id;
  },
  checkModulePanelNotOpened(t) {
    var e = Utils.getRootModel("MainUi/NavigationBar", "NavigationBar");
    return !e || !e.isModuleOpened(t);
  },
  checkCanGetStageReward() {
    return Utils.getRootModel("StageMgr").getCanClaimReward();
  },
  checkCanGetAchievementReward() {
    return Utils.getRootModel("AchievementMgr").checkCanGetReward();
  },
  checkCurrScene(t) {
    return cc.director.getScene().name === t;
  },
  checkBattleCardAllInBag() {
    return !!window.BattleCardMgr && BattleCardMgr.isAllCardInBag();
  },
  checkCanApplyGridCard() {
    return !!window.BattleCardMgr && BattleCardMgr.canApplyGridCardToBag();
  },
  checkModuleUnlock(t) {
    var e = Utils.getRootModel("ModuleUnlockMgr");
    if (e) {
      return e.isModuleUnlock(t);
    } else {
      return cc.error("No ModuleUnlockMgr"), false;
    }
  },
  checkModelUnlock(t) {
    var e = Utils.getRootModel(t);
    return !!e && e.isUnlock();
  },
  triggerMainGuide() {
    this.triggerGuide(this._getMainStep());
  },
  regTriggerEvent(t, e) {
    var i = this;
    t.split("|").forEach(function (t) {
      i.on(t, e);
    });
  },
  unregTriggerEvent(t, e) {
    var i = this;
    t.split("|").forEach(function (t) {
      i.off(t, e);
    });
  },
  regFinishEvent(t, e) {
    var i = this;
    t.split("|").forEach(function (t) {
      i.on(t, e);
    });
  },
  unregFinishEvent(t, e) {
    var i = this;
    t.split("|").forEach(function (t) {
      i.off(t, e);
    });
  },
  checkIsGuideNow() {
    return !!this.currGuideId;
  },
  isCurrGuide(t) {
    if (t && t === this.currGuideId) {
      return 1;
    } else {
      return 0;
    }
  }
});