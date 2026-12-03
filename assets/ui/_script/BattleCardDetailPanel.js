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
    spineSkeleton: sp.Skeleton,
    propertyRoot: cc.Node,
    hightestTag: cc.Node,
    levelIcon: cc.Sprite
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.skillList = [];
    this.propertyList = [];
  },
  onInit(t) {
    this.id = t.id;
    this.level = t.level;
    this.updateConfig() && this.updateCard();
  },
  updateCard() {
    this.InitRole();
    this.updateBaseProperty();
    this.updateSynthesisLevel();
  },
  updateConfig() {
    var t = this.ConfigMgr.getCardConfig(this.id);
    if (!t) {
      cc.log("CardConfig缺少配置" + this.id);
      return false;
    }
    var e = t["level" + this.level];
    var i = this.ConfigMgr.getCharacterConfig(e);
    if (i) {
      return this.cardConfig = t, this.characterConfig = i, true;
    } else {
      return cc.log("CharacterConfig缺少配置" + e), false;
    }
  },
  InitRole() {
    var t = this;
    this.characterConfig && this.characterConfig.spine && this.characterConfig.skin && AssetMgr.loadSpine(this.spineSkeleton, this.characterConfig.spine, function (e) {
      if (e) {
        cc.error("未找到皮肤数据", e);
      } else {
        t.spineSkeleton.setSkin(t.characterConfig.skin);
        t.spineSkeleton.setAnimation(0, t.characterConfig.idleAnim, true);
      }
    });
  },
  updateBaseProperty() {
    var t = this;
    var e = this.CardMgr.getCardProperty(this.id);
    if (e) {
      var i = HeroMgr.getHeroProperties(e, this.characterConfig);
      this.removeAllProperties();
      var n = [];
      n.push({
        id: "type",
        value: this.cardConfig.weapon
      });
      this.cardConfig.attackSpeed && n.push({
        id: "attackSpeed",
        value: this.cardConfig.attackSpeed
      });
      for (var o in e) {
        var a = undefined;
        if ("attackInterval" == o) {
          if ("weapon" == this.cardConfig.tag) {
            continue;
          }
          a = "秒";
        }
        var s = {
          id: o,
          value: i[o] || e[o] || 0,
          hero: this.id,
          unit: a
        };
        if ("attack" == o) {
          if ("card_hero_8" == this.id) {
            s.value /= 10, s.unit = "%";
          }
          s.id = this.cardConfig.property;
          s.multi = this.cardConfig.bulletCount;
        }
        n.push(s);
      }
      for (var c = 0; c < n.length; c++) {
        this.CardMgr.addCard(this.propertyRoot, "CardProperty", n[c], function (e) {
          t.propertyList.push(e);
        });
      }
    }
  },
  updateSynthesisLevel() {
    var t = Define.GRID_LEVEL_ICON[this.level - 1];
    AssetMgr.loadTexture(this.levelIcon, Define.BUNDLE.CHARACTER, t);
    this.hightestTag.active = this.level >= this.CardMgr.getCardMaxSynthesisLevel(this.id);
  },
  removeAllProperties() {
    for (var t = 0; t < this.propertyList.length; t++) {
      this.CardMgr.removeCard(this.propertyList[t].node, "CardProperty");
    }
    this.propertyList.length = 0;
  }
});