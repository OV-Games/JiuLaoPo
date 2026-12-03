var $z1PropertyBoardBase = require("PropertyBoardBase");
var $z1LoongPropertyBox = require("LoongPropertyBox");
cc.Class({
  extends: $z1PropertyBoardBase,
  properties: {
    leftChannel: $z1LoongPropertyBox,
    rightChannel: $z1LoongPropertyBox
  },
  start() {
    this.node.zIndex = Define.UI_ERR_TIP_ZINDEX;
  },
  init(t, e) {
    this._super(t, e);
    this._isChoosen = false;
    null == t.rightPropertyBoardId && (t.rightPropertyBoardId = t.leftPropertyBoardId);
    this.initBox(this.rightChannel, t.rightPropertyBoardId);
    this.initBox(this.leftChannel, t.leftPropertyBoardId);
    this.node.zIndex = Define.UI_ERR_TIP_ZINDEX;
  },
  initBox(t, e) {
    if (t) {
      if (Utils.isStringNull(e)) {
        t.node.active = false;
      } else {
        t.node.active = true;
        t.init(e);
      }
    }
  },
  isChoosen() {
    return this._isChoosen;
  },
  applyProperty() {
    this._isChoosen = true;
    if (HeroMgr.heroRoot.position.x > 360) {
      this.rightChannel.applyProperty();
    } else {
      this.leftChannel.applyProperty();
    }
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.node.y -= t * this.getProperty("speed");
      var e = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y);
      this.node.zIndex = e;
      if (this.node.y <= Define.SUB_BATTLE_MIN_Y && !this._isChoosen) {
        this.applyProperty();
        this.removeSelf();
      }
    }
  },
  removeSelf() {
    PropertyBoardMgr.removePropertyBoard(this);
  }
});