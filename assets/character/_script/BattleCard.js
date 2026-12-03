cc.Class({
  extends: cc.Component,
  cardIndex: null,
  cardId: null,
  cardType: null,
  config: null,
  gridArray: null,
  leftWidth: null,
  rightWidth: null,
  isDrag: null,
  _gridPosition: null,
  _level: null,
  _video: null,
  _gridRootPosition: null,
  properties: {
    gridRoot: cc.Node,
    gridNodes: [cc.Node],
    gridList: {
      default: [],
      type: [cc.Vec2]
    },
    level: {
      visible: false,
      get() {
        return this._level;
      },
      set(t) {
        this._level = t;
        this.updateLevel(t);
      }
    },
    gridPosition: {
      visible: false,
      get() {
        return this._gridPosition;
      },
      set(t) {
        this.setGridPosition(t);
      }
    },
    video: {
      visible: false,
      get() {
        return this._video;
      },
      set(t) {
        this._video = t;
        this.updateVideoFlag();
      }
    },
    videoFlag: cc.Node,
    offsetZIndex: 0
  },
  onLoad() {
    for (var t = 0; t < this.gridNodes.length; t++) {
      var e = this.gridNodes[t];
      e.on(cc.Node.EventType.TOUCH_START, this.onTouchItem, this);
      e.on(cc.Node.EventType.TOUCH_MOVE, this.onMoveItem, this);
      e.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
      e.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }
    this.gridArray = [];
    var i = 0;
    var n = 0;
    for (var o = 0; o < this.gridList.length; o++) {
      this.gridArray.push([this.gridList[o].y, this.gridList[o].x]);
      i > this.gridList[o].x && (i = this.gridList[o].x);
      n < this.gridList[o].x && (n = this.gridList[o].x);
    }
    this.leftWidth = Define.GRID_SIZE_HALF + Math.abs(i) * Define.GRID_SIZE;
    this.rightWidth = Define.GRID_SIZE_HALF + n * Define.GRID_SIZE;
    this.isDrag = false;
    this._gridRootPosition = cc.v2(this.gridRoot.x, this.gridRoot.y);
  },
  init(t) {
    this.cardIndex = t.cardIndex;
    this.cardType = t.cardType;
    this.cardId = t.cardId;
    this.config = t.config;
    this.video = t.video;
    this.gridPosition = t.gridPosition;
    this.level = t.level;
  },
  updateVideoFlag() {
    if (this.videoFlag) {
      if (1 == this.video) {
        this.videoFlag.active = true;
      } else {
        this.videoFlag.active = false;
      }
    }
  },
  isInBag() {
    return !!this._gridPosition && this._gridPosition[0] >= 0;
  },
  isInShop() {
    return !!this._gridPosition && -1 == this._gridPosition[0];
  },
  setPosition(t, e, i, n, o) {
    undefined === i && (i = 1);
    undefined === n && (n = 0);
    undefined === o && (o = null);
    this.node.stopAllActions();
    if (!n || n <= 0) {
      this.node.x = t;
      this.node.y = e;
      this.node.scale = i;
      return void (o && o());
    }
    cc.tween(this.node).to(n, {
      x: t,
      y: e,
      scale: i
    }).call(function () {
      o && o();
    }).start();
  },
  setWorldPosition(t, e, i) {
    var n = this.node.parent.convertToNodeSpaceAR(t);
    this.setPosition(n.x, n.y, 1, e, i);
  },
  getWorldPosition() {
    return this.node.parent.convertToWorldSpaceAR(this.node.position);
  },
  updateLevel() {},
  upgrade() {
    this.level++;
    this.onUpgrade();
  },
  onUpgrade() {},
  showGrid() {
    this.gridRoot.active = true;
  },
  hideGrid() {
    this.gridRoot.active = false;
  },
  transformGridToGround() {
    Utils.transformNodeParent(this.gridRoot, BattleField.groundLayer);
  },
  setGridGroup(t) {
    this.gridRoot.setGroup(t);
  },
  transformGridToSelf() {
    Utils.transformNodeParent(this.gridRoot, this.node);
    this.gridRoot.x = this._gridRootPosition.x;
    this.gridRoot.y = this._gridRootPosition.y;
    this.gridRoot.zIndex = -1;
  },
  onTouchItem(t) {
    var e = t.getTouches()[0];
    this._touchId = e.getID();
    var i = e.getLocation();
    this._deltaPos = this.node.convertToNodeSpaceAR(i);
    this.setToDrag();
    AudioMgr.playEffect("ui_syn_PickUp");
  },
  getTouch(t) {
    var e = t.getTouches();
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (n.getID() == this._touchId) {
        return n;
      }
    }
  },
  onMoveItem() {},
  onTouchEnd() {},
  setToDrag() {
    this.isDrag = true;
    this.setGridPosition([-2, -2]);
  },
  setToRelease() {
    this.isDrag = false;
  },
  setToJump() {},
  setToDown() {},
  onTouchCancel(t) {
    this.onTouchEnd(t);
  },
  isPointIn(t) {
    var e = this.node.convertToNodeSpaceAR(t);
    return Math.abs(e.x) <= Define.GRID_SIZE_HALF && Math.abs(e.y) <= Define.GRID_SIZE_HALF;
  },
  update() {
    if (BattleMgr.isInBag()) {
      var t = Define.BATTLE_ROLE_MAX_INDEX - this.node.y + this.offsetZIndex;
      this.isDrag && (t += 1e4);
      this.node.zIndex = Math.round(t);
    }
  },
  setGridPosition() {},
  canUpgrade() {
    return this.level < CardMgr.getCardMaxSynthesisLevel(this.cardId);
  },
  moveGridByOffset(t) {
    this._gridPosition[0] += t[0];
    this._gridPosition[1] += t[1];
  },
  onRemove() {},
  setGroup(t) {
    this.node.group = t;
    var e = this.node.children;
    for (var i = 0; i < e.length; ++i) {
      e[i].group = t;
    }
  },
  getVideoTip() {
    return "是否观看视频获取额外奖励？";
  },
  checkVideo(t) {
    if (1 != this.video) {
      t && t(true);
    } else {
      this.watchVideoToUnlock(t);
    }
  },
  watchVideoToUnlock(t) {
    var e = this;
    var i = BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_LV3CARD);
    this.cardType === Define.BATTLE_CARD_TYPE.GRID && (i = BattleMgr.getValueByStageType(Define.BATTLE_AD_REWARD_SCENE.VIDEO_GRAD3));
    ExtraRewardMgr.getExtraReward(i, {
      fail() {
        t && t(false);
      },
      success() {
        e.video = 0;
        t && t(true);
      }
    });
  },
  getSaveData() {
    return {
      cardId: this.cardId,
      level: this.level,
      video: this.video,
      gridPosition: this._gridPosition
    };
  }
});