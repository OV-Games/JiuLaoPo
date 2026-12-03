var $z1PropertyBoardBase = require("PropertyBoardBase");
var $z1PropertyBoardChannel = require("PropertyBoardChannel");
cc.Class({
  extends: $z1PropertyBoardBase,
  winChannel: null,
  properties: {
    leftChannel: $z1PropertyBoardChannel,
    midChannel: $z1PropertyBoardChannel,
    rightChannel: $z1PropertyBoardChannel,
    middleSide: cc.Node,
    hitCd: .1,
    switchColor: true
  },
  init(t, e) {
    this._super(t, e);
    this.leftChannel && this.leftChannel.init(t.leftPropertyBoardId, this.onHitChannel.bind(this), this.hitCd);
    this.rightChannel && this.rightChannel.init(t.rightPropertyBoardId, this.onHitChannel.bind(this), this.hitCd);
    this.midChannel && this.midChannel.init(t.midPropertyBoardId, this.onHitChannel.bind(this), this.hitCd);
    this.onHitChannel();
  },
  onBeHit() {
    AudioMgr.playEffect(this.config.hitSound);
    return 0;
  },
  update(t) {
    if (!BattleMgr.isPause && BattleMgr.isInBattle()) {
      this.node.y -= t * this.getProperty("speed");
      var e = Define.BATTLE_ROLE_MAX_INDEX - Math.floor(this.node.y);
      this.node.zIndex = e;
      if (this.node.y <= Define.SUB_BATTLE_MIN_Y) {
        this.applyProperty();
        this.removeSelf();
      }
    }
  },
  removeSelf() {
    PropertyBoardMgr.removePropertyBoard(this);
  },
  onHitChannel() {
    if (this.leftChannel && this.rightChannel) {
      var t = this.leftChannel.hitCount + this.rightChannel.hitCount;
      var e = 2 * this.leftChannel.hitCount / t;
      var i = 2 * this.rightChannel.hitCount / t;
      this.leftChannel.setScale(e);
      this.rightChannel.setScale(i);
      if (this.switchColor) {
        if (this.leftChannel.hitCount >= this.rightChannel.hitCount) {
          this.leftChannel.setIsWin(true);
          this.rightChannel.setIsWin(false);
        } else {
          this.leftChannel.setIsWin(false);
          this.rightChannel.setIsWin(true);
        }
      }
      var n = this.leftChannel.hitCount / t - .5;
      this.middleSide.x = this.node.width * n;
    }
  },
  applyProperty() {
    var t = BattleMgr.getHero().worldPosition;
    var e = this.leftChannel.hitCount + this.rightChannel.hitCount;
    var i = this.leftChannel.hitCount / e;
    if (t.x <= 720 * i) {
      this.leftChannel.applyProperty();
    } else {
      this.rightChannel.applyProperty();
    }
  }
});