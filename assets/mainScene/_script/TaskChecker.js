cc.Class({
  extends: cc.Component,
  interval: null,
  pressedCount: null,
  properties: {
    taskEntry: cc.Node
  },
  onLoad() {
    this.TaskMgr = Utils.getRootModel("TaskMgr");
    GlobalEvent.on("TASK_CHANGE", this.onTaskChange, this);
  },
  start() {
    this.checkTask();
  },
  checkTask() {
    var t = this.TaskMgr.getTaskState(this.TaskMgr.curr_task);
    if (t == Define.TASK_STATE.FAIL || t == Define.TASK_STATE.NONE || t == Define.TASK_STATE.COMPLETED) {
      this.taskEntry.active = false;
    } else {
      this.taskEntry.active = true;
    }
  },
  openStoryTaskPanel() {
    var t = this.TaskMgr.curr_task.split("_");
    if (!(t.length < 2)) {
      var e = parseInt(t[1]);
      var i = ConfigMgr.getStoryConfig(e);
      UiMgr.openPanel("StoryTaskPanel", {
        config: i,
        closeCallback: this.checkTask.bind(this)
      });
    }
  },
  onTaskChange() {
    this.checkTask();
  },
  onDestroy() {
    GlobalEvent.off("TASK_CHANGE", this.onTaskChange, this);
  }
});