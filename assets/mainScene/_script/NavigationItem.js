cc.Class({
  extends: cc.Component,
  dataModule: null,
  pageNode: null,
  index: null,
  isChosen: null,
  unlockTip: null,
  LanguageMgr: null,
  properties: {
    button: cc.Button,
    pagePrefab: cc.Prefab,
    focusBg: cc.Node,
    lockFlag: cc.Node,
    iconNode: cc.Node,
    nameNode: cc.Node,
    moduleName: "",
    unlockModuleName: "",
    needShowUnlockTip: false
  },
  onLoad() {
    this.dataModule = Utils.getRootModel(this.moduleName);
    Utils.isStringNull(this.unlockModuleName) || GlobalEvent.on(this.unlockModuleName + "_UNLOCK", this.onModuleUnlock, this);
    this.isChosen = false;
    GlobalEvent.on("NAVIGATE_TO_MODULE_" + this.moduleName, this.navigateToModule, this);
    this.pagePrefab && GlobalEvent.on("MODULE_SET_LOCK" + this.pagePrefab.name, this.setModuleLocked, this);
    this.checkUnlock();
  },
  start() {},
  init(t) {
    this.index = t;
    this.LanguageMgr = Utils.getRootModel("LanguageMgr");
  },
  checkUnlock() {
    if (this.isUnlock()) {
      this.iconNode.active = true;
      this.nameNode.active = true;
      this.iconNode.color = cc.Color.WHITE;
      this.lockFlag.active = false;
      this.getComponent("SwitchMaterial").setSwitchMaterial(true);
    } else {
      this.focusBg.active = false;
      this.iconNode.active = true;
      this.iconNode.color = cc.color(100, 100, 100);
      this.nameNode.active = true;
      this.lockFlag.active = true;
      this.getComponent("SwitchMaterial").setSwitchMaterial(false);
    }
  },
  isUnlock() {
    return  !!Utils.isStringNull(this.unlockModuleName) || ModuleUnlockMgr.isModuleUnlock(this.unlockModuleName);
  },
  isLocked() {
    this.lockCallback && this.lockCallback();
    return this._isLocked;
  },
  setLocked(t, e) {
    this._isLocked = t;
    this.lockCallback = e;
  },
  loadPage() {
    this.pageNode = cc.instantiate(this.pagePrefab);
  },
  onChosen() {
    this.button.interactable = false;
    this.focusBg.active = true;
    this.isChosen = true;
  },
  onUnchosen() {
    this.isChosen = false;
    this.button.interactable = true;
    this.focusBg.active = false;
  },
  onPressedItem() {
    if (this.pagePrefab) {
      this.navigateToModule();
    } else {
      Utils.showTip("功能暂未开放，敬请期待");
    }
  },
  navigateToModule(t, e) {
    this.isChosen || this.checkOtherModuleLock(t, e);
  },
  setModuleLocked(t, e) {
    if (t) {
      this.setLocked(t, e);
    } else {
      this.setLocked(t);
    }
  },
  checkOtherModuleLock(t, e) {
    var i = this;
    var o = new cc.Event.EventCustom("CHECK_OTHER_MODULE_IS_LOCKED", true);
    o.setUserData({
      item: this,
      callback() {
        i._navigateToModule(t, e);
      }
    });
    this.node.dispatchEvent(o);
  },
  _navigateToModule(t, e) {
    console.log("isChosen:"+this.isChosen);
    console.log("isUnlock:"+this.isUnlock());
    if (!this.isChosen) {
      if (this.isUnlock()) {
        this.pageNode || this.loadPage();
        var i = new cc.Event.EventCustom("ON_NAVIGATE_TO_MODULE", true);
        i.setUserData({
          item: this,
          callback: t
        });
        this.node.dispatchEvent(i);
        e || AudioMgr.playEffect("ui_main_switch");
        this.onNavigated();
      } else {
        Utils.showTip(ModuleUnlockMgr.getUnlockTip(this.unlockModuleName));
      }
    }
  },
  onNavigated() {
    if (this.unlockTip) {
      this.unlockTip.destroy();
      this.unlockTip = null;
      this.dataModule && this.dataModule.onModulePanelOpened();
    }
  },
  onModuleUnlock() {
    this.checkUnlock();
    this.checkShowUnlockTip();
  },
  checkShowUnlockTip() {
    this.needShowUnlockTip && this.showUnlockTip();
  },
  showUnlockTip() {
    var t = this;
    AssetMgr.loadPrefab(Define.BUNDLE.MAIN_SCENE, "prefabs/UnlockTip", function (e, i) {
      t.unlockTip = cc.instantiate(i);
      t.unlockTip.parent = t.node;
      t.unlockTip.x = 0;
      t.unlockTip.y = 50;
    });
  },
  onDestroy() {
    if (this.pageNode && cc.isValid(this.pageNode)) {
      this.pageNode.destroy();
      this.pageNode = null;
    }
    GlobalEvent.targetOff(this);
  }
});