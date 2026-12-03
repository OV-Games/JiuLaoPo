// buffer
(function (e) {
    "use strict";

    var n = require("1"),
      r = require("4"),
      o = require("3");
    function a() {
      return c.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
    }
    function s(t, e) {
      if (a() < e) throw new RangeError("Invalid typed array length");
      return c.TYPED_ARRAY_SUPPORT ? (t = new Uint8Array(e)).__proto__ = c.prototype : (null === t && (t = new c(e)), t.length = e), t;
    }
    function c(t, e, i) {
      if (!(c.TYPED_ARRAY_SUPPORT || this instanceof c)) return new c(t, e, i);
      if ("number" == typeof t) {
        if ("string" == typeof e) throw new Error("If encoding is specified then the first argument must be a string");
        return d(this, t);
      }
      return u(this, t, e, i);
    }
    function u(t, e, i, n) {
      if ("number" == typeof e) throw new TypeError('"value" argument must not be a number');
      return "undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer ? p(t, e, i, n) : "string" == typeof e ? f(t, e, i) : m(t, e);
    }
    function l(t) {
      if ("number" != typeof t) throw new TypeError('"size" argument must be a number');
      if (t < 0) throw new RangeError('"size" argument must not be negative');
    }
    function h(t, e, i, n) {
      return l(e), e <= 0 ? s(t, e) : void 0 !== i ? "string" == typeof n ? s(t, e).fill(i, n) : s(t, e).fill(i) : s(t, e);
    }
    function d(t, e) {
      if (l(e), t = s(t, e < 0 ? 0 : 0 | _(e)), !c.TYPED_ARRAY_SUPPORT) for (var i = 0; i < e; ++i) t[i] = 0;
      return t;
    }
    function f(t, e, i) {
      if ("string" == typeof i && "" !== i || (i = "utf8"), !c.isEncoding(i)) throw new TypeError('"encoding" must be a valid string encoding');
      var n = 0 | v(e, i),
        r = (t = s(t, n)).write(e, i);
      return r !== n && (t = t.slice(0, r)), t;
    }
    function g(t, e) {
      var i = e.length < 0 ? 0 : 0 | _(e.length);
      t = s(t, i);
      for (var n = 0; n < i; n += 1) t[n] = 255 & e[n];
      return t;
    }
    function p(t, e, i, n) {
      if (e.byteLength, i < 0 || e.byteLength < i) throw new RangeError("'offset' is out of bounds");
      if (e.byteLength < i + (n || 0)) throw new RangeError("'length' is out of bounds");
      return e = void 0 === i && void 0 === n ? new Uint8Array(e) : void 0 === n ? new Uint8Array(e, i) : new Uint8Array(e, i, n), c.TYPED_ARRAY_SUPPORT ? (t = e).__proto__ = c.prototype : t = g(t, e), t;
    }
    function m(t, e) {
      if (c.isBuffer(e)) {
        var i = 0 | _(e.length);
        return 0 === (t = s(t, i)).length ? t : (e.copy(t, 0, 0, i), t);
      }
      if (e) {
        if ("undefined" != typeof ArrayBuffer && e.buffer instanceof ArrayBuffer || "length" in e) return "number" != typeof e.length || (n = e.length) != n ? s(t, 0) : g(t, e);
        if ("Buffer" === e.type && o(e.data)) return g(t, e.data);
      }
      var n;
      throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
    }
    function _(t) {
      if (t >= a()) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + a().toString(16) + " bytes");
      return 0 | t;
    }
    function v(t, e) {
      if (c.isBuffer(t)) return t.length;
      if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && (ArrayBuffer.isView(t) || t instanceof ArrayBuffer)) return t.byteLength;
      "string" != typeof t && (t = "" + t);
      var i = t.length;
      if (0 === i) return 0;
      for (var n = !1;;) switch (e) {
        case "ascii":
        case "latin1":
        case "binary":
          return i;
        case "utf8":
        case "utf-8":
        case void 0:
          return j(t).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return 2 * i;
        case "hex":
          return i >>> 1;
        case "base64":
          return Z(t).length;
        default:
          if (n) return j(t).length;
          e = ("" + e).toLowerCase(), n = !0;
      }
    }
    function y(t, e, i) {
      var n = !1;
      if ((void 0 === e || e < 0) && (e = 0), e > this.length) return "";
      if ((void 0 === i || i > this.length) && (i = this.length), i <= 0) return "";
      if ((i >>>= 0) <= (e >>>= 0)) return "";
      for (t || (t = "utf8");;) switch (t) {
        case "hex":
          return B(this, e, i);
        case "utf8":
        case "utf-8":
          return M(this, e, i);
        case "ascii":
          return P(this, e, i);
        case "latin1":
        case "binary":
          return U(this, e, i);
        case "base64":
          return w(this, e, i);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return N(this, e, i);
        default:
          if (n) throw new TypeError("Unknown encoding: " + t);
          t = (t + "").toLowerCase(), n = !0;
      }
    }
    function E(t, e, i) {
      var n = t[e];
      t[e] = t[i], t[i] = n;
    }
    function C(t, e, i, n, r) {
      if (0 === t.length) return -1;
      if ("string" == typeof i ? (n = i, i = 0) : i > 2147483647 ? i = 2147483647 : i < -2147483648 && (i = -2147483648), i = +i, isNaN(i) && (i = r ? 0 : t.length - 1), i < 0 && (i = t.length + i), i >= t.length) {
        if (r) return -1;
        i = t.length - 1;
      } else if (i < 0) {
        if (!r) return -1;
        i = 0;
      }
      if ("string" == typeof e && (e = c.from(e, n)), c.isBuffer(e)) return 0 === e.length ? -1 : S(t, e, i, n, r);
      if ("number" == typeof e) return e &= 255, c.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf ? r ? Uint8Array.prototype.indexOf.call(t, e, i) : Uint8Array.prototype.lastIndexOf.call(t, e, i) : S(t, [e], i, n, r);
      throw new TypeError("val must be string, number or Buffer");
    }
    function S(t, e, i, n, r) {
      var o,
        a = 1,
        s = t.length,
        c = e.length;
      if (void 0 !== n && ("ucs2" === (n = String(n).toLowerCase()) || "ucs-2" === n || "utf16le" === n || "utf-16le" === n)) {
        if (t.length < 2 || e.length < 2) return -1;
        a = 2, s /= 2, c /= 2, i /= 2;
      }
      function u(t, e) {
        return 1 === a ? t[e] : t.readUInt16BE(e * a);
      }
      if (r) {
        var l = -1;
        for (o = i; o < s; o++) if (u(t, o) === u(e, -1 === l ? 0 : o - l)) {
          if (-1 === l && (l = o), o - l + 1 === c) return l * a;
        } else -1 !== l && (o -= o - l), l = -1;
      } else for (i + c > s && (i = s - c), o = i; o >= 0; o--) {
        for (var h = !0, d = 0; d < c; d++) if (u(t, o + d) !== u(e, d)) {
          h = !1;
          break;
        }
        if (h) return o;
      }
      return -1;
    }
    function b(t, e, i, n) {
      i = Number(i) || 0;
      var r = t.length - i;
      n ? (n = Number(n)) > r && (n = r) : n = r;
      var o = e.length;
      if (o % 2 != 0) throw new TypeError("Invalid hex string");
      n > o / 2 && (n = o / 2);
      for (var a = 0; a < n; ++a) {
        var s = parseInt(e.substr(2 * a, 2), 16);
        if (isNaN(s)) return a;
        t[i + a] = s;
      }
      return a;
    }
    function A(t, e, i, n) {
      return J(j(e, t.length - i), t, i, n);
    }
    function D(t, e, i, n) {
      return J(X(e), t, i, n);
    }
    function I(t, e, i, n) {
      return D(t, e, i, n);
    }
    function T(t, e, i, n) {
      return J(Z(e), t, i, n);
    }
    function R(t, e, i, n) {
      return J(q(e, t.length - i), t, i, n);
    }
    function w(t, e, i) {
      return 0 === e && i === t.length ? n.fromByteArray(t) : n.fromByteArray(t.slice(e, i));
    }
    function M(t, e, i) {
      i = Math.min(t.length, i);
      for (var n = [], r = e; r < i;) {
        var o,
          a,
          s,
          c,
          u = t[r],
          l = null,
          h = u > 239 ? 4 : u > 223 ? 3 : u > 191 ? 2 : 1;
        if (r + h <= i) switch (h) {
          case 1:
            u < 128 && (l = u);
            break;
          case 2:
            128 == (192 & (o = t[r + 1])) && (c = (31 & u) << 6 | 63 & o) > 127 && (l = c);
            break;
          case 3:
            o = t[r + 1], a = t[r + 2], 128 == (192 & o) && 128 == (192 & a) && (c = (15 & u) << 12 | (63 & o) << 6 | 63 & a) > 2047 && (c < 55296 || c > 57343) && (l = c);
            break;
          case 4:
            o = t[r + 1], a = t[r + 2], s = t[r + 3], 128 == (192 & o) && 128 == (192 & a) && 128 == (192 & s) && (c = (15 & u) << 18 | (63 & o) << 12 | (63 & a) << 6 | 63 & s) > 65535 && c < 1114112 && (l = c);
        }
        null === l ? (l = 65533, h = 1) : l > 65535 && (l -= 65536, n.push(l >>> 10 & 1023 | 55296), l = 56320 | 1023 & l), n.push(l), r += h;
      }
      return k(n);
    }
    exports.Buffer = c, exports.SlowBuffer = function (t) {
      return +t != t && (t = 0), c.alloc(+t);
    }, exports.INSPECT_MAX_BYTES = 50, c.TYPED_ARRAY_SUPPORT = void 0 !== e.TYPED_ARRAY_SUPPORT ? e.TYPED_ARRAY_SUPPORT : function () {
      try {
        var t = new Uint8Array(1);
        return t.__proto__ = {
          __proto__: Uint8Array.prototype,
          foo: function foo() {
            return 42;
          }
        }, 42 === t.foo() && "function" == typeof t.subarray && 0 === t.subarray(1, 1).byteLength;
      } catch (e) {
        return !1;
      }
    }(), exports.kMaxLength = a(), c.poolSize = 8192, c._augment = function (t) {
      return t.__proto__ = c.prototype, t;
    }, c.from = function (t, e, i) {
      return u(null, t, e, i);
    }, c.TYPED_ARRAY_SUPPORT && (c.prototype.__proto__ = Uint8Array.prototype, c.__proto__ = Uint8Array, "undefined" != typeof Symbol && Symbol.species && c[Symbol.species] === c && Object.defineProperty(c, Symbol.species, {
      value: null,
      configurable: !0
    })), c.alloc = function (t, e, i) {
      return h(null, t, e, i);
    }, c.allocUnsafe = function (t) {
      return d(null, t);
    }, c.allocUnsafeSlow = function (t) {
      return d(null, t);
    }, c.isBuffer = function (t) {
      return !(null == t || !t._isBuffer);
    }, c.compare = function (t, e) {
      if (!c.isBuffer(t) || !c.isBuffer(e)) throw new TypeError("Arguments must be Buffers");
      if (t === e) return 0;
      for (var i = t.length, n = e.length, r = 0, o = Math.min(i, n); r < o; ++r) if (t[r] !== e[r]) {
        i = t[r], n = e[r];
        break;
      }
      return i < n ? -1 : n < i ? 1 : 0;
    }, c.isEncoding = function (t) {
      switch (String(t).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return !0;
        default:
          return !1;
      }
    }, c.concat = function (t, e) {
      if (!o(t)) throw new TypeError('"list" argument must be an Array of Buffers');
      if (0 === t.length) return c.alloc(0);
      var i;
      if (void 0 === e) for (e = 0, i = 0; i < t.length; ++i) e += t[i].length;
      var n = c.allocUnsafe(e),
        r = 0;
      for (i = 0; i < t.length; ++i) {
        var a = t[i];
        if (!c.isBuffer(a)) throw new TypeError('"list" argument must be an Array of Buffers');
        a.copy(n, r), r += a.length;
      }
      return n;
    }, c.byteLength = v, c.prototype._isBuffer = !0, c.prototype.swap16 = function () {
      var t = this.length;
      if (t % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (var e = 0; e < t; e += 2) E(this, e, e + 1);
      return this;
    }, c.prototype.swap32 = function () {
      var t = this.length;
      if (t % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (var e = 0; e < t; e += 4) E(this, e, e + 3), E(this, e + 1, e + 2);
      return this;
    }, c.prototype.swap64 = function () {
      var t = this.length;
      if (t % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (var e = 0; e < t; e += 8) E(this, e, e + 7), E(this, e + 1, e + 6), E(this, e + 2, e + 5), E(this, e + 3, e + 4);
      return this;
    }, c.prototype.toString = function () {
      var t = 0 | this.length;
      return 0 === t ? "" : 0 === arguments.length ? M(this, 0, t) : y.apply(this, arguments);
    }, c.prototype.equals = function (t) {
      if (!c.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
      return this === t || 0 === c.compare(this, t);
    }, c.prototype.inspect = function () {
      var t = "",
        e = exports.INSPECT_MAX_BYTES;
      return this.length > 0 && (t = this.toString("hex", 0, e).match(/.{2}/g).join(" "), this.length > e && (t += " ... ")), "<Buffer " + t + ">";
    }, c.prototype.compare = function (t, e, i, n, r) {
      if (!c.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
      if (void 0 === e && (e = 0), void 0 === i && (i = t ? t.length : 0), void 0 === n && (n = 0), void 0 === r && (r = this.length), e < 0 || i > t.length || n < 0 || r > this.length) throw new RangeError("out of range index");
      if (n >= r && e >= i) return 0;
      if (n >= r) return -1;
      if (e >= i) return 1;
      if (this === t) return 0;
      for (var o = (r >>>= 0) - (n >>>= 0), a = (i >>>= 0) - (e >>>= 0), s = Math.min(o, a), u = this.slice(n, r), l = t.slice(e, i), h = 0; h < s; ++h) if (u[h] !== l[h]) {
        o = u[h], a = l[h];
        break;
      }
      return o < a ? -1 : a < o ? 1 : 0;
    }, c.prototype.includes = function (t, e, i) {
      return -1 !== this.indexOf(t, e, i);
    }, c.prototype.indexOf = function (t, e, i) {
      return C(this, t, e, i, !0);
    }, c.prototype.lastIndexOf = function (t, e, i) {
      return C(this, t, e, i, !1);
    }, c.prototype.write = function (t, e, i, n) {
      if (void 0 === e) n = "utf8", i = this.length, e = 0;else if (void 0 === i && "string" == typeof e) n = e, i = this.length, e = 0;else {
        if (!isFinite(e)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        e |= 0, isFinite(i) ? (i |= 0, void 0 === n && (n = "utf8")) : (n = i, i = void 0);
      }
      var r = this.length - e;
      if ((void 0 === i || i > r) && (i = r), t.length > 0 && (i < 0 || e < 0) || e > this.length) throw new RangeError("Attempt to write outside buffer bounds");
      n || (n = "utf8");
      for (var o = !1;;) switch (n) {
        case "hex":
          return b(this, t, e, i);
        case "utf8":
        case "utf-8":
          return A(this, t, e, i);
        case "ascii":
          return D(this, t, e, i);
        case "latin1":
        case "binary":
          return I(this, t, e, i);
        case "base64":
          return T(this, t, e, i);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return R(this, t, e, i);
        default:
          if (o) throw new TypeError("Unknown encoding: " + n);
          n = ("" + n).toLowerCase(), o = !0;
      }
    }, c.prototype.toJSON = function () {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    var L = 4096;
    function k(t) {
      var e = t.length;
      if (e <= L) return String.fromCharCode.apply(String, t);
      for (var i = "", n = 0; n < e;) i += String.fromCharCode.apply(String, t.slice(n, n += L));
      return i;
    }
    function P(t, e, i) {
      var n = "";
      i = Math.min(t.length, i);
      for (var r = e; r < i; ++r) n += String.fromCharCode(127 & t[r]);
      return n;
    }
    function U(t, e, i) {
      var n = "";
      i = Math.min(t.length, i);
      for (var r = e; r < i; ++r) n += String.fromCharCode(t[r]);
      return n;
    }
    function B(t, e, i) {
      var n,
        r = t.length;
      (!e || e < 0) && (e = 0), (!i || i < 0 || i > r) && (i = r);
      for (var o = "", a = e; a < i; ++a) o += (n = t[a]) < 16 ? "0" + n.toString(16) : n.toString(16);
      return o;
    }
    function N(t, e, i) {
      for (var n = t.slice(e, i), r = "", o = 0; o < n.length; o += 2) r += String.fromCharCode(n[o] + 256 * n[o + 1]);
      return r;
    }
    function O(t, e, i) {
      if (t % 1 != 0 || t < 0) throw new RangeError("offset is not uint");
      if (t + e > i) throw new RangeError("Trying to access beyond buffer length");
    }
    function x(t, e, i, n, r, o) {
      if (!c.isBuffer(t)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (e > r || e < o) throw new RangeError('"value" argument is out of bounds');
      if (i + n > t.length) throw new RangeError("Index out of range");
    }
    function G(t, e, i, n) {
      e < 0 && (e = 65535 + e + 1);
      for (var r = 0, o = Math.min(t.length - i, 2); r < o; ++r) t[i + r] = (e & 255 << 8 * (n ? r : 1 - r)) >>> 8 * (n ? r : 1 - r);
    }
    function F(t, e, i, n) {
      e < 0 && (e = 4294967295 + e + 1);
      for (var r = 0, o = Math.min(t.length - i, 4); r < o; ++r) t[i + r] = e >>> 8 * (n ? r : 3 - r) & 255;
    }
    function V(t, e, i, n) {
      if (i + n > t.length) throw new RangeError("Index out of range");
      if (i < 0) throw new RangeError("Index out of range");
    }
    function z(t, e, i, n, o) {
      return o || V(t, 0, i, 4), r.write(t, e, i, n, 23, 4), i + 4;
    }
    function H(t, e, i, n, o) {
      return o || V(t, 0, i, 8), r.write(t, e, i, n, 52, 8), i + 8;
    }
    c.prototype.slice = function (t, e) {
      var i,
        n = this.length;
      if ((t = ~~t) < 0 ? (t += n) < 0 && (t = 0) : t > n && (t = n), (e = void 0 === e ? n : ~~e) < 0 ? (e += n) < 0 && (e = 0) : e > n && (e = n), e < t && (e = t), c.TYPED_ARRAY_SUPPORT) (i = this.subarray(t, e)).__proto__ = c.prototype;else {
        var r = e - t;
        i = new c(r, void 0);
        for (var o = 0; o < r; ++o) i[o] = this[o + t];
      }
      return i;
    }, c.prototype.readUIntLE = function (t, e, i) {
      t |= 0, e |= 0, i || O(t, e, this.length);
      for (var n = this[t], r = 1, o = 0; ++o < e && (r *= 256);) n += this[t + o] * r;
      return n;
    }, c.prototype.readUIntBE = function (t, e, i) {
      t |= 0, e |= 0, i || O(t, e, this.length);
      for (var n = this[t + --e], r = 1; e > 0 && (r *= 256);) n += this[t + --e] * r;
      return n;
    }, c.prototype.readUInt8 = function (t, e) {
      return e || O(t, 1, this.length), this[t];
    }, c.prototype.readUInt16LE = function (t, e) {
      return e || O(t, 2, this.length), this[t] | this[t + 1] << 8;
    }, c.prototype.readUInt16BE = function (t, e) {
      return e || O(t, 2, this.length), this[t] << 8 | this[t + 1];
    }, c.prototype.readUInt32LE = function (t, e) {
      return e || O(t, 4, this.length), (this[t] | this[t + 1] << 8 | this[t + 2] << 16) + 16777216 * this[t + 3];
    }, c.prototype.readUInt32BE = function (t, e) {
      return e || O(t, 4, this.length), 16777216 * this[t] + (this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3]);
    }, c.prototype.readIntLE = function (t, e, i) {
      t |= 0, e |= 0, i || O(t, e, this.length);
      for (var n = this[t], r = 1, o = 0; ++o < e && (r *= 256);) n += this[t + o] * r;
      return n >= (r *= 128) && (n -= Math.pow(2, 8 * e)), n;
    }, c.prototype.readIntBE = function (t, e, i) {
      t |= 0, e |= 0, i || O(t, e, this.length);
      for (var n = e, r = 1, o = this[t + --n]; n > 0 && (r *= 256);) o += this[t + --n] * r;
      return o >= (r *= 128) && (o -= Math.pow(2, 8 * e)), o;
    }, c.prototype.readInt8 = function (t, e) {
      return e || O(t, 1, this.length), 128 & this[t] ? -1 * (255 - this[t] + 1) : this[t];
    }, c.prototype.readInt16LE = function (t, e) {
      e || O(t, 2, this.length);
      var i = this[t] | this[t + 1] << 8;
      return 32768 & i ? 4294901760 | i : i;
    }, c.prototype.readInt16BE = function (t, e) {
      e || O(t, 2, this.length);
      var i = this[t + 1] | this[t] << 8;
      return 32768 & i ? 4294901760 | i : i;
    }, c.prototype.readInt32LE = function (t, e) {
      return e || O(t, 4, this.length), this[t] | this[t + 1] << 8 | this[t + 2] << 16 | this[t + 3] << 24;
    }, c.prototype.readInt32BE = function (t, e) {
      return e || O(t, 4, this.length), this[t] << 24 | this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3];
    }, c.prototype.readFloatLE = function (t, e) {
      return e || O(t, 4, this.length), r.read(this, t, !0, 23, 4);
    }, c.prototype.readFloatBE = function (t, e) {
      return e || O(t, 4, this.length), r.read(this, t, !1, 23, 4);
    }, c.prototype.readDoubleLE = function (t, e) {
      return e || O(t, 8, this.length), r.read(this, t, !0, 52, 8);
    }, c.prototype.readDoubleBE = function (t, e) {
      return e || O(t, 8, this.length), r.read(this, t, !1, 52, 8);
    }, c.prototype.writeUIntLE = function (t, e, i, n) {
      t = +t, e |= 0, i |= 0, n || x(this, t, e, i, Math.pow(2, 8 * i) - 1, 0);
      var r = 1,
        o = 0;
      for (this[e] = 255 & t; ++o < i && (r *= 256);) this[e + o] = t / r & 255;
      return e + i;
    }, c.prototype.writeUIntBE = function (t, e, i, n) {
      t = +t, e |= 0, i |= 0, n || x(this, t, e, i, Math.pow(2, 8 * i) - 1, 0);
      var r = i - 1,
        o = 1;
      for (this[e + r] = 255 & t; --r >= 0 && (o *= 256);) this[e + r] = t / o & 255;
      return e + i;
    }, c.prototype.writeUInt8 = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 1, 255, 0), c.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)), this[e] = 255 & t, e + 1;
    }, c.prototype.writeUInt16LE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8) : G(this, t, e, !0), e + 2;
    }, c.prototype.writeUInt16BE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 8, this[e + 1] = 255 & t) : G(this, t, e, !1), e + 2;
    }, c.prototype.writeUInt32LE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[e + 3] = t >>> 24, this[e + 2] = t >>> 16, this[e + 1] = t >>> 8, this[e] = 255 & t) : F(this, t, e, !0), e + 4;
    }, c.prototype.writeUInt32BE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 24, this[e + 1] = t >>> 16, this[e + 2] = t >>> 8, this[e + 3] = 255 & t) : F(this, t, e, !1), e + 4;
    }, c.prototype.writeIntLE = function (t, e, i, n) {
      if (t = +t, e |= 0, !n) {
        var r = Math.pow(2, 8 * i - 1);
        x(this, t, e, i, r - 1, -r);
      }
      var o = 0,
        a = 1,
        s = 0;
      for (this[e] = 255 & t; ++o < i && (a *= 256);) t < 0 && 0 === s && 0 !== this[e + o - 1] && (s = 1), this[e + o] = (t / a >> 0) - s & 255;
      return e + i;
    }, c.prototype.writeIntBE = function (t, e, i, n) {
      if (t = +t, e |= 0, !n) {
        var r = Math.pow(2, 8 * i - 1);
        x(this, t, e, i, r - 1, -r);
      }
      var o = i - 1,
        a = 1,
        s = 0;
      for (this[e + o] = 255 & t; --o >= 0 && (a *= 256);) t < 0 && 0 === s && 0 !== this[e + o + 1] && (s = 1), this[e + o] = (t / a >> 0) - s & 255;
      return e + i;
    }, c.prototype.writeInt8 = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 1, 127, -128), c.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)), t < 0 && (t = 255 + t + 1), this[e] = 255 & t, e + 1;
    }, c.prototype.writeInt16LE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8) : G(this, t, e, !0), e + 2;
    }, c.prototype.writeInt16BE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 8, this[e + 1] = 255 & t) : G(this, t, e, !1), e + 2;
    }, c.prototype.writeInt32LE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 4, 2147483647, -2147483648), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8, this[e + 2] = t >>> 16, this[e + 3] = t >>> 24) : F(this, t, e, !0), e + 4;
    }, c.prototype.writeInt32BE = function (t, e, i) {
      return t = +t, e |= 0, i || x(this, t, e, 4, 2147483647, -2147483648), t < 0 && (t = 4294967295 + t + 1), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 24, this[e + 1] = t >>> 16, this[e + 2] = t >>> 8, this[e + 3] = 255 & t) : F(this, t, e, !1), e + 4;
    }, c.prototype.writeFloatLE = function (t, e, i) {
      return z(this, t, e, !0, i);
    }, c.prototype.writeFloatBE = function (t, e, i) {
      return z(this, t, e, !1, i);
    }, c.prototype.writeDoubleLE = function (t, e, i) {
      return H(this, t, e, !0, i);
    }, c.prototype.writeDoubleBE = function (t, e, i) {
      return H(this, t, e, !1, i);
    }, c.prototype.copy = function (t, e, i, n) {
      if (i || (i = 0), n || 0 === n || (n = this.length), e >= t.length && (e = t.length), e || (e = 0), n > 0 && n < i && (n = i), n === i) return 0;
      if (0 === t.length || 0 === this.length) return 0;
      if (e < 0) throw new RangeError("targetStart out of bounds");
      if (i < 0 || i >= this.length) throw new RangeError("sourceStart out of bounds");
      if (n < 0) throw new RangeError("sourceEnd out of bounds");
      n > this.length && (n = this.length), t.length - e < n - i && (n = t.length - e + i);
      var r,
        o = n - i;
      if (this === t && i < e && e < n) for (r = o - 1; r >= 0; --r) t[r + e] = this[r + i];else if (o < 1e3 || !c.TYPED_ARRAY_SUPPORT) for (r = 0; r < o; ++r) t[r + e] = this[r + i];else Uint8Array.prototype.set.call(t, this.subarray(i, i + o), e);
      return o;
    }, c.prototype.fill = function (t, e, i, n) {
      if ("string" == typeof t) {
        if ("string" == typeof e ? (n = e, e = 0, i = this.length) : "string" == typeof i && (n = i, i = this.length), 1 === t.length) {
          var r = t.charCodeAt(0);
          r < 256 && (t = r);
        }
        if (void 0 !== n && "string" != typeof n) throw new TypeError("encoding must be a string");
        if ("string" == typeof n && !c.isEncoding(n)) throw new TypeError("Unknown encoding: " + n);
      } else "number" == typeof t && (t &= 255);
      if (e < 0 || this.length < e || this.length < i) throw new RangeError("Out of range index");
      if (i <= e) return this;
      var o;
      if (e >>>= 0, i = void 0 === i ? this.length : i >>> 0, t || (t = 0), "number" == typeof t) for (o = e; o < i; ++o) this[o] = t;else {
        var a = c.isBuffer(t) ? t : j(new c(t, n).toString()),
          s = a.length;
        for (o = 0; o < i - e; ++o) this[o + e] = a[o % s];
      }
      return this;
    };
    var K = /[^+\/0-9A-Za-z-_]/g;
    function W(t) {
      if ((t = Y(t).replace(K, "")).length < 2) return "";
      for (; t.length % 4 != 0;) t += "=";
      return t;
    }
    function Y(t) {
      return t.trim ? t.trim() : t.replace(/^\s+|\s+$/g, "");
    }
    function j(t, e) {
      var i;
      e = e || Infinity;
      for (var n = t.length, r = null, o = [], a = 0; a < n; ++a) {
        if ((i = t.charCodeAt(a)) > 55295 && i < 57344) {
          if (!r) {
            if (i > 56319) {
              (e -= 3) > -1 && o.push(239, 191, 189);
              continue;
            }
            if (a + 1 === n) {
              (e -= 3) > -1 && o.push(239, 191, 189);
              continue;
            }
            r = i;
            continue;
          }
          if (i < 56320) {
            (e -= 3) > -1 && o.push(239, 191, 189), r = i;
            continue;
          }
          i = 65536 + (r - 55296 << 10 | i - 56320);
        } else r && (e -= 3) > -1 && o.push(239, 191, 189);
        if (r = null, i < 128) {
          if ((e -= 1) < 0) break;
          o.push(i);
        } else if (i < 2048) {
          if ((e -= 2) < 0) break;
          o.push(i >> 6 | 192, 63 & i | 128);
        } else if (i < 65536) {
          if ((e -= 3) < 0) break;
          o.push(i >> 12 | 224, i >> 6 & 63 | 128, 63 & i | 128);
        } else {
          if (!(i < 1114112)) throw new Error("Invalid code point");
          if ((e -= 4) < 0) break;
          o.push(i >> 18 | 240, i >> 12 & 63 | 128, i >> 6 & 63 | 128, 63 & i | 128);
        }
      }
      return o;
    }
    function X(t) {
      for (var e = [], i = 0; i < t.length; ++i) e.push(255 & t.charCodeAt(i));
      return e;
    }
    function q(t, e) {
      for (var i, n, r, o = [], a = 0; a < t.length && !((e -= 2) < 0); ++a) n = (i = t.charCodeAt(a)) >> 8, r = i % 256, o.push(r), o.push(n);
      return o;
    }
    function Z(t) {
      return n.toByteArray(W(t));
    }
    function J(t, e, i, n) {
      for (var r = 0; r < n && !(r + i >= e.length || r >= t.length); ++r) e[r + i] = t[r];
      return r;
    }
  }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});