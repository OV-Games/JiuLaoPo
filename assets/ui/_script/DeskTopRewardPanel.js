var $z1UiComponent = require("UiComponent");
var $z1ItemIcon = require("ItemIcon");
cc.Class({
  extends: $z1UiComponent,
  ItemMgr: null,
  Activities: null,
  properties: {
    btnClaim: cc.Node,
    btnAddDisplayIcon: cc.Node,
    rewardIcon: $z1ItemIcon
  },
  onLoad() {
    this.ItemMgr = Utils.getRootModel("ItemMgr");
    var t = Define.DESK_TOP_REWARD[0];
    this.rewardIcon.init(t);
  },
  onInit(t) {
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.Activities = Utils.getRootModel("Activities");
    this.node.zIndex = t.zIndex || Define.UI_POP_PANEL_ZINDEX;
    this.updateBtnState();
  },
  updateBtnState() {
    var t = this;
    if (this.Activities.isDeskTopRewarded()) {
      this.rewardIcon.setChecked(true);
      this.btnClaim.active = false;
    } else {
      this.rewardIcon.setChecked(false);
      if (this.PlatformUtils.isFromDisplayIcon()) {
        this.btnClaim.active = true;
      } else {
        this.btnClaim.active = false;
      }
    }
    this.PlatformUtils.checkDisplayIcon(function (e) {
      t.btnAddDisplayIcon.active = !e;
    });
  },
  onPressedClaim() {
    this.Activities.claimDeskTopReward(this.onClaimSuccess.bind(this));
  },
  onClaimSuccess(t) {
    var e = this;
    !t || t.length <= 0 || UiMgr.openPanel("ItemsPanel", {
      itemList: t,
      zIndex: this.node.zIndex + 1,
      closeCallback() {
        e.updateBtnState();
      }
    });
  },
  onPressedAddDisplayIcon() {
    var t = this;
    this.PlatformUtils.addDisplayIcon(function (e) {
      if (e) {
        t.btnAddDisplayIcon.active = false;
        t.onPressedClaim();
      } else {
        t.btnAddDisplayIcon.active = true;
      }
    });
  }
});