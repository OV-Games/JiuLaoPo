var $z1UiComponent = require("UiComponent");
var $z1ItemIcon = require("ItemIcon");
cc.Class({
  extends: $z1UiComponent,
  ItemMgr: null,
  Activities: null,
  properties: {
    btnClaim: cc.Node,
    btnOpenSideBar: cc.Node,
    rewardIcon: $z1ItemIcon,
    rewardNodes: [cc.Node]
  },
  onLoad() {
    this.ItemMgr = Utils.getRootModel("ItemMgr");
    var t = Define.SIDE_BAR_REWARD[0];
    this.rewardIcon.init(t);
  },
  onInit(t) {
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.Activities = Utils.getRootModel("Activities");
    this.node.zIndex = t.zIndex || Define.UI_POP_PANEL_ZINDEX;
    this.updateBtnState();
  },
  updateBtnState() {
    if (PlatformUtils.isSubBattleDuringCheck() && !DataMgr.getServerConfig("feedback", 0)) {
      for (var t = 0; t < this.rewardNodes.length; t++) {
        this.rewardNodes[t].active = false;
      }
      this.btnClaim.active = false;
      return void (this.btnOpenSideBar.active = true);
    }
    if (this.Activities.isSidebarRewarded()) {
      this.rewardIcon.setChecked(true);
      this.btnClaim.active = false;
      this.btnOpenSideBar.active = true;
    } else {
      this.rewardIcon.setChecked(false);
      if (this.PlatformUtils.isFromSideBar()) {
        this.btnClaim.active = true, this.btnOpenSideBar.active = false;
      } else {
        this.btnClaim.active = false, this.btnOpenSideBar.active = true;
      }
    }
  },
  onPressedClaim() {
    this.Activities.claimSidebarReward(this.onClaimSuccess.bind(this));
  },
  onClaimSuccess(t) {
    var e = this;
    cc.log("=====onClaimSuccess====", t);
    !t || t.length <= 0 || UiMgr.openPanel("ItemsPanel", {
      itemList: t,
      zIndex: this.node.zIndex + 1,
      closeCallback() {
        e.updateBtnState();
      }
    });
  },
  onPressedSideBar() {
    this.PlatformUtils.navigateToSidebar();
    this.closePanel();
  }
});