cc.Class({
  extends: cc.Component,
  needCheckSidebar: null,
  properties: {},
  onLoad() {
    this.needCheckSidebar = false;
    GlobalEvent.on("CHECK_SIDE_BAR_OPEN", this.onCheckSidebarOpen, this);
    GlobalEvent.on("STAGE_PANEL_OPENED", this.onStagePanelOpened, this);
    GlobalEvent.on("OPEN_MORE_GAME_PANEL", this.onOpenMoreGamePanel, this);
  },
  start() {
    
    var t = this;
    GlobalEvent.emit("SCENE_READY");
    this.checkUnfinishedStage(function () {
      t.checkShowSideBarRewardPanel(function () {
        t.checkShowRedeemCodePanel(function () {
          t.checkShowSubGamesPanel(function () {
            t.checkLimitTask(function () {
              t.checkShowStoryPanel(function () {
                t.onMainSceneOpenCheckOver();
              });
            });
          });
        });
      });
    });
    console.log("显示主页++++++++++++++++++++");
     // 使用事件系统调用
     console.log("发送事件调用 FeedSubscribe");
     cc.systemEvent.emit('CALL_FEED_SUBSCRIBE_CHECK');
  
  },
  
  checkUnfinishedStage(t) {
    var e = this;
    var i = Utils.getRootModel("StageMgr");
    var o = i.getStageTempData();
    var n = JSON.parse(o);
    if (n && n.stageType) {
      UiMgr.openPanel("CommonDialog", {
        title: "提示",
        content: "上次未完成战斗，是否继续？",
        confirmText: "继续",
        cancelText: "取消",
        confirmCallback() {
          e.gotoStageByTempData(n);
        },
        cancelCallback() {
          i.clearStageTempData();
          t && t();
        }
      });
    } else {
      t && t();
    }
  },
  gotoStageByTempData(t) {
    var e = t.stageType;
    var i = t.stageIndex;
    GlobalEvent.emit("SHOW_MASK_ALL");
    Utils.loadSceneWithTransform(Define.MAIN_SCENE_NAME[e], "battle", function () {
      GlobalEvent.emit("HIDE_MASK_ALL");
      GlobalEvent.emit("START_BATTLE", e, i, t);
    });
  },
  checkShowSideBarRewardPanel(t) {
    t && t();
    // if (!Activities.sidebar_auto_open && PlatformUtils.isSupportSidebar() && !Activities.isSidebarRewarded() && GuideMgr.getFlag("guide_new_member")) {
    //   Activities.sidebar_auto_open = 1;
    //   UiMgr.openPanel("SidebarRewardPanel", {
    //     closeCallback: t
    //   });
    // } else {
    //   t && t();
    // }
  },
  checkShowRedeemCodePanel(t) {
    t && t();
    // var e = PlatformUtils.getLaunchRedeemCode();
    // if (e && !PlayerMgr.isRedeemCodeRewarded(e)) {
    //   UiMgr.openPanel("RedeemCodePanel", {
    //     code: e,
    //     closeCallback: t
    //   });
    // } else {
    //   t && t();
    // }
  },
  checkShowSubGamesPanel(t) {
    if (PlatformUtils.subGamesChecked) {
      t && t();
    } else {
      var e = PlatformUtils.getLaunchSubGames();
      if (e && "paowu" != e) {
        UiMgr.openPanel("SubGamesPanel", {
          subGame: e,
          cancelCallback() {
            if (GuideMgr.isGuideBattleOver()) {
              t && t();
            } else {
              GlobalEvent.emit("SHOW_MASK_ALL");
              GlobalEvent.emit("BEFORE_GOTO_BATTLE", Define.STAGE_TYPE.MAIN, 1);
              Utils.loadSceneWithTransform(Define.SCENE_NAME.BATTLE, "battle", function () {
                GlobalEvent.emit("HIDE_MASK_ALL");
                GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.MAIN, 1);
              });
            }
          }
        });
      } else {
        t && t();
      }
      PlatformUtils.subGamesChecked = true;
    }
  },
  checkShowStoryPanel(t) {
    Utils.getRootModel("StoryMgr").checkStory(t);
  },
  checkLimitTask(t) {
    Utils.getRootModel("TaskMgr").checkLimitTimeTask(t);
  },
  onMainSceneOpenCheckOver() {
    GlobalEvent.emit("MAIN_SCENE_OPEN_CHECK_OVER");
  },
  onCheckSidebarOpen() {
    this.needCheckSidebar = true;
  },
  onStagePanelOpened() {
    if (this.needCheckSidebar && PlatformUtils.isSupportSidebar() && !Activities.isSidebarRewarded() && GuideMgr.getFlag("guide_upgrade")) {
      Activities.sidebar_auto_open = 1;
      UiMgr.openPanel("SidebarRewardPanel");
    }
  },
  onOpenMoreGamePanel() {
    UiMgr.openPanel("MoreGamePanel");
  },
  onDestroy() {
    GlobalEvent.off("CHECK_SIDE_BAR_OPEN", this.onCheckSidebarOpen, this);
    GlobalEvent.off("STAGE_PANEL_OPENED", this.onStagePanelOpened, this);
    GlobalEvent.off("OPEN_MORE_GAME_PANEL", this.onOpenMoreGamePanel, this);
  }
});