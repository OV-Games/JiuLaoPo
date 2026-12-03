var $z1BattleEntityCollider = require("BattleEntityCollider");
require("Monster");
var n = cc.Enum({
  Horizontal: 0,
  Vertical: 1,
  Mix: 2
});
cc.Class({
  extends: cc.Component,
  properties: {
    spriteRoot: cc.Node,
    sprite: cc.Sprite,
    spriteNode: cc.Node,
    foot: cc.Node,
    battleEntityCollider: $z1BattleEntityCollider
  },
  resetData() {
    this.direction = 1;
    this.pathIndex = -1;
    this.distanceNeedMove = 0;
    this.offset = 0;
    this.playDeadFx = false;
    this.time = 0;
  },
  Init(t, e) {
    this.battleEntityCollider.entity = t;
    this.loongIndex = t.data.loongIndex;
    this.resetData();
    e && AssetMgr.loadTexture(this.sprite, Define.BUNDLE.SUB_BATTLE, e);
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.spriteRoot.active = this.pathIndex >= 0;
      if (this.playDeadFx) {
        this.timer -= t, this.timer <= 0 && this._showDeadFx();
      }
    }
  },
  getActive() {
    return this.spriteRoot.active;
  },
  MoveToForward(t) {
    var e = BattleMgr.getLoongSpeed(this.loongIndex) * t;
    for (this.offset += e; e > 0 && this.pathIndex < this.getPathNodes().length - 1;) {
      var i = this.node.position;
      var n = this.getPathNode(this.pathIndex + 1);
      var o = i.sub(n).mag();
      var s = n.sub(i).normalize();
      this.ChaneSpriteDirection(s);
      if (e >= o) {
        this.node.position = n;
        e -= o;
        this.pathIndex++;
      } else {
        this.node.position = i.add(s.mul(e));
        e = 0;
      }
    }
  },
  MoveToBack(t, e) {
    var i = Define.DRAGON_BACK_SPEED * t;
    i = Math.min(i, this.distanceNeedMove);
    i = Math.min(i, e);
    this.distanceNeedMove -= i;
    for (this.offset -= i; i > .1;) {
      var n = this.node.position;
      if (this.pathIndex >= 0) {
        var o = this.getPathNode(this.pathIndex);
        var s = n.sub(o).mag();
        var a = o.sub(n).normalize();
        this.ChaneSpriteDirection(-1 * a);
        if (i >= s) {
          this.node.position = o;
          i -= s;
          this.pathIndex--;
        } else {
          this.node.position = n.add(a.mul(i));
          i = 0;
        }
      } else {
        var r = new cc.Vec2(-1, 0);
        this.node.position = n.add(r.normalize().mul(i));
        i = 0;
      }
    }
  },
  ChaneSpriteDirection(t) {
    var e = Math.abs(t.x);
    var i = Math.abs(t.y);
    switch (BattleMgr.getPathDiretion(this.loongIndex)) {
      case n.Vertical:
        e > .7 && (this.spriteRoot.scaleX = t.x > 0 ? -1 : 1);
        i > .7 && (this.spriteRoot.scaleY = t.y > 0 ? -1 : 1);
        break;
      case n.Mix:
        if (e > .7) {
          this.spriteRoot.scaleX = t.x > 0 ? -1 : 1;
          this.spriteRoot.scaleY = 1;
        }
        i > .7 && (this.spriteRoot.scaleY = t.y > 0 ? -1 : 1);
        break;
      case n.Horizontal:
      default:
        this.spriteRoot.scaleX = t.x > 0 ? -1 : 1;
        this.spriteRoot.scaleY = 1;
    }
  },
  setNodeColor(t) {
    this.spriteNode && (this.spriteNode.color = t);
  },
  getPathNodes() {
    return BattleMgr.getPathNodes(this.loongIndex) || [];
  },
  getPathNode(t) {
    return this.getPathNodes()[t];
  },
  setDirection(t) {
    this.direction = -1;
    this.distanceNeedMove += t;
  },
  resetDirection() {
    this.direction = 1;
  },
  showDeadFx(t, e, i, n) {
    e.position = cc.v2(this.node.position.x, this.node.position.y);
    this.deadFx = {
      fxId: t,
      data: e,
      prefab: n
    };
    this.playDeadFx = true;
    this.timer = i * Define.LOONG_BOMB_INTERVAL;
  },
  _showDeadFx() {
    if (this.deadFx) {
      BattleFxMgr.newBattleFx(this.deadFx.fxId, this.deadFx.data);
      MonsterMgr.monsterPool.putObj(this.deadFx.prefab, this.node);
      GlobalEvent.emit("NODE_REMOVE_OVER", this.loongIndex);
    }
  },
  onDisable() {
    this.spriteRoot.active = false;
    this.setFoot(false);
  },
  setFoot(t) {
    this.foot && (this.foot.active = t);
  },
  checkCanBack(t) {
    return !t || (t.pathIndex < 0 ? 0 : t.pathIndex + 25 < this.pathIndex);
  }
});