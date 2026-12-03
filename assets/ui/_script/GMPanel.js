var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {},
  onOpened() {
    DataMgr.isGameMgr() || this.closePanel();
  },
  clearArchive() {
    if (DataMgr.isGameMgr()) {
      DataMgr.clearSaveData();
      DataMgr.restartGame();
    }
  },
  addResource() {
    if (DataMgr.isGameMgr()) {
      EnergyMgr.addEnergy(100);
      EconomicMgr.addResource("coin", 1e4, "gm");
      EconomicMgr.addResource("gem", 1e3, "gm");
      EconomicMgr.addResource("ad_ticket", 10, "gm");
      for (var t = 1; t <= 13; t++) {
        var e = "card_" + t;
        EconomicMgr.addResource(e, 100, "gm");
      }
    }
  },
  nextStage() {
    var t = StageMgr.getCurrStage();
    StageMgr.setCurrStage(t);
    this.closePanel();
  },
  prevStage() {
    var t = StageMgr._getCurrStage();
    StageMgr.setCurrStage(t - 1);
    this.closePanel();
  },
  skipGuide() {
    GuideMgr.setFlag("guide_battle", 1);
    GuideMgr.setFlag("guide_upgrade", 1);
  },
  resetStoryRecord() {
    var t = Utils.getRootModel("StoryMgr");
    var e = Utils.getRootModel("TaskMgr");
    t.flag = 0;
    t.need_check = true;
    e.task_list = {};
  }
});