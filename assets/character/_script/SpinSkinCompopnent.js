var $z1BattleComponent = require("BattleComponent");
cc.Class({
  extends: $z1BattleComponent,
  properties: {
    spineSkeleton: {
      default: null,
      type: sp.Skeleton
    }
  },
  init(t) {
    this._super(t);
    // if(this.node.name=="Hero")
    // {
    //   console.log("t++++:"+t);
    //   console.log("t.templateId++++:"+t.templateId);
    // }
   
    this.config = ConfigMgr.getCharacterConfig(t.templateId);
  },
  onInit() {
    this._super();
    this.setSkin(this.config.skin);
  },
  setSkin(t) {
    undefined === t && (t = "default");
    this.spineSkeleton.setSkin(t);
  }
});