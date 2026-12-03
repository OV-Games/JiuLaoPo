var $z1UiComponent = require("UiComponent");
cc.Class({
  extends: $z1UiComponent,
  properties: {
    iconSprites: [cc.Sprite],
    soundEffect: ""
  },
  onInit(t) {
    this.config = t.config;
    this.checkCallback = t.checkCallback;
    var e = this.config.icon || "";
    this.iconList = e.split("|");
    this.storyIndex = 0;
    this.playStory();
  },
  playStory() {
    if (this.storyIndex >= this.iconList.length) {
      this.closePanel();
    } else {
      var t = this.storyIndex % 2;
      0 == t && this.resetPosition();
      var e = this.iconSprites[t];
      e.node.getComponent(cc.Animation).play("story_slide");
      AudioMgr.playEffect(this.soundEffect);
      AssetMgr.loadIconTexture(e, "story/" + this.iconList[this.storyIndex]);
      this.storyIndex++;
      this.interval = .5;
    }
  },
  resetPosition() {
    for (var t = 0; t < this.iconSprites.length; t++) {
      this.iconSprites[t].node.x = 1e3;
    }
  },
  onPressed() {
    this.interval > 0 || this.playStory();
  },
  update(t) {
    this.interval > 0 && (this.interval -= t);
  },
  onClosed() {
    var t = this;
    var e = this.config;
    TaskMgr.setTask(Define.TASK_TYPE.STORY, Define.TASK_TYPE.STORY + "_" + e.index, {
      time: PlatformUtils.getRealServerTime() + e.time,
      target: e.target,
      reward: e.reward
    });
    UiMgr.openPanel("StoryTaskPanel", {
      config: this.config,
      callback() {
        Utils.getRootModel("StoryMgr").checkStory(t.checkCallback);
      }
    });
  }
});