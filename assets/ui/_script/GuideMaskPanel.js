var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  GuideMgr: null,
  guideId: null,
  canClick: null,
  config: null,
  dialogIndex: null,
  dialogContent: null,
  dialogAnimOver: null,
  properties: {
    dialogAnimSpeed: 10,
    mask: cc.Mask,
    closeMask: cc.Node,
    fingerNode: cc.Node,
    ringAnim: cc.Animation,
    textLabel: cc.Label,
    btnSkip: cc.Node
  },
  onLoad() {
    this.canClick = false;
    this.GuideMgr = Utils.getRootModel("GuideMgr");
  },
  onInit(t) {
    this.guideId = t.guideId;

    console.error("教学ID:"+this.guideId);

    this.config = this.GuideMgr.getGuideConfig(this.guideId);
    this.canClick = false;
    this.initPanel();
    if (this.config.isForceNext) {
      this.btnSkip.active = false;
    } else {
      this.btnSkip.active = true;
    }
  },
  initPanel() {
    var t = this.config;
    if (Utils.isStringNull(t.maskShape)) {
      this.mask.node.active = false;
    } else {
      console.log("赋值位置+++++++++++");
      var e = t.maskShape.split("|");
      this.mask.type = cc.Mask.Type.RECT;
      var i = Utils.parseFloatParams(e[0]);
      null == i && (i = 100);
      var n = Utils.parseFloatParams(e[1]);
      null == n && (n = 100);
      this.mask.node.active = true;
      this.mask.node.width = i;
      this.mask.node.height = n;
      this.setNodePosition(this.mask.node, t.maskPos);
      console.log("赋值位置+++++++++++:"+this.mask.node.position);
      console.log("赋值位置+++++++++++:"+this.mask.node.width+":"+this.mask.node.height);
      console.log("赋值位置+++++++++++:"+this.mask.node.winSize);
    }
    this.needRing = false;
    if (t.needRing) {
      var o = this.mask.node.getPosition();
      this.ringAnim.node.setPosition(o);
      this.ringAnim.node.active = true;
      this.ringAnim.play();
      this.needRing = true;
    } else {
      this.ringAnim.node.active = false;
    }
    if (Utils.isStringNull(t.text)) {
      this.textLabel.node.parent.active = false;
      this.dialogAnimOver = true;
    } else {
      this.textLabel.node.parent.active = true;
      this.dialogIndex = 0;
      this.dialogContent = t.text;
      this.dialogAnimOver = false;
      this.textLabel.string = "";
      this.setNodePosition(this.textLabel.node.parent, t.textPos);
      this.schedule(this.playDialogAnim, 1 / this.dialogAnimSpeed);
    }
    if (t.needCloseMask) {
      this.closeMask.active = true;
    } else {
      this.closeMask.active = false;
    }
    t.hideTextEvent && GlobalEvent.on(t.hideTextEvent, this.hideText, this);
    this.scheduleOnce(this.checkFingerMove, .1);
    if (this.needRing) {
      this.ringAnim.node.active = true;
      this.ringAnim.play();
    }
  },
  hideText() {
    this.textLabel.node.parent.active = false;
    this.dialogAnimOver = true;
  },
  getAlignPosition(t) {
    var e = t.split("|");
    var i = e[0];
    var n = Utils.parseFloatParams(e[1]);
    var o = Utils.parseFloatParams(e[2]);
    switch (i) {
      case "top":
        o += cc.winSize.height;
        break;
      case "center":
        o += cc.winSize.height / 2;
    }
    return cc.v2(n, o);
  },
  getPosition(t) {
    var e = t.split(":");
    switch (e[0]) {
      case "shopCard":
        var i = BattleCardMgr.getShopCardPosition(e[1]);
        if (!i) {
          return;
        }
        return this.node.convertToNodeSpaceAR(i);
      case "bagCard":
        var n = BattleCardMgr.getBagCardPosition(e[1]);
        if (!n) {
          return;
        }
        return this.node.convertToNodeSpaceAR(n);
      case "position":
      default:
        return this.getAlignPosition(e[1]);
    }
  },
  setNodePosition(t, e) {
    if (!Utils.isStringNull(e)) {
      var i = this.getPosition(e);
      t.x = i.x;
      t.y = i.y;
    }
  },
  onOpened() {
    if (this.guideId !== this.GuideMgr.currGuideId) {
      this.closePanel();
    } else {
      GlobalEvent.on("ON_GUIDE_FINISHED", this.onGuideFinished, this);
    }
    this.scheduleOnce(this.enableClick, .1);
    this.mask.node.active || GlobalEvent.emit("ENABLE_CAMERA_MOVE");
  },
  enableClick() {
    this.canClick = true;
  },
  onClosed() {
    this.unschedule(this.checkFingerMove);
    GlobalEvent.targetOff(this);
  },
  onGuideFinished(t) {
    t === this.guideId && this.closePanel();
  },
  onPressedMask() {
    if (this.canClick) {
      if (!this.dialogAnimOver) {
        this.textLabel.string = this.config.text;
        return void this.onDialogAnimOver();
      }
      if (this.needRing) {
        this.ringAnim.node.active = true;
        this.ringAnim.play();
      }
      GlobalEvent.emit("ON_PRESSED_GUIDE_MASK");
    }
  },
  onPressedCloseMask() {
    GlobalEvent.emit("ON_PRESSED_GUIDE_CLOSE_MASK");
  },
  playDialogAnim() {
    if (this.dialogIndex < this.dialogContent.length) {
      this.addText(this.dialogContent[this.dialogIndex]);
    } else {
      this.onDialogAnimOver();
    }
  },
  addText(t) {
    this.textLabel.string += t;
    this.dialogIndex += 1;
  },
  onDialogAnimOver() {
    this.unschedule(this.playDialogAnim);
    this.dialogIndex = 0;
    this.dialogAnimOver = true;
  },
  checkFingerMove() {
    var t = this;
    if (Utils.isStringNull(this.config.fingerStartPos)) {
      this.fingerNode.active = false;
    } else {
      this.unschedule(this.checkFingerMove);
      var e = this.getPosition(this.config.fingerStartPos);
      if (!e) {
        this.fingerNode.active = false;
        return void this.scheduleOnce(this.checkFingerMove, 1);
      }
      var i = this.getPosition(this.config.fingerEndPos);
      if (!i) {
        this.fingerNode.active = false;
        return void this.scheduleOnce(this.checkFingerMove, 1);
      }
      this.fingerNode.active = true;
      this.fingerNode.position = e;
      this.fingerNode.stopAllActions();
      cc.tween(this.fingerNode).to(1, {
        position: i
      }, {
        easing: "sineOut"
      }).call(function () {
        t.checkFingerMove();
      }).start();
    }
  },
  onPressedSkip() {
    this.closePanel();
    this.GuideMgr.finishStep(Define.GUIDE_TYPE.MAIN, this.guideId);
  }
});