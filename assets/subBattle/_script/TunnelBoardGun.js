var $z1TunnelBoardMinus = require("TunnelBoardMinus");
cc.Class({
  extends: $z1TunnelBoardMinus,
  properties: {
    gunPrefab: cc.Prefab,
    gunSprite: cc.Node
  },
  remvoeSelf() {
    var t = cc.instantiate(this.gunPrefab);
    t.parent = PhysicsMgr.node;
    t.position = this.node.convertToWorldSpaceAR(this.gunSprite.position);
    this._super();
  }
});