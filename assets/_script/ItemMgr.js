var $z1ObjPool = require("ObjPool");
cc.Class({
  extends: cc.Component,
  ConfigMgr: null,
  itemClassList: null,
  PlatformUtils: null,
  properties: {
    itemIconPool: $z1ObjPool
  },
  onLoad() {
    cc.game.addPersistRootNode(this.node);
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.PlatformUtils = Utils.getRootModel("PlatformUtils");
    this.itemClassList = {};
    GlobalEvent.on("ADD_GAME_ITEM", this.addItem, this);
    GlobalEvent.on("ADD_GAME_ITEMS", this.addItems, this);
    window.ItemMgr = this;
  },
  addItemClass(t, e) {
    this.itemClassList[t] = e;
  },
  getItemClass(t) {
    var e = this.getItemConfig(t);
    if (e) {
      return this.itemClassList[e.type] || this.itemClassList[Define.ITEM_TYPE.COMMON];
    }
    cc.error("getItemClass no item config", t);
  },
  getItemType(t) {
    var e = this.getItemConfig(t);
    if (e) {
      return e.type;
    }
    cc.error("getItemType no item config", t);
  },
  parseParams(t, e) {
    return e || this.getItemParams(t);
  },
  getItemIconPrefab(t, e) {
    var i = this.getItemClass(t);
    if (i) {
      return e = this.parseParams(t, e), i.getIconPrefab(t, e);
    } else {
      return "";
    }
  },
  getItemName(t, e) {
    var i = this.getItemConfig(t);
    if (!i) {
      cc.error("getItemType no item config", t);
      return "";
    }
    var n = this.getItemClass(t);
    if (!n) {
      return "";
    }
    if (n.getName) {
      e = this.parseParams(t, e);
      return n.getName(t, e);
    }
    if (!Utils.isStringNull(i.name)) {
      var r = "item_name_" + t;
      return LanguageMgr.getLocalizedString(r);
    }
  },
  getItemDesc(t, e, i) {
    if (!this.getItemConfig(t)) {
      cc.error("getItemType no item config", t);
      return "";
    }
    var n = this.getItemClass(t);
    if (!n) {
      return "";
    }
    if (n.getDesc) {
      i = this.parseParams(t, i);
      return n.getDesc(t, e, i);
    }
    var r = "item_desc_" + t;
    var o = LanguageMgr.getLocalizedString(r);
    if (Utils.isStringNull(o)) {
      return undefined;
    } else {
      return o;
    }
  },
  getItemIcon(t, e) {
    var i = this.getItemClass(t);
    if (i) {
      if (i.getIcon) {
        return e = this.parseParams(t, e), i.getIcon(t, e);
      } else {
        return undefined;
      }
    } else {
      return "icon_random";
    }
  },
  getItemQuality(t, e) {
    var i = this.getItemClass(t);
    if (i) {
      if (i.getQuality) {
        return e = this.parseParams(t, e), i.getQuality(t, e);
      } else {
        return undefined;
      }
    } else {
      return "green";
    }
  },
  getItemQualityBg(t, e) {
    var i = this.getItemClass(t);
    if (i) {
      if (i.getQuality) {
        return e = this.parseParams(t, e), i.getQualityBg(t, e);
      } else {
        return undefined;
      }
    } else {
      return this.ConfigMgr.getItemIconBg("green");
    }
  },
  getItemQuantity(t, e) {
    var i = this.getItemClass(t);
    if (i) {
      if (i.getQuantity) {
        return e = this.parseParams(t, e), i.getQuantity(t, e);
      } else {
        return undefined;
      }
    } else {
      return 1;
    }
  },
  getItemTag(t) {
    var e = this.getItemConfig(t);
    if (e) {
      return e.tag;
    }
    cc.error("getItemTag no item config", t);
  },
  getFinalItemList(t, e) {
    var i = [];
    if (!t) {
      return i;
    }
    for (var n = 0; n < t.length; n++) {
      var r = t[n];
      if (r) {
        var o = this.getFinalItem(r.id, r.quantity, r.params, e);
        for (var a = 0; a < o.length; a++) {
          i.push(o[a]);
        }
      }
    }
    return i;
  },
  getFinalItem(t, e, i, n) {
    var r = this.getItemClass(t);
    i = this.parseParams(t, i);
    return r.getFinalItem(t, e, i, n);
  },
  generateItemIcon(t, e, i) {
    var n = this.getItemIconPrefab(t.id, t.params);
    this.itemIconPool.getObj(n, function (n) {
      n.setPosition(cc.v2(0, 0));
      n.getComponent("ItemIcon").init(t, e);
      i && i(n);
    });
  },
  removeItemIcon(t, e) {
    var i = this.getItemIconPrefab(t.id, t.params);
    this.itemIconPool.putObj(i, e);
  },
  getItemParams(t) {
    var e = this.getItemConfig(t);
    if (e) {
      if (e.params) {
        return e.params;
      }
    } else {
      cc.error("getItemParams no item config", t);
    }
  },
  isSameItem(t, e) {
    if (t.id !== e.id) {
      return false;
    }
    var i = this.parseParams(t.id, t.params);
    var n = this.parseParams(e.id, e.params);
    return !!Utils.isArrayEqual(i, n);
  },
  getItemConfig(t) {
    return ConfigMgr.getItemConfig(t);
  },
  canAdd(t, e, i) {
    var n = this.getItemClass(t);
    i = this.parseParams(t, i);
    return n.canAdd(t, e, i);
  },
  addItem(t, e, i, n) {
    var r = this.getItemClass(t);
    if (!r) {
      return [];
    }
    i = this.parseParams(t, i);
    var o = r.canAdd(t, e, i);
    if (o) {
      return r.onAdd(t, o, i, n);
    } else {
      return [];
    }
  },
  addItems(t, e) {
    var i = [];
    if (!t) {
      return i;
    }
    e = e || Utils.newRandomObj(this.PlatformUtils.getRealServerTime());
    for (var n = 0; n < t.length; n++) {
      var r = t[n];
      var o = this.addItem(r.id, r.quantity, r.params, e);
      for (var a = 0; a < o.length; a++) {
        this.mergeItemToList(o[a], i);
      }
    }
    return i;
  },
  mergeItemToList(t, e) {
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (this.isSameItem(t, n)) {
        return void (n.quantity += t.quantity);
      }
    }
    e.push(t);
  },
  commonDeductFailed(t) {
    UiTipMgr.showTip(t);
  },
  canDeductItem(t, e) {
    var i = t.id;
    var n = this.getItemClass(i);
    var r = this.parseParams(i, t.params);
    return !!n.canDeduct(i, t.quantity, r) || (e && e.fail && e.fail(this.getNotEnoughStr(i, r)), false);
  },
  canDeductItems(t, e) {
    if (!t) {
      e && e.success && e.success();
      return true;
    }
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      var r = n.id;
      var o = this.getItemClass(r);
      var a = this.parseParams(r, n.params);
      if (!o.canDeduct(r, n.quantity, a)) {
        e && e.fail && e.fail(r, a);
        return false;
      }
    }
    e && e.success && e.success();
    return true;
  },
  getNotEnoughStr(t, e) {
    var i = LanguageMgr.getLocalizedString("tip_item_not_enough");
    return this.getItemName(t, e) + i;
  },
  deductItem(t, e, i, n) {
    var r = this.getItemClass(t);
    e = Math.abs(e);
    i = this.parseParams(t, i);
    return !!r.canDeduct(t, e, i) && r.onDeduct(t, e, i, n);
  },
  deductItems(t, e, i) {
    if (!t) {
      e && e.success && e.success();
      return true;
    }
    var n = [];
    for (var r = 0; r < t.length; r++) {
      var o = t[r];
      if (!this.deductItem(o.id, o.quantity, o.params, i)) {
        this.addItems(n);
        e && e.fail && e.fail(this.getNotEnoughStr(o.id, o.params));
        return false;
      }
      n.push(o);
    }
    e && e.success && e.success();
    return true;
  },
  showItemLackTip(t, e) {
    UiTipMgr.showTip(this.getNotEnoughStr(t, e));
  },
  onDestroy() {
    GlobalEvent.targetOff(this);
  }
});