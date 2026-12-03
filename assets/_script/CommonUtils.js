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
var $z1PlatformUtils = require("PlatformUtils");
cc.Class({
  extends: $z1PlatformUtils,
  properties: {},
  checkPackageSign() {
    return true;
    // var t = window.location.hostname;
    // return "ws.fattoy.cn" === t || "localhost" === t || "xxscd.fattoy.cn" === t;
  },
  loadServerTime() {
    GlobalEvent.emit("ON_SERVER_TIME_LOADED");
  },
  getChannelId() {
    return "web";
  },
  getLaunchStageType() {
    return this.getLauncherParams().stage_type;
  },
  getLaunchSubGames() {
    return this.getLauncherParams().subgames;
  },
  getLaunchRedeemCode() {
    return this.getLauncherParams().redeem_code;
  },
  getLauncherParams() {
    var t;
    var e = {};
    for (var n = i(window.location.search.substring(1).split("&")); !(t = n()).done;) {
      var r = t.value.split("=");
      var o = r[0];
      var a = r[1];
      e[o] = a;
    }
    return e;
  },
  isWeb() {
    return true;
  },
  copyContentToClipboard(t, e) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(t).then(function () {
        e && e(true);
      }).catch(function () {
        e && e(false);
      });
    } else {
      var i = document.createElement("textarea");
      i.style.position = "fixed";
      i.style.opacity = 0;
      i.value = t;
      document.body.appendChild(i);
      i.select();
      document.execCommand("copy");
      document.body.removeChild(i);
      e && e(true);
    }
  },
  error() {
    cc.error.apply(cc, arguments);
  }
});