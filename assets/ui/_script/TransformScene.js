cc.Class({
  extends: cc.Component,
  sceneLoaded: null,
  isLoading: null,
  sceneName: null,
  loadCallback: null,
  finishCallback: null,
  totalTaskCount: null,
  finishTaskCount: null,
  loadingType: null,
  properties: {
    animation: cc.Animation,
    inAnim: "",
    outAnim: ""
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    this.node.zIndex = Define.UI_MAX_ZINDEX;
    this.animation.on(cc.Animation.EventType.FINISHED, this.onAnimFinished, this);
  },
  init(t) {
    this.sceneLoaded = false;
    this.isLoading = false;
    this.totalTaskCount = 2;
    this.finishTaskCount = 0;
    this.sceneName = t.sceneName;
    this.loadCallback = t.loadCallback;
    this.finishCallback = t.finishCallback;
    this.loadingType = t.loadingType;
    if (t.delayTime && t.delayTime > 0) {
      this.scheduleOnce(this.transformIn, t.delayTime);
    } else {
      this.transformIn();
    }
  },
  transformIn() {
    this.animation.play(this.inAnim);
  },
  onAnimFinished(t, e) {
    switch (e.name) {
      case this.inAnim:
        this.loadScene();
        break;
      case this.outAnim:
        this.onFinished();
    }
  },
  loadScene() {
    var t = this;
    this.isLoading = true;
    GlobalEvent.on("SCENE_READY", this.onSceneReady, this);
    GlobalEvent.emit("READY_TO_TRANSFORM_SCENE", this.sceneName);
    cc.director.loadScene(this.sceneName, function () {
      t.onSceneLoaded();
    });
  },
  onSceneReady() {
    this.finishTaskCount++;
    this.checkTransformOver();
  },
  onSceneLoaded() {
    this.finishTaskCount++;
    this.loadCallback && this.loadCallback();
    this.sceneLoaded = true;
  },
  checkTransformOver() {
    this.finishTaskCount >= this.totalTaskCount && this.transformOut();
  },
  transformOut() {
    this.isLoading = false;
    this.animation.play(this.outAnim);
  },
  onFinished() {
    this.finishCallback && this.finishCallback();
    GlobalEvent.emit("SCENE_OPENED_" + this.sceneName);
    this.removeSelf();
  },
  removeSelf() {
    GlobalEvent.targetOff(this);
    cc.game.removePersistRootNode(this.node);
    this.node.destroy();
  }
});