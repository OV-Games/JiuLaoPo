// _process
var i,
    n,
    r = module.exports = {};
  function o() {
    throw new Error("setTimeout has not been defined");
  }
  function a() {
    throw new Error("clearTimeout has not been defined");
  }
  function s(t) {
    if (i === setTimeout) return setTimeout(t, 0);
    if ((i === o || !i) && setTimeout) return i = setTimeout, setTimeout(t, 0);
    try {
      return i(t, 0);
    } catch (e) {
      try {
        return i.call(null, t, 0);
      } catch (e) {
        return i.call(this, t, 0);
      }
    }
  }
  function c(t) {
    if (n === clearTimeout) return clearTimeout(t);
    if ((n === a || !n) && clearTimeout) return n = clearTimeout, clearTimeout(t);
    try {
      return n(t);
    } catch (e) {
      try {
        return n.call(null, t);
      } catch (e) {
        return n.call(this, t);
      }
    }
  }
  (function () {
    try {
      i = "function" == typeof setTimeout ? setTimeout : o;
    } catch (t) {
      i = o;
    }
    try {
      n = "function" == typeof clearTimeout ? clearTimeout : a;
    } catch (t) {
      n = a;
    }
  })();
  var u,
    l = [],
    h = !1,
    d = -1;
  function f() {
    h && u && (h = !1, u.length ? l = u.concat(l) : d = -1, l.length && g());
  }
  function g() {
    if (!h) {
      var t = s(f);
      h = !0;
      for (var e = l.length; e;) {
        for (u = l, l = []; ++d < e;) u && u[d].run();
        d = -1, e = l.length;
      }
      u = null, h = !1, c(t);
    }
  }
  function p(t, e) {
    this.fun = t, this.array = e;
  }
  function m() {}
  r.nextTick = function (t) {
    var e = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
    l.push(new p(t, e)), 1 !== l.length || h || s(g);
  }, p.prototype.run = function () {
    this.fun.apply(null, this.array);
  }, r.title = "browser", r.browser = !0, r.env = {}, r.argv = [], r.version = "", r.versions = {}, r.on = m, r.addListener = m, r.once = m, r.off = m, r.removeListener = m, r.removeAllListeners = m, r.emit = m, r.prependListener = m, r.prependOnceListener = m, r.listeners = function () {
    return [];
  }, r.binding = function () {
    throw new Error("process.binding is not supported");
  }, r.cwd = function () {
    return "/";
  }, r.chdir = function () {
    throw new Error("process.chdir is not supported");
  }, r.umask = function () {
    return 0;
  };