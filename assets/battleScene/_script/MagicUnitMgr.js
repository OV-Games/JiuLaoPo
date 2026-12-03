var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  properties: {
    magicUnitPool: $z1ObjPool,
    magicUnitModelRoot: cc.Node,
    currentSceneName: ""
  },
  onLoad() {
     // 在onLoad中获取场景名字赋值给变量
    var currentScene = cc.director.getScene();
    this.currentSceneName = currentScene ? currentScene.name : "UnknownScene";
    window.MagicUnitMgr = this;
    cc.systemEvent.emit('CALL_ONADDNUM');
  },
  start() {},
  getMagicUnitProperties(t, e, i) {
   
    undefined === i && (i = {});
    var r = {};
    r.attack = e.getProperty(Define.BATTLE_PROPERTY.attack) + (i.attack || 0);
    r.repel = e.getProperty(Define.BATTLE_PROPERTY.repel) + (i.repel || 0);
    r.critRate = e.getProperty(Define.BATTLE_PROPERTY.critRate) + (i.critRate || 0);
    r.penetrate = e.getProperty(Define.BATTLE_PROPERTY.penetrate) + (i.penetrate || 0);
    r.damageMulti = e.getProperty(Define.BATTLE_PROPERTY.damageMulti) + (i.damageMulti || 0);
    r.bulletSubCount = i.bulletSubCount || 0;

     // 在getMagicUnitProperties打印场景的名字
    //  console.log("当前场景名称:", this.currentSceneName);
     if(this.currentSceneName=="tunnel")
     {
        // console.log("地下城单独+1");
        r.attack +=1;
     }

    // 
    return r;
  },
  newMagicUnit(t, e) {
    // console.log("1+++++++");
    var i = this;
    var r = t.templateId;
    // console.log("2+++++++");
    var o = ConfigMgr.getMagicUnitConfig(r);
    // console.log("3+++++++");
    if (o) {
      // console.log("4+++++++");
      var n = o.prefab;
      t.launcher = e;
      t.entityType = Define.ENTITY_TYPE.MAGIC_UNIT;
      t.properties = this.getMagicUnitProperties(o, e, t.extraData);
      t.lifeTime = o.lifeTime;
      t.speed = o.speed;
      // console.log("5+++++++");
      this.magicUnitPool.getObj(n, function (e) {
        e.parent = i.magicUnitModelRoot;
        e.position = i.magicUnitModelRoot.convertToNodeSpaceAR(t.position);
        var r = e.getComponent("MagicUnit");
        r.init(t, o);
        r.onUse();
      });
      // console.log("6+++++++");
    }
  },
  getMagicUnitWorldPosition(t) {
    return this.magicUnitModelRoot.convertToWorldSpaceAR(t);
  },
  onMagicUnitOver(t) {
    t.onUnuse();
    var e = t.config.prefab;
    this.magicUnitPool.putObj(e, t.node);
  },
  onDestory() {
    window.MagicUnitMgr = null;
  }
});