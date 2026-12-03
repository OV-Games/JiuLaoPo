var $z1LoongNode = require("LoongNode");
cc.Class({
  extends: $z1LoongNode,
  properties: {},
  onLoad() {
    GlobalEvent.on("GRAGON_NODE_REMOVE", this.onDragonNodeRemove, this);
    GlobalEvent.on("NODE_REMOVE_OVER", this.afterNodeRemove, this);
  },
  onDestroy() {
    GlobalEvent.off("GRAGON_NODE_REMOVE", this.onDragonNodeRemove, this);
    GlobalEvent.off("NODE_REMOVE_OVER", this.afterNodeRemove, this);
  },
  updatePosition(t) {
    var e = this.node.parent.children.length;
    if (this.node.parent.children.length <= 1) {
      this.MoveToForward(t);
    } else {
      var n;
      var o;
      var s = this.node.parent.children[e - 2].getComponent($z1LoongNode);
      var a = s.node.position;
      this.spriteRoot.scaleX = s.spriteRoot.scaleX;
      n = this.spriteRoot.scaleX > 0 ? a.x - 20 : a.x + 20;
      o = this.spriteRoot.scaleY > 0 ? a.y - 20 : a.y + 20;
      this.node.x = n;
      this.node.y = o;
      this.pathIndex = Math.max(this.pathIndex, s.pathIndex + 1);
    }
  },
  onDragonNodeRemove(t) {
    t == this.loongIndex && this.node.emit("ON_LOONG_HEAD_HIT");
  },
  afterNodeRemove(t) {
    t == this.loongIndex && MonsterMgr.isLoongDead(this.loongIndex) && this.battleEntityCollider.entity.killSelf();
  }
});