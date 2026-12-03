var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  properties: {
    fxPool: $z1ObjPool,
    groundLayer: cc.Node,
    battleModelLayer: cc.Node,
    topLayer: cc.Node,
    uiLayer: cc.Node
  },
  onLoad() {
    window.BattleFxMgr = this;
  },
  newBattleFx(t, e) {
    if (!Utils.isStringNull(t)) {
      var i = ConfigMgr.getBattleFxConfig(t);
      if (i) {
        e.prefab = i.prefab;
        this.fxPool.getObj(i.prefab, function (t) {
          t.active = true;
          if (!BattleMgr.isInBattle() || i.isUi) {
            t.setGroup("ui");
          } else {
            t.setGroup("battle_fx");
          }
          var r = t.getComponent("BattleFx");
          this.addBattleFxToScene(r, e, i);
          r.init(e, i);
          r.onAddToScene();
        }.bind(this), e.useCache);
      } else {
        cc.error("newBattleFx has no config: ", t);
      }
    }
  },
  addBattleFxToScene(t, e, i) {
    e.position = e.position || cc.v2(0, 0);
    if (e.parent) {
      t.node.parent = e.parent;
    } else if (i.isUi) {
      t.node.parent = this.uiLayer;
    } else if (i.isGround) {
      e.position = this.groundLayer.convertToNodeSpaceAR(e.position);
      t.node.parent = this.groundLayer;
    } else if (i.isTopLayer) {
      e.position = this.topLayer.convertToNodeSpaceAR(e.position);
      t.node.parent = this.topLayer;
    } else if (i.isOnBody) {
      var r = e.launcher;
      if (!r || !r.spriteNode) {
        return void this.setFxParent(e, t);
      }
      t.node.parent = r.spriteNode;
    } else if (i.isOnHpBar) {
      var o = e.launcher;
      if (!o || !o.hpBarNode) {
        return void this.setFxParent(e, t);
      }
      t.node.parent = o.hpBarNode;
    } else {
      this.setFxParent(e, t);
    }
  },
  setFxParent(t, e) {
    t.position = this.battleModelLayer.convertToNodeSpaceAR(t.position);
    e.node.parent = this.battleModelLayer;
  },
  onBattleFxRemove(t, e) {
    this.fxPool.putObj(t, e.node);
  },
  onDestroy() {
    window.BattleFxMgr = null;
  }
});