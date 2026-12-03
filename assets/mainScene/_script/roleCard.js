var $z1CardGridGroup = require("CardGridGroup");
cc.Class({
  extends: cc.Component,
  properties: {
    bgIcon: cc.Sprite,
    resourceIcon: cc.Sprite,
    starIcon: cc.Sprite,
    progressBg: cc.Sprite,
    nodeRoot: cc.Node,
    maskNode: cc.Node,
    emptyNode: cc.Node,
    roleName: cc.Label,
    roleLevel: cc.Label,
    upTag: cc.Node,
    upgradeNode: cc.Node,
    unlockTag: cc.Label,
    fullLevelTag: cc.Node,
    fullLevelLabel: cc.Label,
    slotUnlockTag: cc.Label,
    btnRemove: cc.Node,
    btnSetBattle: cc.Node,
    cardGridGroup: $z1CardGridGroup,
    greySpineMaterial: cc.Material,
    greySpriteMaterial: cc.Material,
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    },
    progressBar: {
      displayName: "进度条",
      type: cc.ProgressBar,
      default: null
    },
    progressLabel: {
      displayName: "进度文本",
      type: cc.Label,
      default: null
    }
  },
  onLoad() {
    GlobalEvent.on("OPEN_SET_BATTLE", this.showBtns, this);
    GlobalEvent.on("OPEN_QUIT_SET", this.hideBtns, this);
    GlobalEvent.on("UPDATE_ECONOMIC_coin", this.onResourceChange, this);
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.updateSkin, this);
    this.orialSpineMaterial = this.spineSkeleton.getMaterial(0);
    this.orialSpriteMaterial = this.starIcon.getMaterial(0);
  },
  Init(t) {
    this.ConfigMgr || (this.ConfigMgr = Utils.getRootModel("ConfigMgr"));
    this.CardMgr || (this.CardMgr = Utils.getRootModel("CardMgr"));
    this.StageMgr || (this.StageMgr = Utils.getRootModel("StageMgr"));
    this.id = t.id;
    this.state = t.state;
    this.showState = t.showState;
    if ("empty" == this.id) {
      this.updateEmptyCard();
    } else {
      this.updateHeroCard();
      if (t.showState) {
        this.showBtns();
      } else {
        this.hideBtns();
      }
    }
  },
  onResourceChange() {
    "empty" != this.id && this.updateProgress(this.data.level);
  },
  registResourceChangeEvent() {
    this.eventName && GlobalEvent.off(this.eventName, this.onResourceChange, this);
    var t = this.CardMgr.getUpgradeCost(this.id);
    if (t && t[1]) {
      var e = t[1];
      this.eventName = "UPDATE_ECONOMIC_" + e.id;
      GlobalEvent.on(this.eventName, this.onResourceChange, this);
    }
  },
  updateHeroCard() {
    this.emptyNode.active = false;
    this.maskNode.active = false;
    this.nodeRoot.active = true;
    this.data = this.CardMgr.getCardData(this.id);
    if (this.data && this.data.id) {
      this.cardConfig = this.ConfigMgr.getCardConfig(this.id);
      if (this.cardConfig) {
        this.cardGridGroup.Init(this.cardConfig.grid), this.registResourceChangeEvent(), this.updateName(), this.updateBG(), this.updateSkin(), this.updateLevel();
      }
    }
  },
  updateEmptyCard() {
    var t = this.node.parent.children.indexOf(this.node);
    var e = Define.SLOT_UNLOCK_CHAPTER[t];
    var i = e && e > this.StageMgr._getCurrStage();
    this.emptyNode.active = !i;
    this.maskNode.active = i;
    this.nodeRoot.active = false;
    this.slotUnlockTag.string = LanguageMgr.getLocalizedString("unlock_chapter", [e]);
  },
  updateBG() {
    var t = this.cardConfig.quality;
    var e = this.ConfigMgr.getRoleCardStar(t);
    AssetMgr.loadIconTexture(this.starIcon, e);
    this.data.state == Define.CARD_STATE.unlock && (t = "grey");
    var i = this.ConfigMgr.getRoleCardBg(t);
    AssetMgr.loadIconTexture(this.bgIcon, i);
  },
  updateName() {
    this.roleName.string = this.cardConfig.name;
  },
  updateSkin() {
    var t = this;
    var e = this.cardConfig.level1;
    var i = this.ConfigMgr.getCharacterConfig(e);
    i && i.spine && i.skin && AssetMgr.loadSpine(this.spineSkeleton, i.spine, function (e) {
      if (e) {
        cc.error("未找到皮肤数据", e);
      } else {
        t.spineSkeleton.setSkin(i.skin);
        if (t.data.state == Define.CARD_STATE.unlock) {
          t.spineSkeleton.setMaterial(0, t.greySpineMaterial), t.spineSkeleton.setAnimation(0, i.downAnim, false), t.spineSkeleton.timeScale = 0, t.starIcon.setMaterial(0, t.greySpriteMaterial);
        } else {
          t.spineSkeleton.setAnimation(0, i.downAnim, true), t.spineSkeleton.setMaterial(0, t.orialSpineMaterial), t.starIcon.setMaterial(0, t.orialSpriteMaterial), t.spineSkeleton.timeScale = 1;
        }
      }
    });
  },
  updateLevel() {
    if (this.data.state == Define.CARD_STATE.unlock) {
      this.upgradeNode.active = false;
      this.unlockTag.node.active = true;
      this.fullLevelTag.active = false;
      this.unlockTag.string = LanguageMgr.getLocalizedString("unlock_chapter", [this.cardConfig.chapter - 1]);
    } else if (this.data.level >= this.cardConfig.maxLevel) {
      this.progressBar.node.active = false;
      this.upTag.active = false;
      this.unlockTag.node.active = false;
      this.fullLevelTag.active = true;
      this.fullLevelLabel.string = LanguageMgr.getLocalizedString("level_full");
    } else {
      this.upgradeNode.active = true;
      this.unlockTag.node.active = false;
      this.fullLevelTag.active = false;
      this.updateProgress(t);
    }
    var t = this.data.level;
    this.roleLevel.string = LanguageMgr.getLocalizedString("level_str", [t]);
  },
  updateProgress() {
    var t = this.CardMgr.getUpgradeCost(this.id);
    if (t && t[1]) {
      var e = t[1];
      var i = e.quantity;
      var o = ItemMgr.getItemQuantity(e.id);
      this.progressBar.progress = o / i;
      this.progressLabel.string = o + " / " + i;
      var n = o >= i;
      this.progressBar.node.active = true;
      this.upTag.active = n && ItemMgr.canDeductItems(t);
      AssetMgr.loadIconTexture(this.progressBg, n ? "ui_hm_card_fgm_b_full" : "ui_hm_card_fgm_b");
    }
  },
  onPressOpenDetailPanel() {
    if (this.showState) {
      this.CardMgr.setBattle(this.id, this.state == Define.CARD_STATE.battle ? Define.CARD_STATE.rest : Define.CARD_STATE.battle);
    } else {
      UiMgr.openPanel("CardDetailPanel", {
        data: this.data,
        state: this.state
      });
    }
  },
  showBtns() {
    this.showState = true;
    switch (this.state) {
      case Define.CARD_STATE.battle:
        this.btnSetBattle.active = false;
        this.btnRemove.active = true;
        break;
      case Define.CARD_STATE.rest:
        this.btnSetBattle.active = true;
        this.btnRemove.active = false;
        break;
      case Define.CARD_STATE.unlock:
        this.showState = false;
        this.btnSetBattle.active = false;
        this.btnRemove.active = false;
    }
  },
  hideBtns() {
    this.showState = false;
    this.btnSetBattle.active = false;
    this.btnRemove.active = false;
  },
  onClickRest() {
    this.CardMgr.setBattle(this.id, Define.CARD_STATE.rest);
  },
  onClickBattle() {
    this.CardMgr.setBattle(this.id, Define.CARD_STATE.battle);
  },
  onDestroy() {
    GlobalEvent.off("OPEN_SET_BATTLE", this.showBtns, this);
    GlobalEvent.off("OPEN_QUIT_SET", this.hideBtns, this);
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.updateSkin, this);
  }
});