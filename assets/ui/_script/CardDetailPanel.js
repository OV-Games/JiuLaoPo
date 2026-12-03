var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  SkinSystemMgr: null,
  ConfigMgr: null,
  currHero: null,
  skinId: null,
  skinIndex: null,
  applyCallback: null,
  itemList: null,
  needUpdateRedPoint: null,
  properties: {
    roleCardNode: cc.Node,
    btnUpgrade: cc.Sprite,
    skillRoot: cc.Node,
    propertyRoot: cc.Node,
    coinLabel: cc.Label,
    unlockLabel: cc.Label
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.skillList = [];
    this.propertyList = [];
  },
  onInit(t) {
    this.data = t.data;
    this.state = t.state;
    this.updateConfig() && this.updateCard();
  },
  updateCard() {
    this.InitCard();
    this.updateUpgradeBtnBG();
    this.updateBaseProperty();
    this.updateCardSkillList();
  },
  updateConfig() {
    var t = this.ConfigMgr.getCardConfig(this.data.id);
    if (!t) {
      cc.log("CardConfig缺少配置" + this.data.id);
      return false;
    }
    var e = t.level1;
    var i = this.ConfigMgr.getCharacterConfig(e);
    if (i) {
      return this.cardConfig = t, this.characterConfig = i, true;
    } else {
      return cc.log("CharacterConfig缺少配置" + e), false;
    }
  },
  InitCard() {
    var t = this;
    if (this.roleCard) {
      this.roleCard.Init(this.data);
    } else {
      this.CardMgr.addCard(this.roleCardNode, "roleCard", {
        id: this.data.id,
        state: this.state
      }, function (e) {
        e.node.setPosition(0, 0);
        t.roleCard = e;
        var i = t.roleCard.node.getComponentsInChildren(cc.Button, false);
        for (var n in i) {
          i[n].interactable = false;
        }
      });
    }
  },
  updateBaseProperty() {
    var t = this;
    var e = this.CardMgr.getCardPropertyByLevel(this.data.id, this.data.level);
    if (e) {
      this.removeAllProperties();
      var i = [];
      i.push({
        id: "type",
        value: this.cardConfig.weapon
      });
      this.cardConfig.attackSpeed && i.push({
        id: "attackSpeed",
        value: this.cardConfig.attackSpeed
      });
      var n = this.CardMgr.getCardPropertyByLevel(this.data.id, this.data.level + 1);
      for (var o in e) {
        var a = undefined;
        if ("attackInterval" == o) {
          if ("weapon" == this.cardConfig.tag) {
            continue;
          }
          a = "秒";
        }
        var s = e[o] || 0;
        var c = 0;
        if (n && n[o]) {
          var l = n[o];
          c = Utils.toDecimal2NoZero(l - s);
        }
        var r = {
          id: o,
          value: s,
          addValue: c,
          hero: this.data.id,
          unit: a
        };
        if ("attack" == o) {
          if ("card_hero_8" == this.data.id) {
            r.value /= 10, r.addValue /= 10, r.unit = "%";
          }
          r.id = this.cardConfig.property;
          r.multi = this.cardConfig.bulletCount;
        }
        i.push(r);
      }
      for (var h = 0; h < i.length; h++) {
        this.CardMgr.addCard(this.propertyRoot, "CardProperty", i[h], function (e) {
          t.propertyList.push(e);
        });
      }
    }
  },
  updateCardSkillList() {
    var t = this;
    var e = this.getSkillList();
    this.removeAllSkills();
    for (var i = 0; i < e.length; i++) {
      this.CardMgr.addCard(this.skillRoot, "SkillItem", e[i], function (e) {
        e.setStateAndLevel(t.data.state, t.data.level);
        t.skillList.push(e);
      });
    }
  },
  updateUpgradeBtnBG() {
    if (this.data.state == Define.CARD_STATE.unlock) {
      this.unlockLabel.string = LanguageMgr.getLocalizedString("unlock_chapter", [this.cardConfig.chapter - 1]);
      return void (this.btnUpgrade.node.active = false);
    }
    if (this.data.level >= this.cardConfig.maxLevel) {
      this.unlockLabel.string = LanguageMgr.getLocalizedString("level_full");
      return void (this.btnUpgrade.node.active = false);
    }
    this.unlockLabel.string = "";
    this.btnUpgrade.node.active = true;
    var t = this.CardMgr.checkUpgradeCondition(this.data.id, this.btnUpgrade.node);
    AssetMgr.loadIconTexture(this.btnUpgrade, t ? "ui_n_btn_1" : "ui_n_btn_0");
    var e = this.CardMgr.getUpgradeCost(this.data.id);
    if (e) {
      var i = e[0];
      this.coinLabel.string = i.quantity;
    }
  },
  getSkillList() {
    var t = [];
    var e = {};
    var i = ConfigMgr.getAllTcoOptions();
    for (var n in i) {
      if (i.hasOwnProperty(n)) {
        var o = i[n];
        if (Utils.isStringNull(o.unlockCondition)) {
          continue;
        }
        var a = o.unlockCondition.split(":");
        var s = a[0];
        var c = Utils.parseIntParams(a[1], 1);
        if (s == this.data.id) {
          t.push({
            id: n,
            unlock: c
          });
          e[n] = c;
        }
      }
    }
    t.sort(function (t, i) {
      return e[t.id] - e[i.id];
    });
    return t;
  },
  onPressedUpgrade() {
    this.CardMgr.upgradeCard(this.data.id, {
      success: function () {
        this.data.level = this.data.level + 1;
        this.updateCard();
        AudioMgr.playEffect("ui_main_cardup");
        GlobalEvent.emit("CARD_UPGRADE");
      }.bind(this),
      fail(t) {
        Utils.showTip(t);
      }
    });
  },
  removeAllSkills() {
    for (var t = 0; t < this.skillList.length; t++) {
      this.CardMgr.removeCard(this.skillList[t].node, "SkillItem");
    }
    this.skillList.length = 0;
  },
  removeAllProperties() {
    for (var t = 0; t < this.propertyList.length; t++) {
      this.CardMgr.removeCard(this.propertyList[t].node, "CardProperty");
    }
    this.propertyList.length = 0;
  }
});