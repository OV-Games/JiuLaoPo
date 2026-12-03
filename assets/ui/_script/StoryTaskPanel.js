var $z1UiComponent = require("UiComponent");
require("ItemIcon");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    bg: cc.Sprite,
    richText: cc.RichText,
    btnClose: cc.Node,
    btnClaim: cc.Node
  },
  onLoad() {
    this.TaskMgr = Utils.getRootModel("TaskMgr");
  },
  onInit(t) {
    this.config = t.config;
    this.callback = t.callback;
    this.task_id = Define.TASK_TYPE.STORY + "_" + this.config.index;
    this.updateBg();
    this.updateTaskInfo();
    this.updateClaimBtn();
  },
  updateBg() {
    AssetMgr.loadIconTexture(this.bg, "story/" + this.config.bg);
  },
  updateTaskInfo() {
    var t = this.TaskMgr.getTaskRemainingTime(this.task_id);
    this.remaining_time = t;
    this.richText.string = LanguageMgr.getLocalizedString("story_task_" + this.config.index, [Utils.getTimerStr(t)]);
    this.updateCallback = this.updeteTimeStr.bind(this);
    this.schedule(this.updateCallback, 1);
    this.updeteTimeStr();
  },
  updeteTimeStr() {
    this.TaskMgr.checkTask(this.task_id, Define.TASK_STATE.FAIL) && this.btnClosePanel();
    if (!(this.remaining_time < 0)) {
      this.richText.string = LanguageMgr.getLocalizedString("story_task_" + this.config.index, [Utils.getTimerStr(this.remaining_time)]);
      this.remaining_time -= 1;
    }
  },
  updateClaimBtn() {
    var t = this.TaskMgr.checkTask(this.task_id);
    this.btnClaim.active = t;
    this.btnClose.active = !t;
  },
  cancelTimer() {
    this.unschedule(this.updateCallback);
  },
  onClosed() {
    this.cancelTimer();
  },
  btnClosePanel() {
    this.callback && this.callback();
    this.closePanel();
  },
  submitTask() {
    var t = this;
    this.TaskMgr.submitTask(this.task_id, function (e) {
      t.closePanel();
      UiMgr.openPanel("ItemsPanel", {
        itemList: e,
        zIndex: t.node.zIndex + 1,
        closeCallback() {
          t.callback && t.callback();
        }
      });
    });
  }
});