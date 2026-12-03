var $z1Monster = require("Monster");
var $z1LoongNode = require("LoongNode");
cc.Class({
  extends: $z1Monster,
  hitSoundCD: null,
  properties: {
    dragonNode: $z1LoongNode,
    hpBarParentNode: cc.Node,
    needBack: cc.Boolean,
    boxNode: cc.Sprite,
    hitSoundInterval: .2
  },
  onInit() {
    this._super();
    this.hitSoundCD = 0;
    this.dragonNodes = [];
    this.hpBarParentNode.active = true;
    this.checkRewardBox();
  },
  checkRewardBox() {
    this.isShowBox = !Utils.isStringNull(this.data.tcoGroup);
    if (this.boxNode && (this.boxNode.node.active = this.isShowBox, this.isShowBox)) {
      var t = ConfigMgr.getPropertyBoardGroupConfig(this.data.tcoGroup);
      var e = Define.SUB_REWARD_BOX_ICON[t.isRare];
      var i = e[BattleMgr.stageType] || e.defaultValue;
      AssetMgr.loadIconTexture(this.boxNode, i);
    }
  },
  addNodes(t) {
    var e = this;
    this.dragonNodes.push(t);
    this.midIndex = Math.round(this.dragonNodes.length / 2);
    if (this.dragonNodes.length % 2 == 0) {
      this.func = function () {
        e.getMidNodePosition1();
      };
    } else {
      this.func = function () {
        e.getMidNodePosition2();
      };
    }
    this.func();
  },
  getMidNodePosition1() {
    var t = this.dragonNodes[this.midIndex - 1].node.position;
    this.hpBarParentNode.active = this.dragonNodes[this.midIndex - 1].getActive();
    this.hpBarParentNode.position = t.sub(this.node.position);
  },
  getMidNodePosition2() {
    var t = this.dragonNodes[this.midIndex - 1].node;
    var e = this.dragonNodes[this.midIndex - 2] && this.dragonNodes[this.midIndex - 2].node || this.node;
    var i = t.position.add(e.position).multiplyScalar(.5);
    this.hpBarParentNode.active = this.dragonNodes[this.midIndex - 1].getActive();
    this.hpBarParentNode.position = i.sub(this.node.position);
  },
  showDamageNum(t, e, i) {
    if (!(t <= 0)) {
      t = Math.ceil(t);
      var n = this.getHpNodePosition();
      i && (n = i);
      var o = Utils.random(-20, 20);
      var s = Utils.random(0, 40);
      n.x += o;
      n.y += s;
      var a = {
        tip: t,
        position: n,
        zIndex: this.node.zIndex + 1
      };
      this.showDamageNumFx(e, a);
    }
  },
  showDamageNumFx(t, e) {
    if (t) {
      this.showFx("damageNumCritLoong", e);
    } else {
      this.showFx("damageNumLoong", e);
    }
  },
  update(t) {
    this.hitSoundCD > 0 && (this.hitSoundCD -= t);
  },
  playHitSound() {
    if (!(this.hitSoundCD > 0)) {
      this.hitSoundCD += this.hitSoundInterval;
      AudioMgr.playEffect(this.config.hitSound);
    }
  },
  lateUpdate() {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.func && this.func();
      this.node.y <= Define.SUB_BATTLE_MIN_Y && HeroMgr.killSelf();
    }
  },
  onRemove() {
    var t = this.node.getSiblingIndex();
    this._super();
    this.setToOriginalColor();
    this.removeGroupNodes();
    this.noticeFrontNodes(t);
    this.func = null;
    this.midIndex = 0;
    this.dragonNodes = [];
  },
  removeGroupNodes() {
    var t = this.config.prefab;
    for (var e = 0; e < this.dragonNodes.length; e++) {
      var i = {
        position: this.worldPosition,
        zIndex: this.node.zIndex + 1,
        dir: Utils.getRightDir(),
        angle: 90,
        templateId: this.config.deadFx,
        launcher: this
      };
      this.dragonNodes[e].showDeadFx(this.config.deadFx, i, e, t);
    }
  },
  noticeFrontNodes(t) {
    if (this.needBack) {
      var e = (this.dragonNodes.length + 1) * Define.LOONG_NODE_INTERVAL_X;
      this.data.index >= MonsterMgr.monsterSumCount && (e += RoomMgr.eventTimeLine.getNextEventFrame(this.data.loongIndex) * BattleMgr.getLoongSpeed(this.data.loongIndex));
      GlobalEvent.emit("GRAGON_NODE_REMOVE", this.data.loongIndex, t, e);
    }
  },
  setToOriginalColor() {
    this._super();
    this.setNodeColor(cc.Color.WHITE);
  },
  setToHitColor() {
    this._super();
    this.setNodeColor(Define.CHARACTER_ON_HIT_COLOR);
  },
  setNodeColor(t) {
    if (this.dragonNodes) {
      for (var e = 0; e < this.dragonNodes.length; e++) {
        this.dragonNodes[e].setNodeColor(t);
      }
    }
  },
  onDisable() {
    this.hpBarParentNode.active = false;
  },
  onDead() {
    this.checkTco();
    this._super();
  },
  checkTco() {
    if (!this.isShowBox) {
      return false;
    }
    var t = this.node.position.y;
    PropertyBoardMgr.newPropertyBoardLoong(this.data.tcoGroup, t);
    return true;
  }
});