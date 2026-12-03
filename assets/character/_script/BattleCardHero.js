var $z1BattleCard = require("BattleCard");
cc.Class({
  extends: $z1BattleCard,
  stateComponent: null,
  hero: null,
  touchStartTime: null,
  properties: {
    spriteNode: cc.Node,
    levelSprites: [cc.Node],
    levelIcon: cc.Sprite
  },
  init(t) {
    this.stateComponent = this.getComponent("StateComponent");
    this.hero = this.getComponent("Hero");
    this.hero.battleCard = this;
    this.hero.onUse();
    this._super(t);
  },
  onTouchItem(t) {
    if (!BattleMgr.isInBattle()) {
      if (BagMgr.isGridEditMode) {
        this.isInBag() && BagMgr.onCombineNodeTouch(t);
      } else {
        this.touchStartTime = Utils.getTimestamp();
        this.isInBag() && this.transformGridToSelf();
        this._super(t);
      }
    }
  },
  updateLevel(t) {
    this._super(t);
    this.updateLevelSprite(t);
    this.updateHeroLevel(t);
    GlobalEvent.emit("BATTLE_CARD_UPGRADE", this.cardIndex);
  },
  updateLevelSprite(t) {
    var e = Define.GRID_LEVEL_COLOR[t - 1];
    for (var i = 0; i < this.levelSprites.length; i++) {
      this.levelSprites[i].color = e;
    }
    var n = Define.GRID_LEVEL_ICON[t - 1];
    AssetMgr.loadTexture(this.levelIcon, Define.BUNDLE.CHARACTER, n);
  },
  updateHeroLevel(t) {
    var e = this.config["level" + t];
    var i = HeroMgr.getNewHeroData(this.cardId, e);
    var n = ConfigMgr.getCharacterConfig(e);
    this.hero.init(i, n);
  },
  onUpgrade() {
    this.hero.showFx("hecheng");
    this.isInBag() && BattleCardMgr.updateTotalHp();
  },
  onMoveItem(t) {
    if (!BattleMgr.isInBattle()) {
      if (BagMgr.isGridEditMode) {
        this.isInBag() && BagMgr.onCombineNodeMove(t);
      } else {
        var e = this.getTouch(t);
        if (e) {
          var i = e.getLocation();
          var n = this.node.parent.convertToNodeSpaceAR(i);
          var o = n.x - this._deltaPos.x;
          var s = n.y - this._deltaPos.y;
          this.setPosition(o, s);
          BagMgr.checkHeroCardMoveIn(this.node.convertToWorldSpaceAR(cc.Vec2.ZERO), this.gridArray);
        }
      }
    }
  },
  onTouchEnd(t) {
    if (!BattleMgr.isInBattle()) {
      if (BagMgr.isGridEditMode) {
        this.isInBag() && BagMgr.onCombineNodeMoveEnd(t);
      } else {
        var e = this.getTouch(t);
        if (e) {
          this.setToRelease();
          var i = e.getLocation();
          var n = this.node.parent.convertToNodeSpaceAR(i);
          this.node.x = n.x - this._deltaPos.x;
          this.node.y = n.y - this._deltaPos.y;
          BagMgr.clearBagGridsColor();
          BattleCardMgr.onHeroCardMoveEnd(this.cardIndex, this.node.convertToWorldSpaceAR(cc.Vec2.ZERO));
          Utils.getTimestamp() - this.touchStartTime <= 150 && e.getStartLocation().sub(i).mag() < 16 && this.openDetailPanel();
        }
      }
    }
  },
  setToDrag() {
    this._super();
    var t = BattleCardMgr.getCanSynthesisCardList(this.cardIndex);
    if (t.length > 0) {
      BattleCardMgr.showCanSynthesisCard(t);
      this.stateComponent.forceSetState(Define.ROLE_STATE.JUMP);
    } else {
      this.stateComponent.forceSetState(Define.ROLE_STATE.IDLE);
    }
  },
  setToRelease() {
    this._super();
    this.setToDown();
    BattleCardMgr.hideCanSynthesisCard();
  },
  setToJump() {
    this._super();
    this.stateComponent.forceSetState(Define.ROLE_STATE.JUMP);
  },
  setToDown() {
    this._super();
    this.stateComponent.forceSetState(Define.ROLE_STATE.DOWN);
  },
  setToDark() {
    this.spriteNode.color = cc.Color.GRAY;
  },
  setToBright() {
    this.spriteNode.color = cc.Color.WHITE;
  },
  setGridPosition(t) {
    var e = this;
    var i = false;
    if (this.isInBag()) {
      BagMgr.onRemoveHeroCardFromBag(this._gridPosition, this.cardIndex, this.gridArray);
      this.transformGridToSelf();
      i = true;
    } else {
      t[0] >= 0 && BattleShopMgr.removeCard(this.cardIndex, true);
    }
    this._gridPosition = t;
    if (t[0] >= 0) {
      var n = BagMgr.getBagGridPosition(t);
      this.setWorldPosition(n, .1, function () {
        e.transformGridToGround();
        GlobalEvent.emit("ON_HERO_CARD_MOVE_TO_BAG", e.cardIndex);
      });
      i = true;
    } else {
      -1 == t[0] && BattleShopMgr.addCard(this, .1);
    }
    i && BattleCardMgr.updateTotalHp();
    -1 !== this._gridPosition[0] && (this.node.scale = 1);
  },
  getVideoTip() {
    return "是否观看视频获取强力角色？";
  },
  hideGrid() {
    this._super();
    this.levelIcon.node.active = false;
  },
  showGrid() {
    this._super();
    this.levelIcon.node.active = true;
  },
  onRemove() {
    this._super();
    this.hero.onUnuse();
  },
  openDetailPanel() {
    GuideMgr.isGuideBattleOver() && UiMgr.openPanel("BattleCardDetailPanel", {
      id: this.hero.cardId,
      level: this.level
    });
  }
});