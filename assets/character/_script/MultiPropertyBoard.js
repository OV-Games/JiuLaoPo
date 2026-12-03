var $z1PropertyBoardBase = require("PropertyBoardBase");
cc.Class({
  extends: $z1PropertyBoardBase,
  properties: {
    boardRoot: cc.Node
  },
  init(t, e) {
    this._super(t, e);
    this.propertyList = t.propertyList;
    this.paramList = this.parseParams(t.params);
    this.updatePropertyBoard();
  },
  parseParams(t) {
    var e = [];
    var i = t.split(";");
    for (var n = 0; n < i.length; n++) {
      var o = i[n];
      var s = parseInt(o);
      Utils.isInteger(s) && e.push(s);
    }
    return e;
  },
  updatePropertyBoard() {
    var t = this;
    var e = this.propertyList.shift();
    var i = this.paramList.shift() || this.currParam;
    if (e) {
      this.propertyConfig = ConfigMgr.getLoongTcoConfig(e);
      if (!this.propertyConfig) {
        console.error("propertyBoardId is invalid!", e);
        return void this.updatePropertyBoard();
      }
      this.board && (this.board = null);
      this.propertyConfig.prefab;
      AssetMgr.loadPrefab(Define.BUNDLE.SUB_BATTLE, this.propertyConfig.prefab, function (n, o) {
        if (n) {
          console.error(n);
          return void t.updatePropertyBoard();
        }
        var s = cc.instantiate(o);
        s.parent = t.boardRoot;
        s.position = cc.v2(0, 0);
        var a = s.getComponent("PropertyBoardDisplay");
        a.init(e, i, t.updatePropertyBoard.bind(t), t.hitCd);
        t.currParam = i;
        a.setEntity(t);
        t.board = a;
      });
    } else {
      this.removeSelf();
    }
  },
  onBeHit() {
    AudioMgr.playEffect(this.config.hitSound);
    this.board && this.board.onBeHit();
    return 0;
  },
  removeSelf() {
    PropertyBoardMgr.removePropertyBoard(this);
  }
});