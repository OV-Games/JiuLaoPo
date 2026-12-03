var $z1DataModule = require("DataModule");
var n = Define.TASK_TYPE;
var r = Define.TASK_STATE;
var o = {
  stage(t) {
    var e = parseInt(t);
    return StageMgr.getCurrStage() > e;
  }
};
cc.Class({
  extends: $z1DataModule,
  PlatformUtils: null,
  countDownTimer: null,
  moduleEncodeKey: null,
  properties: {
    task_list: {
      visible: false,
      get() {
        return this.getDataByKey("task_list", {});
      },
      set(t) {
        this.setDataByKey("task_list", t, true);
      }
    },
    curr_task: {
      visible: false,
      get() {
        return this.getDataByKey("curr_task");
      },
      set(t) {
        this.setDataByKey("curr_task", t, true);
      }
    }
  },
  onLoad() {
    this._super();
    this.checkFunc = this.checkLimitTimeTask.bind(this);
  },
  initDataKey() {
    this._super();
    this.addDataKey("task_list");
    this.addDataKey("curr_task");
  },
  initData() {
    this._super();
    this.setDataByKey("task_list", {});
    this.setDataByKey("curr_task", "");
  },
  updateTaskValue(t, e) {
    var i = this.task_list;
    i[t] = e;
    this.task_list = i;
  },
  setTask(t, e, i) {
    if (!this.task_list[e]) {
      i.type = Define.TASK_TYPE.STORY;
      t != n.STORY || this.curr_task || (this.curr_task = e);
      this.updateTaskValue(e, i);
      this.checkLimitTimeTask();
      GlobalEvent.emit("TASK_CHANGE");
    }
  },
  checkLimitTimeTask(t) {
    "function" != typeof t && (t = null);
    if (cc.director.getScene().name == Define.SCENE_NAME.MAIN) {
      var e;
      this.unschedule(this.checkFunc);
      var i = [];
      for (var n in this.task_list) {
        var o = this.task_list[n].time;
        if (o) {
          var a = o - PlatformUtils.getRealServerTime();
          if (this.checkTask(n, r.FAIL)) {
            this.updateTaskValue(n, 0);
            this.updateCurrTask(n);
            GlobalEvent.emit("TASK_CHANGE");
          } else {
            e = e ? Math.min(e, a) : a;
          }
        }
      }
      if (i.length > 0) {
        UiMgr.openPanel("ItemsPanel", {
          itemList: i,
          closeCallback: t
        });
      } else {
        t && t();
      }
      e && this.scheduleOnce(this.checkFunc, e);
    } else {
      t && t();
    }
  },
  getTaskRemainingTime(t) {
    var e = this.task_list[t];
    if (!e) {
      return 0;
    }
    var i = (e.time || 0) - PlatformUtils.getRealServerTime();
    return Math.max(0, i);
  },
  checkTask(t, e) {
    undefined === e && (e = r.STANDARDS);
    return this.getTaskState(t) == e;
  },
  getTaskState(t) {
    var e = this.task_list[t];
    if (Utils.isNull(e)) {
      return r.NONE;
    }
    if (1 == e) {
      return r.COMPLETED;
    }
    if (0 == e) {
      return r.FAIL;
    }
    switch (e.type) {
      case n.STORY:
        return this.getStoryTaskState(e);
      default:
        return this.getCommonTaskState(e, t);
    }
  },
  getStoryTaskState(t) {
    var e = this._getTaskState(t);
    var i = t.time;
    if (e == r.RUNNING && i && PlatformUtils.getRealServerTime() > i) {
      return r.FAIL;
    } else {
      return e;
    }
  },
  getCommonTaskState(t, e) {
    ConfigMgr.getTaskConfig(e);
    return this._getTaskState(t);
  },
  _getTaskState(t) {
    var e = t.target.split("|");
    var i = o[e[0]];
    if (i && i(e[1], t)) {
      return r.STANDARDS;
    } else {
      return r.RUNNING;
    }
  },
  submitTask(t, e) {
    if (this.checkTask(t)) {
      var i;
      var n = this.task_list[t];
      if (n.reward) {
        i = ConfigMgr.parseRewardItems(n, "reward");
      } else {
        var r = ConfigMgr.getTaskConfig(t);
        i = ConfigMgr.parseRewardItems(r, "reward");
      }
      this.updateTaskValue(t, 1);
      this.updateCurrTask(t);
      GlobalEvent.emit("TASK_CHANGE");
      var o = ItemMgr.addItems(i);
      e && e(o);
    }
  },
  updateCurrTask(t) {
    if (t == this.curr_task) {
      var e = this.curr_task.split("_");
      var i = parseInt(e[1]) + 1;
      var n = e[0] + "_" + i;
      if (this.task_list[n]) {
        this.curr_task = n;
      } else {
        this.curr_task = null;
      }
    }
  },
  onDestroy() {
    this._super();
    this.unschedule(this.checkFunc);
  }
});