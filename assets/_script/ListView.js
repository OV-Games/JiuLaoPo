function i(t, e) {
  var i = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (i) {
    return (i = i.call(t)).next.bind(i);
  }
  if (Array.isArray(t) || (i = n(t)) || e && t && "number" == typeof t.length) {
    i && (t = i);
    var r = 0;
    return function () {
      if (r >= t.length) {
        return {
          done: true
        };
      } else {
        return {
          done: false,
          value: t[r++]
        };
      }
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function n(t, e) {
  if (t) {
    if ("string" == typeof t) {
      return r(t, e);
    }
    var i = Object.prototype.toString.call(t).slice(8, -1);
    "Object" === i && t.constructor && (i = t.constructor.name);
    if ("Map" === i || "Set" === i) {
      return Array.from(t);
    } else {
      if ("Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) {
        return r(t, e);
      } else {
        return undefined;
      }
    }
  }
}
function r(t, e) {
  (null == e || e > t.length) && (e = t.length);
  var i = 0;
  for (var n = new Array(e); i < e; i++) {
    n[i] = t[i];
  }
  return n;
}
cc.Class({
  extends: cc.Component,
  _items: null,
  _filledIds: null,
  horizontal: null,
  _itemHeight: null,
  _itemWidth: null,
  visibleItemCount: null,
  lastStartIndex: null,
  scrollTopNotifyed: null,
  scrollBottomNotifyed: null,
  pullDownCallback: null,
  pullUpCallback: null,
  adapter: null,
  properties: {
    itemTemplate: {
      default: null,
      type: cc.Prefab
    },
    margin: cc.rect(0, 0, 0, 0),
    spacing: cc.v2(0, 0),
    spawnCount: 2,
    column: 1,
    scrollView: {
      default: null,
      type: cc.ScrollView
    }
  },
  onLoad() {
    this._items = new cc.NodePool();
    this._filledIds = {};
    if (this.scrollView) {
      this.content = this.scrollView.content;
      this.horizontal = this.scrollView.horizontal;
      if (this.horizontal) {
        this.scrollView.vertical = false, this.content.anchorX = 0, this.content.x = this.content.parent.width * this.content.parent.anchorX;
      } else {
        this.scrollView.vertical = true, this.content.anchorY = 1, this.content.y = this.content.parent.height * this.content.parent.anchorY;
      }
    } else {
      console.error("ListView need a scrollView for showing.");
    }
    var t = this._items.get() || cc.instantiate(this.itemTemplate);
    this._items.put(t);
    this._itemHeight = t.height || 10;
    this._itemWidth = t.width || 10;
    if (this.horizontal) {
      this.visibleItemCount = Math.ceil((this.content.parent.width - this.margin.x - this.margin.width + this.spacing.x) / (this._itemWidth + this.spacing.x));
    } else {
      this.visibleItemCount = Math.ceil((this.content.parent.height - this.margin.y - this.margin.height + this.spacing.y) / (this._itemHeight + this.spacing.y));
    }
    this.adjustEvent();
  },
  start() {},
  setAdapter(t, e) {
    this.adapter = t;
    if (null != this.adapter) {
      if (null != this.itemTemplate) {
        if (this.adapter.getCount() <= 0) {
          this.removeAllItems();
        } else {
          this.notifyUpdate(e);
          this.updateView(0);
        }
      } else {
        console.error("Listview 未设置待显示的Item模板.");
      }
    } else {
      console.warn("adapter 为空.");
    }
  },
  getItemIndex(t) {
    return Math.floor(Math.abs(t / (this._itemHeight + this.spacing.y)));
  },
  getPositionInView(t) {
    var e = t.parent.convertToWorldSpaceAR(t.position);
    return this.scrollView.node.convertToNodeSpaceAR(e);
  },
  notifyUpdate(t) {
    var e = this;
    Object.keys(this._filledIds).forEach(function (t) {
      delete e._filledIds[t];
    });
    this.lastStartIndex = -1;
    var i = this.adapter.getCount();
    if (this.horizontal) {
      this.content.width = i <= 0 ? 0 : Math.ceil(this.adapter.getCount() / this.column) * (this._itemWidth + this.spacing.x) - this.spacing.x + this.margin.x + this.margin.width;
    } else {
      this.content.height = i <= 0 ? 0 : Math.ceil(this.adapter.getCount() / this.column) * (this._itemHeight + this.spacing.y) - this.spacing.y + this.margin.y + this.margin.height;
    }
    if ("bottom" == t) {
      this.scrollView.scrollToBottom();
    } else {
      this.scrollView.scrollToTop();
    }
  },
  scrollToItem(t) {
    if (this.horizontal) {
      var e = t * (this._itemWidth + this.spacing.x) / this.content.width;
      this.scrollView.scrollTo(cc.v2(e, .5));
    } else {
      var i = t * (this._itemHeight + this.spacing.y);
      var n = (this.content.height - i) / this.content.height;
      this.scrollView.scrollTo(cc.v2(.5, n));
    }
  },
  scrollToTop(t) {
    this.scrollView.scrollToTop(t ? 1 : 0);
  },
  scrollToBottom(t) {
    this.scrollView.scrollToBottom(t ? 1 : 0);
  },
  scrollToLeft(t) {
    this.scrollView.scrollToLeft(t ? 1 : 0);
  },
  scrollToRight(t) {
    this.scrollView.scrollToRight(t ? 1 : 0);
  },
  pullDown(t, e) {
    this.pullDownCallback = t.bind(e);
  },
  pullUp(t, e) {
    this.pullUpCallback = t.bind(e);
  },
  update() {
    var t = this.checkNeedUpdate();
    t >= 0 && this.updateView(t);
  },
  _layoutVertical(t, e) {
    this.content.addChild(t);
    t._tag = e;
    this._filledIds[e] = e;
    var i = e % (this.column || 1);
    var n = Math.floor(e / (this.column || 1));
    t.setPosition(this.column > 1 ? this.margin.x + .5 * t.width + (t.width + this.spacing.x) * i - .5 * this.content.width : 0, -this.margin.y - t.height * (.5 + n) - this.spacing.y * n);
  },
  _layoutHorizontal(t, e) {
    this.content.addChild(t);
    t._tag = e;
    this._filledIds[e] = e;
    var i = e % (this.column || 1);
    var n = Math.floor(e / (this.column || 1));
    t.setPosition(t.width * (.5 + n) + this.spacing.x * n + this.margin.x, this.column > 1 ? this.margin.y + .5 * t.height + (t.height + this.spacing.y) * i - .5 * this.content.height : 0);
  },
  getRecycleItems(t, e) {
    var i = this;
    var n = this.content.children;
    var r = [];
    n.forEach(function (n) {
      if (n._tag < t || n._tag > e) {
        r.push(n);
        delete i._filledIds[n._tag];
      }
    });
    return r;
  },
  removeAllItems() {
    var t = this;
    this.content.children.forEach(function (e) {
      t._items.put(e);
      delete t._filledIds[e._tag];
    });
  },
  updateView(t) {
    var e = this;
    var n = t;
    var r = (n + this.visibleItemCount + (this.spawnCount || 2)) * this.column;
    var o = this.adapter.getCount();
    if (!(n >= o)) {
      if (r >= o) {
        r = o - 1;
        if (!this.scrollBottomNotifyed) {
          this.notifyScrollToBottom(), this.scrollBottomNotifyed = true;
        }
      } else {
        this.scrollBottomNotifyed = false;
      }
      this.getRecycleItems(n - (this.spawnCount || 2), r).forEach(function (t) {
        e._items.put(t);
      });
      var a;
      for (var s = i(this.findUpdateIndex(n, r)); !(a = s()).done;) {
        var c = a.value;
        var u = "item_" + c;
        var l = this.content.getChildByName(u);
        if (l) {
          this.adapter.getView(l, c);
        } else {
          (l = this.adapter.getView(this._items.get() || cc.instantiate(this.itemTemplate), c)).name = u;
          if (this.horizontal) {
            this._layoutHorizontal(l, c);
          } else {
            this._layoutVertical(l, c);
          }
        }
      }
    }
  },
  updateItem(t) {
    var e = "item_" + t;
    var i = this.content.getChildByName(e);
    i && this.adapter.getView(i, t);
  },
  getItemByIndex(t) {
    var e = "item_" + t;
    var i = this.content.getChildByName(e);
    if (i) {
      return i.getComponent("ListItem");
    }
  },
  checkNeedUpdate() {
    if (null == this.adapter) {
      return -1;
    }
    var t = this.horizontal ? this.content.parent.width * this.content.parent.anchorX - this.content.x : this.content.y - this.content.parent.height * (1 - this.content.parent.anchorY);
    var e = Math.floor(t / (this.horizontal ? this._itemWidth + this.spacing.x : this._itemHeight + this.spacing.y));
    if (e < 0 && !this.scrollTopNotifyed) {
      return this.notifyScrollToTop(), this.scrollTopNotifyed = true, e;
    } else {
      return e > 0 && (this.scrollTopNotifyed = false), this.lastStartIndex != e ? (this.lastStartIndex = e, e) : -1;
    }
  },
  findUpdateIndex(t, e) {
    var i = [];
    for (var n = t; n <= e; n++) {
      this._filledIds.hasOwnProperty(n) || i.push(n);
    }
    return i;
  },
  notifyScrollToTop() {
    !this.adapter || this.adapter.getCount() <= 0 || this.pullDownCallback && this.pullDownCallback();
  },
  notifyScrollToBottom() {
    !this.adapter || this.adapter.getCount() <= 0 || this.pullUpCallback && this.pullUpCallback();
  },
  adjustEvent() {
    var t = this;
    this.content.on(this.isMobile() ? cc.Node.EventType.TOUCH_END : cc.Node.EventType.MOUSE_UP, function () {
      t.scrollTopNotifyed = false;
      t.scrollBottomNotifyed = false;
    }, this);
    this.content.on(this.isMobile() ? cc.Node.EventType.TOUCH_CANCEL : cc.Node.EventType.MOUSE_LEAVE, function () {
      t.scrollTopNotifyed = false;
      t.scrollBottomNotifyed = false;
    }, this);
  },
  isMobile() {
    return cc.sys.isMobile || cc.sys.platform === cc.sys.WECHAT_GAME || cc.sys.platform === cc.sys.QQ_PLAY;
  }
});