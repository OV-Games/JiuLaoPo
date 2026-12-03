// base64-js
"use strict";

  exports.byteLength = function (t) {
    var e = u(t),
      i = e[0],
      n = e[1];
    return 3 * (i + n) / 4 - n;
  }, exports.toByteArray = function (t) {
    var e,
      i,
      n = u(t),
      a = n[0],
      s = n[1],
      c = new o(l(0, a, s)),
      h = 0,
      d = s > 0 ? a - 4 : a;
    for (i = 0; i < d; i += 4) e = r[t.charCodeAt(i)] << 18 | r[t.charCodeAt(i + 1)] << 12 | r[t.charCodeAt(i + 2)] << 6 | r[t.charCodeAt(i + 3)], c[h++] = e >> 16 & 255, c[h++] = e >> 8 & 255, c[h++] = 255 & e;
    return 2 === s && (e = r[t.charCodeAt(i)] << 2 | r[t.charCodeAt(i + 1)] >> 4, c[h++] = 255 & e), 1 === s && (e = r[t.charCodeAt(i)] << 10 | r[t.charCodeAt(i + 1)] << 4 | r[t.charCodeAt(i + 2)] >> 2, c[h++] = e >> 8 & 255, c[h++] = 255 & e), c;
  }, exports.fromByteArray = function (t) {
    for (var e, i = t.length, r = i % 3, o = [], a = 0, s = i - r; a < s; a += 16383) o.push(h(t, a, a + 16383 > s ? s : a + 16383));
    return 1 === r ? (e = t[i - 1], o.push(n[e >> 2] + n[e << 4 & 63] + "==")) : 2 === r && (e = (t[i - 2] << 8) + t[i - 1], o.push(n[e >> 10] + n[e >> 4 & 63] + n[e << 2 & 63] + "=")), o.join("");
  };
  for (var n = [], r = [], o = "undefined" != typeof Uint8Array ? Uint8Array : Array, a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, c = a.length; s < c; ++s) n[s] = a[s], r[a.charCodeAt(s)] = s;
  function u(t) {
    var e = t.length;
    if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var i = t.indexOf("=");
    return -1 === i && (i = e), [i, i === e ? 0 : 4 - i % 4];
  }
  function l(t, e, i) {
    return 3 * (e + i) / 4 - i;
  }
  function h(t, e, i) {
    for (var r, o, a = [], s = e; s < i; s += 3) r = (t[s] << 16 & 16711680) + (t[s + 1] << 8 & 65280) + (255 & t[s + 2]), a.push(n[(o = r) >> 18 & 63] + n[o >> 12 & 63] + n[o >> 6 & 63] + n[63 & o]);
    return a.join("");
  }
  r["-".charCodeAt(0)] = 62, r["_".charCodeAt(0)] = 63;