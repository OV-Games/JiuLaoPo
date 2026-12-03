require("CardGridGroup");
require("StageRewardBox");
cc.Class({
  extends: cc.Component,
  properties: {
    waveLabel: cc.RichText,
    light: cc.Node,
    rewardNode: cc.Node,
    rewardRootNode: cc.Node,
    boxIcon: cc.Sprite,
    btn: cc.Button
  },
  onLoad() {
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.StageMgr = Utils.getRootModel("StageMgr");
    GlobalEvent.on("CLOSE_BOX_REWARD", this.hideRewards, this);
    this.itemIconList = [];
  },
  Init(t, e, i, o, n) {
    this.updateData(t, e, i, o, n);
    this.updateBox();
    this.hideRewards();
    this.loadReward();
  },
  updateData(t, e, i, o, n) {
    this.stageIndex = t;
    this.waveIndex = e;
    this.roomRecord = i;
    this.rewardIndex = o;
    this.reward_list = n;
  },
  updateBox() {
    this.rewardNode.active = false;
    if (this.waveIndex > this.roomRecord) {
      this.BoxCanNotOpen();
    } else if (this.StageMgr.IsClaimedStageReward(this.stageIndex, this.rewardIndex)) {
      this.BoxClaimed();
    } else {
      this.BoxCanOpen();
    }
  },
  BoxCanNotOpen() {
    AssetMgr.loadIconTexture(this.boxIcon, "ui_ad_chest");
    this.boxIcon.node.color = cc.Color.WHITE;
    this.waveLabel.string = this.stageIndex + "-" + this.waveIndex;
    this.light.active = false;
    this.btn.interactable = true;
  },
  BoxCanOpen() {
    AssetMgr.loadIconTexture(this.boxIcon, "ui_ad_chest_on");
    this.boxIcon.node.color = cc.Color.WHITE;
    this.waveLabel.string = this.stageIndex + "-" + this.waveIndex;
    this.light.active = true;
    this.btn.interactable = true;
  },
  BoxClaimed() {
    AssetMgr.loadIconTexture(this.boxIcon, "ui_ad_chest");
    var t = new cc.Color(128, 128, 128);
    this.boxIcon.node.color = t;
    this.waveLabel.string = this.stageIndex + "-" + this.waveIndex;
    this.light.active = false;
    this.btn.interactable = false;
  },
  BtnOpenBox() {
    GlobalEvent.emit("CLOSE_BOX_REWARD");
    if (!this.StageMgr.IsClaimedStageReward(this.stageIndex, this.rewardIndex)) {
      if (this.waveIndex > this.roomRecord) {
        this.showReward();
      } else if (this.waveIndex > this.StageMgr.getStageMaxRecord(this.stageIndex)) {
        this.showReward();
      } else {
        this.StageMgr.claimStageReward(this.stageIndex, this.rewardIndex);
        this.updateBox();
      }
    }
  },
  loadReward() {
    var t = this;
    for (var e = 0; e < this.reward_list.length; e++) {
      ItemMgr.generateItemIcon(this.reward_list[e], null, function (e) {
        e.setParent(t.rewardRootNode);
        t.itemIconList.push(e.getComponent("ItemIcon"));
      });
    }
  },
  showReward() {
    this.rewardNode.active = true;
  },
  hideRewards() {
    this.rewardNode.active = false;
  },
  onDestroy() {
    GlobalEvent.off("CLOSE_BOX_REWARD", this.hideRewards, this);
  }
});