function i(t, e) {
  var i = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (i) {
    return (i = i.call(t)).next.bind(i);
  }
  if (Array.isArray(t) || (i = o(t)) || e && t && "number" == typeof t.length) {
    i && (t = i);
    var n = 0;
    return function () {
      if (n >= t.length) {
        return {
          done: true
        };
      } else {
        return {
          done: false,
          value: t[n++]
        };
      }
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function o(t, e) {
  if (t) {
    if ("string" == typeof t) {
      return n(t, e);
    }
    var i = Object.prototype.toString.call(t).slice(8, -1);
    "Object" === i && t.constructor && (i = t.constructor.name);
    if ("Map" === i || "Set" === i) {
      return Array.from(t);
    } else {
      if ("Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) {
        return n(t, e);
      } else {
        return undefined;
      }
    }
  }
}
function n(t, e) {
  (null == e || e > t.length) && (e = t.length);
  var i = 0;
  for (var o = new Array(e); i < e; i++) {
    o[i] = t[i];
  }
  return o;
}
var $z1NavigationItem = require("NavigationItem");
cc.Class({
  extends: cc.Component,
  currNavigation: null,
  isTransforming: null,
  moduleItemList: null,
  properties: {
    itemList: [$z1NavigationItem],
    defaultItem: $z1NavigationItem,
    pagePanel: cc.Node
  },
  onLoad() {
    this.isTransforming = false;
    this.moduleItemList = {};
    var t;
    for (var e = i(this.itemList); !(t = e()).done;) {
      var o = t.value;
      o.onUnchosen();
      this.moduleItemList[o.moduleName] = o;
    }
    for (var n = 0; n < this.itemList.length; n++) {
      var a = this.itemList[n];
      a.init(n);
      a.onUnchosen();
    }
    this.node.on("ON_NAVIGATE_TO_MODULE", this.onNavigateToModule, this);
    this.node.on("CHECK_OTHER_MODULE_IS_LOCKED", this.onCheckModuleLocked, this);
    GlobalEvent.emit("NAVIGATION_BAR_LOADED");
  },
  start() {
    this.defaultItem.navigateToModule(null, true);
  },
  onNavigateToModule(t) {
    var e = t.getUserData();
    this.navigateToModule(e.item, e.callback);
  },
  onCheckModuleLocked(t) {
    var e = t.getUserData();
    this.CheckModuleLocked(e.item, e.callback);
  },
  CheckModuleLocked(t, e) {
    for (var i = 0; i < this.itemList.length; i++) {
      if (this.itemList[i] != t && this.itemList[i].isLocked()) {
        return;
      }
    }
    e && e();
  },
  isModuleOpened(t) {
    return !!this.currNavigation && this.currNavigation.moduleName === t;
  },
  navigateToChallenge() {
    var t = this;
    var e = this.moduleItemList[Define.NAVIGATION_MODULE.CHALLENGE];
    e && e.navigateToModule(function () {
      t.onFirstNavigationPageReady();
    }, true);
  },
  navigateToClimbTowerChallenge() {
    var t = this;
    var e = this.moduleItemList[Define.NAVIGATION_MODULE.CHALLENGE];
    e && e.navigateToModule(function () {
      t.onFirstNavigationPageReady();
      UiMgr.openPanel("ClimbingTowerPanel");
      GlobalEvent.emit("BATTLE_BACK_CLIMBTOWER_CHALLENGE");
    }, true);
  },
  navigateToMythicDungeon() {
    this.onFirstNavigationPageReady();
    GlobalEvent.emit("BATTLE_BACK_CLIMBTOWER_CHALLENGE");
    GlobalEvent.emit("BATTLE_BACK_MYTHIC_DUNGEON");
  },
  navigateToNewYearActivityPanel() {
    this.onFirstNavigationPageReady();
    GlobalEvent.emit("BATTLE_BACK_NEW_YEAR_ACTIVITY");
  },
  onFirstNavigationPageReady() {
    GlobalEvent.emit("MAIN_SCENE_READY");
  },
  navigateToModule(t, e) {
    if (this.currNavigation !== t) {
      this.currNavigation && this.currNavigation.onUnchosen();
      this.replaceNavigatePage(this.currNavigation, t, e);
      this.currNavigation = t;
      t.onChosen();
    }
  },
  replaceNavigatePage(t, e, i) {
    var o = this;
    if (!this.isTransforming) {
      e.pageNode.stopAllActions();
      e.pageNode.parent = this.pagePanel;
      var n = e.pageNode.getComponent("NavigationPage");
      n.beforeOpen();
      if (t) {
        t.pageNode.stopAllActions();
        e.pageNode.parent = this.pagePanel;
        var a = 0;
        if (e.index > t.index) {
          e.pageNode.x = 720;
          a = -720;
        } else {
          e.pageNode.x = -720;
          a = 720;
        }
        e.pageNode.zIndex = t.pageNode.zIndex + 100;
        if (!this.isTransforming) {
          this.isTransforming = true;
          GlobalEvent.emit("SHOW_MASK_ALL");
        }
        cc.tween(e.pageNode).to(.15, {
          x: 0
        }).call(function () {
          e.pageNode.zIndex = 0;
          n.onOpened();
          o.isTransforming = false;
          GlobalEvent.emit("HIDE_MASK_ALL");
          i && i();
        }).start();
        t.pageNode.getComponent("NavigationPage").onStartClose();
        cc.tween(t.pageNode).to(.15, {
          x: a
        }).call(function () {
          t.pageNode.getComponent("NavigationPage").onClosed();
          t.pageNode.parent = null;
        }).start();
      } else {
        this.pagePanel.x = 0;
        e.pageNode.x = 0;
        n.onOpened();
      }
    }
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});