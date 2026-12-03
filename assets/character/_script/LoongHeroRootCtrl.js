var $z1DirectCtrl = require("DirectCtrl");
cc.Class({
  extends: cc.Component,
  attackInterval: null,
  attackCD: null,
  _touchId: null,
  _deltaPos: null,
  bulletPositionList: null,
  properties: {
    ctrlNode: cc.Node,
    moveSpeed: 300,
    directCtrl: $z1DirectCtrl
  },
  onLoad() {
    if (this.ctrlNode) {
      this.ctrlNode.on(cc.Node.EventType.TOUCH_START, this.onTouchItem, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_MOVE, this.onMoveItem, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
      this.ctrlNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    }
  },
  start() {
    this.node.zIndex = Define.BATTLE_ROLE_MAX_INDEX;
  },
  update(t) {
    BattleMgr.isPause || BattleMgr.isInBattle() && this.checkDirCtrl(t);
  },
  checkDirCtrl(t) {
    var e = this.directCtrl.getDir();
    if (e) {
      var i = this.node.x + e * this.moveSpeed * t;
      i = Math.max(i, Define.SUB_BATTLE_MIN_X);
      i = Math.min(i, Define.SUB_BATTLE_MAX_X);
      this.node.x = i;
    }
  },
  onTouchItem(t) {
    var e = t.getTouches()[0];
    this._touchId = e.getID();
    var i = e.getLocation().x;
    i = Math.max(i, Define.SUB_BATTLE_MIN_X);
    i = Math.min(i, Define.SUB_BATTLE_MAX_X);
    this.node.x = i;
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
  onMoveItem(t) {
    var e = this.getTouch(t);
    if (e) {
      var i = e.getLocation().x;
      i = Math.max(i, Define.SUB_BATTLE_MIN_X);
      i = Math.min(i, Define.SUB_BATTLE_MAX_X);
      this.node.x = i;
    }
  },
  onTouchEnd() {}
});