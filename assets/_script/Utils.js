cc.Class({
  extends: cc.Component,
  _pool_list: null,
  prefabList: null,
  poolMinSize: null,
  preloadCheckCd: null,
  properties: {
    useCache: true,
    bundleName: "",
    prefabPath: ""
  },
  onLoad() {
    this._pool_list = {};
    this._obj_count = 0;
    this.prefabList = {};
    this.poolMinSize = {};
    this.preloadCheckCd = .1;
  },
  loadPrefab(t, e) {
    AssetMgr.loadPrefab(this.bundleName, this.prefabPath + t, e);
  },
  getObj(t, e) {
    if (this.useCache) {
      this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
      var i = this._pool_list[t].get();
      if (i) {
        e && e(i);
      } else {
        if (this.prefabList[t]) {
          var n = cc.instantiate(this.prefabList[t]);
          e && e(n);
          return n;
        }
        this.loadPrefab(t, function (i, n) {
          if (i) {
            console.error(i);
          } else {
            this.prefabList[t] = n;
            var r = cc.instantiate(n);
            e && e(r);
          }
        }.bind(this));
      }
    } else {
      this.loadPrefab(t, function (t, i) {
        if (t) {
          console.error(t);
        } else {
          var n = cc.instantiate(i);
          e && e(n);
        }
      }.bind(this));
    }
    this._obj_count++;
  },
  putObj(t, e) {
    if (e) {
      if (this.useCache) {
        this._putObj(t, e);
      } else {
        e.destroy();
      }
      this._obj_count--;
    }
  },
  _putObj(t, e) {
    this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
    this._pool_list[t].put(e);
  },
  preloadObj(t) {
    if (this.prefabList[t]) {
      var e = cc.instantiate(this.prefabList[t]);
      this._putObj(t, e);
    } else {
      this.loadPrefab(t, function (e, i) {
        if (e) {
          console.error(e);
        } else {
          this.prefabList[t] = i;
          var n = cc.instantiate(i);
          this._putObj(t, n);
        }
      }.bind(this));
    }
  },
  update(t) {
    if (this.preloadCheckCd > 0) {
      this.preloadCheckCd -= t;
      if (this.preloadCheckCd <= 0) {
        this.checkPreloadPool(), this.preloadCheckCd += .1;
      }
    }
  },
  checkPreloadPool() {
    for (var t in this.poolMinSize) {
      if (Object.prototype.hasOwnProperty.call(this.poolMinSize, t)) {
        var e = this.poolMinSize[t];
        this._pool_list[t] || (this._pool_list[t] = new cc.NodePool());
        this._pool_list[t].size() < e && this.preloadObj(t);
      }
    }
  },
  setPoolMinSize(t) {
    undefined === t && (t = {});
    this.poolMinSize = t;
  },
  isEmpty() {
    return 0 == this._obj_count;
  },
  clearPool() {
    for (var t in this._pool_list) {
      this._pool_list.hasOwnProperty(t) && this._pool_list[t].clear();
    }
    this._pool_list = {};
    this.prefabList = {};
    this.poolMinSize = {};
  },
  onDestroy() {
    this.clearPool();
  }
});
var i;
var n = [[7, 3, 1, 2, 6, 0, 5, 4], [4, 7, 3, 2, 5, 0, 1, 6], [3, 2, 1, 6, 0, 7, 5, 4], [7, 2, 1, 0, 5, 3, 4, 6], [4, 2, 5, 0, 1, 7, 3, 6], [1, 5, 7, 2, 0, 4, 3, 6], [1, 3, 0, 2, 7, 6, 4, 5], [3, 7, 0, 2, 5, 6, 1, 4], [1, 5, 3, 0, 6, 7, 2, 4], [2, 3, 4, 6, 5, 1, 7, 0]];
if ("undefined" != typeof cc) {
  console.print = cc.log;
} else {
  console.print = console.log;
}
var $z1base64ex = require("base64ex");
var $z1jszip = require("jszip");
(i = {
  replaceAPI() {
    var e = cc.Node.EventType;
    var i = require("Contact");
    var n = i.CollisionType;
    // 修复1：修正 onNodeGroupChanged 逻辑（添加 cc.isValid 校验）
    cc.director.getCollisionManager().onNodeGroupChanged = function (t) {
      if (!cc.isValid(t)) return; // 新增：空值校验
      var e = t.getComponents(cc.Collider);
      var i = 0;
      for (var n = e.length; i < n; i++) {
        var r = e[i];
        if (cc.isValid(r) && !(cc.PhysicsCollider && r instanceof cc.PhysicsCollider)) { // 新增：碰撞体有效性校验
          this.removeCollider(r);
          this.addCollider(r);
        }
      }
    };
    // 修复2：修正 addCollider 逻辑（添加 cc.isValid 校验）
    cc.director.getCollisionManager().addCollider = function (t) {
      if (!cc.isValid(t) || !cc.isValid(t.node)) return; // 新增：空值校验
      var i = this._colliders;
      if (-1 === this._findIndex(t)) {
        var n = i.length;
        t.__collider_index = n;
        t.__deleted = false;
        t.__just_add = true;
        i.push(t);
        this.initCollider(t);
      }
      t.node.on(e.GROUP_CHANGED, this.onNodeGroupChanged, this);
    };
    // 修复3：修正 removeCollider 逻辑（添加 cc.isValid 校验）
    cc.director.getCollisionManager().removeCollider = function (t) {
      if (!cc.isValid(t) || !cc.isValid(t.node)) return; // 新增：空值校验
      var i = this._colliders;
      var n = this._findIndex(t);
      if (n >= 0) {
        var r = i[i.length - 1];
        if (cc.isValid(r)) { // 新增：最后一个碰撞体有效性校验
          r.__collider_index = n;
          i[n] = r;
        }
        i.splice(-1);
        t.node.off(e.GROUP_CHANGED, this.onNodeGroupChanged, this);
        t.__deleted = true;
        t.__just_add = false;
        t.__collider_index = -1;
      } else {
        cc.errorID(6600);
      }
    };
    // 修复4：核心修复 update 方法（解决变量p未定义 + 逻辑顺序错误）
    cc.director.getCollisionManager().update = function () {
      if (this.enabled) {
        var t;
        var e;
        var r = this._colliders;
        var o = this._contacts;
        t = 0;
        for (e = r.length; t < e; t++) {
          var a = r[t];
          if (cc.isValid(a) && a.__just_add) { // 新增：碰撞体有效性校验
            for (var s = 0; s < e; s++) {
              var c = r[s];
              if (cc.isValid(c) && this.shouldCollide(a, c)) { // 新增：碰撞体有效性校验
                var u = new i(a, c);
                o.push(u);
              }
            }
            a.__just_add = false;
          }
          cc.isValid(a) && this.updateCollider(a); // 新增：碰撞体有效性校验
        }
        var l = [];
        this._backup_contacts || (this._backup_contacts = []);
        var h = this._backup_contacts;
        h.length = 0;
        t = 0;
        for (e = o.length; t < e; t++) {
          var d = o[t];
          var f = d.collider1;
          var g = d.collider2;
          // 修复：先定义p变量，再使用
          var p = n.None;
          if (cc.isValid(f) && cc.isValid(g)) { // 新增：双碰撞体有效性校验
            p = d.updateState();
          }
          // 修复：逻辑顺序错误（先判断状态，再处理删除）
          if (f.__deleted || g.__deleted) {
            if (p !== n.None && d.touching) { // 修复：判断p !== None
              l.push([n.CollisionExit, d]);
            }
          } else {
            h.push(d);
            if (p !== n.None) {
              l.push([p, d]);
            }
          }
        }
        // 修复：备份逻辑错误
        this._backup_contacts = this._contacts;
        this._contacts = h;
        // 清空旧备份
        this._backup_contacts.length = 0;
        t = 0;
        for (e = l.length; t < e; t++) {
          var m = l[t];
          this._doCollide(m[0], m[1]);
        }
        this.drawColliders();
      }
    };
    // 修复5：修正 _findIndex 逻辑（添加 cc.isValid 校验）
    cc.director.getCollisionManager()._findIndex = function (t) {
      if (!cc.isValid(t)) return -1; // 新增：空值校验
      var e = this._colliders;
      var i = t.__collider_index;
      null == i && (i = e.indexOf(t));
      return i;
    };
  },
  random(t, e) {
    switch (arguments.length) {
      case 1:
        if (0 == t) {
          return 0;
        }
        var i = Math.random();
        return parseInt(i * t + 1, 10);
      case 2:
        return parseInt(Math.random() * (e - t + 1) + t, 10);
      default:
        return 0;
    }
  },
  randomPickArrayMulti(t, e) {
    var i = t.length;
    e > i && (e = i);
    var n = [];
    if (0 == i) {
      return n;
    }
    for (var r = 0; r < e; r++) {
      var o = this.random(0, i - 1);
      n.push(t[o]);
      this.swap(t, o, i - 1);
      i -= 1;
    }
    return n;
  },
  swap(t, e, i) {
    var n = t[e];
    t[e] = t[i];
    t[i] = n;
  },
  trim(t) {
    if (t) {
      return t.replace(/(^\s*)|(\s*$)/g, "");
    } else {
      return "";
    }
  },
  mergeTable(t, e) {
    if (!e) {
      return t;
    }
    for (var i in e) {
      if (e.hasOwnProperty(i)) {
        var n = e[i];
        if (t[i]) {
          t[i] += n;
        } else {
          t[i] = n;
        }
      }
    }
    return t;
  },
  deepCoverMergeTable(t, e) {
    if (!t || !e) {
      return t;
    }
    for (var i in e) {
      var n = e[i];
      if (null != n) {
        if ("object" == typeof n) {
          if ("object" != typeof t[i]) {
            if (Array.isArray(n)) {
              t[i] = [];
            } else {
              t[i] = {};
            }
          }
          this.deepCoverMergeTable(t[i], n);
        } else {
          t[i] = n;
        }
      }
    }
    return t;
  },
  getRootModel(t, e) {
    e = e || t;
    var i = cc.find(t);
    if (i) {
      return i.getComponent(e);
    }
  },
  getAppName(t, e) {
    e = e || 5;
    if (t.length <= e) {
      return t;
    }
    var i = "";
    for (var n = 0; n < e - 1; n++) {
      i += t[n];
    }
    return i + "...";
  },
  parseFloatParams(t, e) {
    undefined === e && (e = 0);
    if ("string" == typeof t && (t = parseFloat(t), isNaN(t))) {
      return e;
    } else {
      return t;
    }
  },
  parseIntParams(t, e) {
    undefined === e && (e = 0);
    if ("string" == typeof t && (t = parseInt(t), isNaN(t))) {
      return e;
    } else {
      return t;
    }
  },
  isInteger(t) {
    return Number.isInteger(t);
  },
  clamp(t, e, i) {
    t = Math.min(t, i);
    return Math.max(t, e);
  },
  fastRemoveAt(t, e) {
    e >= t.length || t.splice(e, 1);
  },
  fastRemove(t, e) {
    var i = t.indexOf(e);
    i >= 0 && this.fastRemoveAt(t, i);
  },
  isInArray(t, e) {
    return t.indexOf(e) >= 0;
  },
  calcRadian(t, e) {
    var i = e.x - t.x;
    var n = e.y - t.y;
    if (0 == n) {
      if (i >= 0) {
        return 0;
      } else {
        return Math.PI;
      }
    } else {
      return Math.atan2(n, i);
    }
  },
  calcAngle(t, e) {
    return this.calcRadian(t, e) * cc.macro.DEG;
  },
  getRadianByAngle(t) {
    return t / cc.macro.DEG;
  },
  getAngleByRadian(t) {
    return t * cc.macro.DEG;
  },
  getVelocityByAngle(t, e) {
    var i = this.getRadianByAngle(t);
    return this.getVelocityByRadian(i, e);
  },
  getSpeedByAngle(t, e) {
    var i = this.getRadianByAngle(t);
    return this.getSpeedByRadian(i, e);
  },
  getSpeedByRadian(t, e) {
    return {
      speedX: e * Math.cos(t),
      speedY: e * Math.sin(t)
    };
  },
  getSpeedByPosition(t, e, i) {
    var n = i.sub(e).normalize();
    return {
      speedX: t * n.x,
      speedY: t * n.y
    };
  },
  getDistancePow(t, e) {
    var i = (e = e || cc.v2(0, 0)).x - t.x;
    var n = e.y - t.y;
    return Math.pow(i, 2) + Math.pow(n, 2);
  },
  getDistance(t, e) {
    return Math.sqrt(this.getDistancePow(t, e));
  },
  isInRange(t, e, i) {
    var n = e.x - t.x;
    var r = e.y - t.y;
    return Math.pow(n, 2) + Math.pow(r, 2) <= i * i;
  },
  intersectCircleCircle(t, e) {
    return cc.Intersection.circleCircle(t, e);
  },
  intersectPointCircle(t, e) {
    return this.getDistancePow(t, e.position) <= e.radius * e.radius;
  },
  intersectPointPolygon(t, e) {
    return cc.Intersection.pointInPolygon(t, e);
  },
  intersectRectCircle(t, e) {
    var i = [];
    i[0] = cc.v2(t.x, t.y);
    i[1] = cc.v2(t.x, t.yMax);
    i[2] = cc.v2(t.xMax, t.yMax);
    i[3] = cc.v2(t.xMax, t.y);
    return cc.Intersection.polygonCircle(i, e);
  },
  intersectPointRect(t, e) {
    var i = [];
    i[0] = cc.v2(e.x, e.y);
    i[1] = cc.v2(e.x, e.yMax);
    i[2] = cc.v2(e.xMax, e.yMax);
    i[3] = cc.v2(e.xMax, e.y);
    return cc.Intersection.pointInPolygon(t, i);
  },
  intersectPolygonCircle(t, e) {
    return cc.Intersection.polygonCircle(t, e);
  },
  intersectLineCircle(t, e, i) {
    return cc.Intersection.pointLineDistance(e.position, t[0], t[1], i) <= e.radius;
  },
  intersectLineRect(t, e) {
    return cc.Intersection.lineRect(t[0], t[1], e);
  },
  intersectLinePolygon(t, e) {
    return cc.Intersection.linePolygon(t[0], t[1], e);
  }
}).intersectPointCircle = function (t, e) {
  return this.getDistancePow(t, e.position) <= e.radius * e.radius;
};
i.encodeNumber = function (t) {
  if (null == t || null == t || t < 0) {
    return t;
  }
  var e = this.random(1, 5);
  var i = this.random(1, 9);
  t *= e;
  t += i;
  t *= 10;
  t += e;
  return (t *= 10) + i;
};
i.decodeNumber = function (t) {
  if (null == t || null == t || t < 100) {
    return 0;
  }
  var e = t % 10;
  t /= 10;
  var i = (t = Math.floor(t)) % 10;
  t /= 10;
  t = Math.floor(t);
  if (t -= e) {
    return t /= i, Math.floor(t);
  } else {
    return 0;
  }
};
i.getTimerStr = function (t) {
  if (t > 3600) {
    var e = Math.floor(t / 3600);
    t %= 3600;
    String(e).length < 2 && (e = "0" + e);
    return e + ":" + this.getTimerStr(t);
  }
  var i = Math.floor(t / 60);
  var n = t % 60;
  String(i).length < 2 && (i = "0" + i);
  String(n).length < 2 && (n = "0" + n);
  return i + ":" + n;
};
i.getDateOffset = function (t, e) {
  var i = this.getTimeDateByStr(t);
  return (this.getTimeDateByStr(e) - i) / 86400 / 1e3;
};
i.getDateByOffset = function (t, e) {
  return new Date(t.getTime() + 864e5 * e);
};
i.getTimeDateByStr = function (t) {
  var e = Math.floor(t / 1e4);
  var i = Math.floor(t % 1e4 / 100);
  var n = Math.floor(t % 100);
  return new Date(e + "-" + i + "-" + n);
};
i.getDateNumber = function (t) {
  t || (t = new Date());
  return 1e4 * t.getFullYear() + 100 * (t.getMonth() + 1) + t.getDate();
};
i.getDateStr = function (t, e) {
  var i;
  e || (e = "");
  var n = (i = t ? new Date(t) : new Date()).getFullYear();
  var r = i.getMonth() + 1;
  var o = i.getDate();
  String(r).length < 2 && (r = "0" + r);
  String(o).length < 2 && (o = "0" + o);
  return "" + n + e + r + e + o;
};
i.getAdvanceTimerStr = function (t, e) {
  var i = "day";
  var n = "h";
  var r = "h";
  var o = "m";
  var a = "m";
  var s = "s";
  if (LanguageMgr) {
    i = LanguageMgr.getLocalizedString("time_day");
    n = LanguageMgr.getLocalizedString("time_hour");
    r = LanguageMgr.getLocalizedString("time_h");
    o = LanguageMgr.getLocalizedString("time_minute");
    a = LanguageMgr.getLocalizedString("time_min");
    s = LanguageMgr.getLocalizedString("time_second");
  }
  if (t > 86400) {
    var c = Math.floor(t / 3600);
    var u = Math.floor(c / 24);
    var l = c % 24;
    if (!l && e) {
      return u + i;
    } else {
      return u + i + " " + l + n;
    }
  }
  if (t > 3600) {
    var h = Math.floor(t / 3600);
    t %= 3600;
    var d = Math.floor(t / 60);
    if (!d && e) {
      return h + r;
    } else {
      return h + n + " " + d + o;
    }
  }
  if (t > 60) {
    var f = Math.floor(t / 60);
    var g = t % 60;
    String(f).length < 2 && (f = "0" + f);
    if (!g && e) {
      return f + a;
    } else {
      return String(g).length < 2 && (g = "0" + g), f + o + " " + g + s;
    }
  }
  return t + s;
};
i.getTimeToYearMonthDay = function () {};
i.isBetweenHours = function (t, e) {
  if (t == e) {
    return false;
  }
  var i = new Date();
  var n = Math.floor(Date.parse(i) / 1e3);
  i.setHours(t);
  var r = Math.floor(Date.parse(i) / 1e3);
  if (24 == e) {
    i.setHours(23, 59, 59);
  } else {
    i.setHours(e);
  }
  var o = Math.floor(Date.parse(i) / 1e3);
  return n >= r && n <= o;
};
i.getDateStartTime = function (t) {
  var e = new Date(1e3 * t);
  e.setHours(0);
  e.setMinutes(0);
  e.setSeconds(0);
  return Math.floor(Date.parse(e) / 1e3);
};
i.addItemToItemList = function (t, e) {
  for (var i = 0; i < t.length; i++) {
    var n = t[i];
    if (n.id === e.id && n.params === e.params) {
      return void (n.quantity += e.quantity);
    }
  }
  t.push(e);
};
i.getRightDir = function () {
  return cc.v2(1, 0);
};
i.getLeftDir = function () {
  return cc.v2(-1, 0);
};
i.loadSceneWithTransform = function (t, e, i, n) {
  var r = cc.director.getScene();
  AssetMgr.loadPrefab(Define.BUNDLE.UI, "prefabs/TransformScene", function (o, a) {
    var s = cc.instantiate(a);
    s.parent = r;
    s.getComponent("TransformScene").init({
      sceneName: t,
      loadingType: e,
      loadCallback: i,
      finishCallback: n
    });
  });
};
i.loadWithBlackMask = function (t) {
  var e = cc.director.getScene();
  AssetMgr.loadPrefab(Define.BUNDLE.UI, "prefabs/LoadWithBlackMask", function (i, n) {
    var r = cc.instantiate(n);
    r.parent = e;
    r.getComponent("LoadWithBlackMask").init(t);
  });
};
i.getTimestamp = function () {
  return new Date().getTime();
};
i.getUnixTimestamp = function () {
  var t = Date.parse(new Date());
  t /= 1e3;
  return Math.floor(t);
};
i.transFixedNum = function (t, e) {
  var i = t.toString();
  var n = e - i.length;
  for (var r = 0; r < n; r++) {
    i = "0" + i;
  }
  return i;
};
i.getTimeStr1 = function (t) {
  t = Math.floor(t);
  return Math.floor(t / 60) + "'" + t % 60;
};
i.isArrayEqual = function (t, e) {
  if (!t && !e) {
    return true;
  }
  if (!t || !e) {
    return false;
  }
  if (t === e) {
    return true;
  }
  if (t.length !== e.length) {
    return false;
  }
  for (var i in t) {
    if (t[i] !== e[i]) {
      return false;
    }
  }
  return true;
};
i.getNumStrWithUnit = function (t, e, i) {
  if (Math.abs(t) < (i || 1e4)) {
    return t.toString();
  }
  var n = false;
  if (t < 0) {
    n = true;
    t = -t;
  }
  e = e || 1;
  var r = Math.round(t).toString().length;
  var o = r % 3;
  0 === o && (o = 3);
  var a = Math.round((r - o) / 3);
  var s = ["K", "M", "B", "T", "AA", "BB", "CC", "DD", "EE", "FF"][a - 1];
  var c = (t / Math.pow(10, 3 * a)).toFixed(e);
  var u = Math.floor(c);
  var l = "";
  l = c == u ? u.toString() : c.toString();
  n && (l = "-" + l);
  return l + s;
};
i.showTip = function (t) {
  this.isStringNull(t) || UiTipMgr.showTip(t);
};
i.showLocalizedTip = function (t, e) {
  var i = LanguageMgr.getLocalizedString(t, e);
  return this.showTip(i);
};
i.getLocalizedString = function (t, e, i) {
  return LanguageMgr.getLocalizedString(t, e, i);
};
i.hasLocalizedString = function (t, e) {
  undefined === e && (e = Define.LANGUAGE_GROUP.NORMAL);
  return LanguageMgr.hasLocalizedString(t, e);
};
i.getStrRealLength = function (t) {
  var e = 0;
  var i = t.length;
  var n = -1;
  for (var r = 0; r < i; r++) {
    e += (n = t.charCodeAt(r)) >= 0 && n <= 128 ? 1 : 2;
  }
  return e;
};
i.isEmptyObject = function (t) {
  return Object.getOwnPropertyNames(t).length <= 0;
};
i.isNull = function (t) {
  return null == t || null == t;
};
i.isStringNull = function (t) {
  return !t || "" === t;
};
i.getConfigValue = function (t, e) {
  if (this.isNull(t)) {
    return e;
  } else {
    return t;
  }
};
i.loadTextureByUrl = function (t, e, i) {
  cc.loader.load(e, function (n, r) {
    if (n) {
      console.error("加载url图片失败", e, n);
    } else {
      t.spriteFrame = new cc.SpriteFrame(r);
      i && i();
    }
  });
};
i.adjustNodeScale = function (t, e, i) {
  var n = 1;
  t.width > e && (n = e / t.width);
  t.height > i && (n = Math.min(n, i / t.height));
  t.scale = n;
};
i.transformNodeParent = function (t, e) {
  if (t.parent != e) {
    var i = t.convertToWorldSpaceAR(cc.v2(0, 0));
    t.parent = e;
    t.position = e.convertToNodeSpaceAR(i);
  }
};
i.setBtnSpriteGray = function (t, e) {
  if (e) {
    t.node.color = cc.Color.GRAY;
    t.setMaterial(0, cc.Material.getBuiltinMaterial("2d-gray-sprite"));
  } else {
    t.node.color = cc.Color.WHITE;
    t.setMaterial(0, cc.Material.getBuiltinMaterial("2d-sprite"));
  }
};
i.showStarList = function (t, e) {
  if (e <= 0) {
    for (var i = 0; i < t.length; i++) {
      t[i].active = false;
    }
  } else {
    var n = e % 5;
    var r = 0;
    e > 5 && (r = Math.floor((e - 1) / 5));
    0 == n && (n = 5);
    for (var o = 0; o < n; o++) {
      var a = t[o];
      a.active = true;
      a.color = Define.SKIN_STAR_COLOR[r];
    }
    for (var s = n; s < t.length; s++) {
      t[s].active = false;
    }
  }
};
i.getRandomListByCount = function (t, e) {
  if (t.length <= e) {
    return t;
  }
  var i = [];
  for (var n = 0; n < e; n++) {
    var r = this.random(0, t.length - 1);
    i.push(t[r]);
    t.splice(r, 1);
  }
  return i;
};
i.newRandomObj = function (t) {
  return {
    seed: t
  };
};
i.getCloneArray = function (t) {
  var e = [];
  for (var i = 0; i < t.length; i++) {
    e[i] = t[i];
  }
  return e;
};
i.getCloneTable = function (t) {
  var e = {};
  for (var i in t) {
    t.hasOwnProperty(i) && (e[i] = t[i]);
  }
  return e;
};
i.getCloneValue = function (t) {
  if ("object" == typeof t) {
    if (Array.isArray(t)) {
      return this.getCloneArray(t);
    } else {
      return this.getCloneTable(t);
    }
  } else {
    return t;
  }
};
i.getRandomListWithWeight = function (t, e, i) {
  i || (i = function i(t, e) {
    return t[e];
  });
  if (t.length <= e) {
    return t;
  }
  var n = [];
  for (var r = 0; r < e; r++) {
    var o = this.getRandomIndexByWeight(t);
    n.push(i(t, o));
    t.splice(o, 1);
  }
  return n;
};
i.getRandomIndexByWeight = function (t) {
  if (t.length <= 1) {
    return 0;
  }
  var e = 0;
  for (var i = 0; i < t.length; i++) {
    e += t[i].weight;
  }
  var n = this.random(1, e);
  for (var r = 0; r < t.length; r++) {
    if ((n -= t[r].weight) <= 0) {
      return r;
    }
  }
  return 0;
};
i.getRandomIndexByExistWeight = function (t) {
  var e = t.length;
  if (0 == e) {
    return -1;
  }
  if (1 == e) {
    return 0;
  }
  var i = t[e - 1][1];
  var n = this.random(1, i);
  for (var r = 0; r < e; r++) {
    var o = t[r];
    if (Array.isArray(o)) {
      var a = o[1];
      if (!a) {
        continue;
      }
      if (n <= a) {
        return r;
      }
    }
  }
  return -2;
};
i.getRandomIndexSeedByWeight = function (t, e) {
  if (t.length <= 1) {
    return 0;
  }
  null != e && null != e || console.warn("[Utils]getRandomIndexSeedByWeight seed is not");
  var i = 0;
  for (var n = 0; n < t.length; n++) {
    i += t[n].weight;
  }
  var r = this.randomByPipeSeed({
    seed: e
  }, 1, i);
  for (var o = 0; o < t.length; o++) {
    if ((r -= t[o].weight) <= 0) {
      return o;
    }
  }
  return 0;
};
i.getRandomIndexSeedDataByWeight = function (t, e) {
  if (t.length <= 1) {
    return 0;
  }
  null != e && null != e || console.warn("[Utils]getRandomIndexSeedDataByWeight seedData is not");
  var i = 0;
  for (var n = 0; n < t.length; n++) {
    i += t[n].weight;
  }
  var r = this.randomByPipeSeed(e, 1, i);
  for (var o = 0; o < t.length; o++) {
    if ((r -= t[o].weight) <= 0) {
      return o;
    }
  }
  return 0;
};
i.log = function () {
  Define.IS_DEBUG && console.log.apply(console, arguments);
};
i.error = function () {
  Define.IS_DEBUG && console.error.apply(console, arguments);
};
i.warn = function () {
  Define.IS_DEBUG && console.warn.apply(console, arguments);
};
i.debugTrace = function (t, e) {
  cc.log(t);
  var i = arguments.callee.caller;
  var n = 0;
  e = e || 10;
  for (cc.log("***----------------------------------------  ** " + (n + 1)); i && n < e;) {
    cc.log(i.toString());
    i = i.caller;
    n++;
    cc.log("***---------------------------------------- ** " + (n + 1));
  }
};
i.parseRewardItem = function (t) {
  if (!this.isStringNull(t)) {
    var e = t.split("|");
    var i = parseInt(e[1]);
    return {
      id: e[0],
      quantity: i,
      params: e[2]
    };
  }
};
i.parseSegments = function (t) {
  var e = [];
  for (var i = 0; i < t.length; i++) {
    var n = t[i];
    n && "" != n && e.push(n.split(";"));
  }
  return e;
};
i.zipData = function (t, e) {
  var i = new $z1jszip();
  i.file("data.txt", t);
  i.generateAsync({
    type: "base64",
    compression: "DEFLATE"
  }).then(function (t) {
    e && e(t);
  });
};
i.unzipData = function (t, e) {
  new $z1jszip().loadAsync(t, {
    base64: true
  }).then(function (t) {
    t.file("data.txt").async("string").then(function (t) {
      if (i.isStringNull(t)) { // 修复：a 改为 i
        e && e({});
      } else {
        var n = JSON.parse(t);
        e && e(n);
      }
    });
  });
};
i.encodeSaveData = function (t, e) {
  var i = this.random(1, 9);
  var n = this.random(1, 9);
  var r = this._getCharByDigit(i, 80);
  var o = this._getCharByDigit(n, 80);
  var a = this._getRandomCharStr(i);
  var s = this._getRandomCharStr(n);
  var c = JSON.stringify(t);
  this.zipData(c, function (t) {
    e && e(r + o + a + t + s);
  });
};
i.decodeSaveDate = function (t, e) {
  var i = t[0];
  var n = t[1];
  var r = this._getDigitByChar(i);
  var o = this._getDigitByChar(n);
  var a = t.slice(r + 2, t.length - o);
  this.unzipData(a, e);
};
i.encodeIntNumber = function (t, e) {
  var i = this.random(2, 9);
  var n = this.random(2, 9);
  t += e;
  t += i;
  t *= 3;
  t -= n;
  return this._getCharByDigit(i, 70) + this._getCharByDigit(n, 80) + this._getRandomCharStr(i) + (t += e) + this._getRandomCharStr(n);
};
i.decodeIntNumber = function (t, e) {
  if (!t || t.length <= 2) {
    return NaN;
  }
  var i = t[0];
  var n = t[1];
  var r = this._getDigitByChar(i);
  var o = this._getDigitByChar(n);
  var a = t.slice(r + 2, t.length - o);
  if (a = parseInt(a)) {
    return a -= e, a += o, a /= 3, a -= r, a -= e, Math.floor(a);
  } else {
    return 0;
  }
};
i._getCharByDigit = function (t, e) {
  t += e;
  return String.fromCharCode(t);
};
i._getDigitByChar = function (t, e) {
  var i = t.charCodeAt();
  if (e) {
    return i - e;
  } else {
    return i % 10;
  }
};
i._getRandomCharStr = function (t) {
  var e = "";
  for (var i = 0; i < t; i++) {
    var n = this.random(1, 9);
    e += this._getCharByDigit(n, 70);
  }
  return e;
};
i._getRandomChar = function () {
  var t = this.random(0, 25);
  return this._getCharByDigit(t, 65);
};
i.encodeIntNumber1 = function (t, e) {
  var i = this.random(2, 27);
  var r = this.random(2, 27);
  var o = this.random(2, 27);
  var a = i + r + o;
  t += e;
  t *= a % 10 + 2;
  t += a;
  t *= Math.min(i, r, o);
  var s = (t -= e) % 26;
  var c = t % 10;
  var u = (t += "").length;
  var l = parseInt(t[0]);
  var h = parseInt(t[1]);
  var d = l + h;
  for (var f = 2; f < u; f++) {
    d += parseInt(t[f]);
  }
  d %= 26;
  var g = this._getCharByDigit(i, 63) + this._getCharByDigit(r, 63) + this._getCharByDigit(o, 63) + this._getCharByDigit(s, 65) + this._getCharByDigit(u, 65) + this._getCharByDigit(l, 65) + this._getCharByDigit(h, 65) + this._getCharByDigit(d, 65);
  var p = "";
  var m = n[c];
  for (var _ = 0; _ < m.length; _++) {
    p += g[m[_]];
  }
  return p + t;
};
i.decodeIntNumber1 = function (t, e, i) {
  i = i || 0;
  if (!t || t.length <= 8) {
    return i;
  }
  var r = parseInt(t[t.length - 1]);
  var o = n[r];
  var a = [];
  for (var s = 0; s < o.length; s++) {
    a[o[s]] = s;
  }
  var c = t[a[3]];
  var u = t[a[4]];
  var l = t[a[5]];
  var h = t[a[6]];
  var d = t[a[7]];
  var f = this._getDigitByChar(u, 65);
  var g = t.slice(8);
  if (g.length !== f) {
    return i;
  }
  var p = this._getDigitByChar(l, 65);
  if (p !== parseInt(g[0])) {
    return i;
  }
  var m = this._getDigitByChar(h, 65);
  if (m !== parseInt(g[1])) {
    return i;
  }
  var _ = this._getDigitByChar(d, 65);
  var v = p + m;
  for (var y = 2; y < f; y++) {
    v += parseInt(g[y]);
  }
  if (v % 26 !== _) {
    return i;
  }
  if (!(g = parseInt(g))) {
    return i;
  }
  if (g % 26 !== this._getDigitByChar(c, 65)) {
    return i;
  }
  var E = t[a[0]];
  var C = t[a[1]];
  var S = t[a[2]];
  var b = this._getDigitByChar(E, 63);
  var A = this._getDigitByChar(C, 63);
  var D = this._getDigitByChar(S, 63);
  var I = b + A + D;
  var T = I % 10 + 2;
  g += e;
  g /= Math.min(b, A, D);
  g -= I;
  g /= T;
  g -= e;
  var R = Math.round(g);
  if (Math.abs(g - R) > 1e-5) {
    return i;
  } else {
    return R;
  }
};
i.getOpenIdEncodeKey = function (t) {
  if (this.isStringNull(t)) {
    return 0;
  }
  var e = 0;
  for (var i = 0; i < t.length; i++) {
    e += t[i].charCodeAt();
  }
  return Math.floor(e / t.length);
};
i.getOpenIdSign = function (t) {
  if (!this.isStringNull(t)) {
    var e = this.getOpenIdEncodeKey(t);
    var i = this.getStrCharSum(t);
    return this.encodeIntNumber1(i, e);
  }
};
i.checkOpenIdSign = function (t, e) {
  var i = this.getOpenIdEncodeKey(t);
  var n = this.decodeIntNumber1(e, i);
  return this.getStrCharSum(t) == n;
};
i.getStrCharSum = function (t) {
  if (this.isStringNull(t)) {
    return 0;
  }
  var e = 0;
  for (var i = 0; i < t.length; i++) {
    e += t[i].charCodeAt();
  }
  return e;
};
i.randomBySeed = function (t) {
  i.isNull(t) && (t = 0); // 修复：a 改为 i
  return (22695477 * t + 1) % 4294967295;
};
i.randomByPipeSeed = function (t, e, i) {
  var n = t.seed || i.getUnixTimestamp(); // 修复：a 改为 i
  var r = this.random4game(n);
  t.seed = r;
  return parseInt(r / 233280 * (i - e + 1) + e, 10);
};
i.random4game = function (t) {
  return (9301 * t + 49297) % 233280;
};
i.r4n = function (t) {
  return (7933 * t + 49937) % 483852;
};
i.encodeString = function (t, e) {
  var i = e % 10;
  i = i || 1;
  var n = Math.floor(e / 10) % 10;
  n = n || 1;
  e = Math.floor(.5 * (i + n));
  var r = "";
  for (var o = 0; o < t.length; o++) {
    var a = t[o].charCodeAt() - e;
    r += String.fromCharCode(a);
  }
  return r;
};
i.decodeString = function (t, e) {
  var i = e % 10;
  i = i || 1;
  var n = Math.floor(e / 10) % 10;
  n = n || 1;
  e = Math.floor(.5 * (i + n));
  var r = "";
  for (var o = 0; o < t.length; o++) {
    var a = t[o].charCodeAt() + e;
    r += String.fromCharCode(a);
  }
  return r;
};
i.getSig = function (t) {
  return md5(t + SIG_KEY);
};
i.checkSig = function (t, e) {
  return this.getSig(t) == e;
};
i.stringFormat = function () {
  var t = arguments[0];
  var e = [];
  for (var i = 1; i < arguments.length; i++) {
    e.push(arguments[i]);
  }
  return this.evalString(t, {
    params: e
  });
};
i.getLocalizedStringFormat = function () {
  var t = arguments[0];
  var e = this.getLocalizedString(t);
  var i = [];
  for (var n = 1; n < arguments.length; n++) {
    i.push(arguments[n]);
  }
  return this.evalString(e, {
    params: i
  });
};
i.writeNum2Buffer = function (t, e, i, n) {
  for (var r = 0; r < i; r++) {
    var o = 255 & n;
    t[e++] = o;
    n >>= 8;
  }
  return e;
};
i.readNumFromBuffer = function (t, e, i) {
  var n = 0;
  for (var r = i - 1; r >= 0; r--) {
    n += t[e + r];
    r > 0 && (n <<= 8);
  }
  return n;
};
i.genSortIdList = function (t) {
  var e = [];
  for (var i in t) {
    e.push(i);
  }
  e.sort(function (t, e) {
    return t > e;
  });
  return e;
};
i.genId2Index = function (t) {
  var e = {};
  for (var i = 0; i < t.length; i++) {
    e[t[i]] = i;
  }
  return e;
};
i.json2base64 = function (t) {
  return $z1base64ex.encodeJson(t);
};
i.base642json = function (t) {
  return $z1base64ex.decodeJson(t);
};
i.evalString = function (t, e, i) {
  var n = function (t, n) {
    var r = this.parseIntParams(n);
    if (!e.params) {
      return t;
    }
    var o = e.params;
    if (r < 0 || r >= o.length) {
      return t;
    }
    var a = o[r];
    switch (typeof a) {
      case "string":
        return this.evalString(a, e, i);
      case "number":
        if (a % 1 < .01) {
          return parseInt(a).toString();
        } else {
          return a;
        }
      default:
        return a;
    }
  }.bind(this);
  var r = function (t, n) {
    if ("function" != typeof e.tag) {
      return t;
    }
    var r = (0, e.tag)(n);
    if (r) {
      return this.evalString(r, e, i);
    } else {
      return console.print("错误", n), t;
    }
  }.bind(this);
  var o = t;
  if (e) {
    o = o.replace(/\$\{(\d+?)\}/g, n);
    if (e.tag) {
      i && (o = i(o)), o = o.replace(/#\[(.+?)\]/g, r);
    }
  }
  return o.replace(/<br>/g, "\n");
};
i.MergerReward = function (t, e, i) {
  var n = this;
  var r = function r(_r) {
    var o = e[_r];
    var a = o.id;
    o.quantity;
    var s = o.params;
    var c = n.findArray(t, function (t) {
      return t.id === a && s === t.params;
    });
    if (c >= 0) {
      if (i) {
        i(t[c], o);
      } else {
        t[c].quantity += o.quantity;
      }
    } else {
      t.push(o);
    }
  };
  for (var o = 0; o < e.length; o++) {
    r(o);
  }
};
i.findArray = function (t, e) {
  if (!Array.isArray(t)) {
    return -1;
  }
  for (var i = 0; i < t.length; i++) {
    if (e(t[i])) {
      return i;
    }
  }
  return -1;
};
i.clamp = function (t, e, i) {
  return Math.max(t, Math.min(i, e));
};
i.toDecimal2NoZero = function (t) {
  return (Math.round(100 * t) / 100).toString();
};
i.getTodayLeftTime = function () {
  var t = this.getCurrentTime();
  return i.getDateStartTime(t) + Define.DAILY_TIME - t; // 修复：a 改为 i
};
i.getCurrentTime = function () {
  return Math.floor(Date.now() / 1e3);
};
i._genNormalDistribution = function () {
  var t;
  var e = 0;
  var i = 0;
  for (var n = 0; 0 == n || n > 1;) {
    n = (e = 2 * Math.random() - 1) * e + (i = 2 * Math.random() - 1) * i;
  }
  t = Math.sqrt(-2 * Math.log(n) / n);
  this.next_distribution = i * t;
  return e * t;
};
i.getNomralDistributionNum = function () {
  if (this.next_distribution) {
    return this.next_distribution = null, this.next_distribution;
  } else {
    return this._genNormalDistribution();
  }
};
i._HandleEdge = function (t, e, i) {
  for (var n = t; e && n < e || i && n > i;) {
    if (e && n < e) {
      n = 2 * e - n;
    } else {
      i && n > i && (n = 2 * i - n);
    }
  }
  return n;
};
i.normalDistribution = function (t, e, i, n) {
  var r = this.getNomralDistributionNum();
  var o = Math.floor(t + r * e);
  return this._HandleEdge(o, i, n);
};
var a = i;
window.Utils = a;