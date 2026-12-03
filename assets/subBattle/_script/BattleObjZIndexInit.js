cc.Class({
  extends: cc.Component,
  properties: {},
  start() {
    this.node.zIndex = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y);
  }
});