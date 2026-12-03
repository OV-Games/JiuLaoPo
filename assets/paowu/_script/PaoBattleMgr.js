var o;
var n = (o = require("ProgressCtrl")) && o.__esModule ? o : {
  default: o
};
cc.Class({
  extends: cc.Component,
  properties: {
    MapRoot: cc.Node
  },
  onLoad() {
    GlobalEvent.on("START_BATTLE", this.onStartBattle, this);
  },
  onStartBattle(t, e, o) {
    undefined === o && (o = {});
    console.log("start battle", t, e);
    var r = t + e;
    var i = "L1";
    switch (e) {
      case 1:
        i = "L1";
        break;
      case 2:
        i = "L6";
        break;
      case 3:
        i = "L8";
    }
    this.loadMap(r, i);
    n.default.instance.choseMap(e);
  },
  loadMap(t, e) {
    var o = this;
    cc.assetManager.loadBundle(t, function (n, r) {
      if (n) {
        console.error("加载Bundle失败:", n);
      } else {
        r.load(e, cc.Prefab, function (n, r) {
          if (!n) {
            console.log("加载prefab成功:", t, e);
            var i = cc.instantiate(r);
            o.MapRoot.addChild(i);
            i.setPosition(0, 0);
            i.setAnchorPoint(cc.v2(.5, .5));
            GlobalEvent.emit("SCENE_READY");
          }
        });
      }
    });
  },
  backToMainScene() {
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.SCENE_NAME.MAIN, "main", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("OPEN_MORE_GAME_PANEL");
    }.bind(this));
  },
  onDestroy() {
    GlobalEvent.off("START_BATTLE", this.onStartBattle, this);
  }
});