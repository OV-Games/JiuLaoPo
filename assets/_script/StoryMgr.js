var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  PlatformUtils: null,
  countDownTimer: null,
  moduleEncodeKey: null,
  properties: {
    flag: {
      visible: false,
      get() {
        return this.getDataByKey("flag", 0);
      },
      set(t) {
        this.setDataByKey("flag", t, true);
      }
    },
    need_check: {
      visible: false,
      get() {
        return this.getDataByKey("need_check");
      },
      set(t) {
        this.setDataByKey("need_check", t, true);
      }
    }
  },
  onLoad() {
    this._super();
  },
  initDataKey() {
    this._super();
    this.addDataKey("flag");
    this.addDataKey("need_check");
  },
  initData() {
    this._super();
    this.setDataByKey("need_check", false);
  },
  setCheckFlag(t) {
    if (t) {
      var e = ConfigMgr.getStoryConfig(this.flag);
      e && (e.unlock && e.unlock >= StageMgr.getCurrStage() || (this.need_check = t));
    } else {
      this.need_check = t;
    }
  },
  checkStory(t) {
    var e = this;
    this.checkCompleteStory();
    this.checkPlayStory(function () {
      t && t();
      e.setCheckFlag(false);
    });
  },
  checkCompleteStory() {
    var t = ConfigMgr.getStoryConfig(this.flag);
    if (t) {
      var e = Define.TASK_TYPE.STORY + "_" + t.index;
      if (TaskMgr.getTaskState(e) != Define.TASK_STATE.NONE) {
        this.flag = this.flag + 1;
        this.checkCompleteStory();
      }
    }
  },
  checkPlayStory(t) {
    var e = this;
    if (this.need_check) {
      var i = ConfigMgr.getStoryConfig(this.flag);
      if (i) {
        var n = Define.TASK_TYPE.STORY + "_" + i.index;
        if (TaskMgr.getTaskState(n) == Define.TASK_STATE.NONE) {
          if (i.unlock && i.unlock >= StageMgr.getCurrStage()) {
            t && t();
          } else {
            UiMgr.openPanel("StoryPanel", {
              config: i,
              checkCallback: t,
              closeCallback() {
                e.flag;
              }
            });
          }
        } else {
          t && t();
        }
      } else {
        t && t();
      }
    } else {
      t && t();
    }
  }
});