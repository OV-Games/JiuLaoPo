(function (process, global) {
  "use strict";

  (function () {
    var ERROR = "input is invalid type";
    var WINDOW = "object" == (typeof window === "undefined" ? "undefined" : typeof window);
    var root = WINDOW ? window : {};
    root.JS_MD5_NO_WINDOW && (WINDOW = false);
    var WEB_WORKER = !WINDOW && "object" == (typeof self === "undefined" ? "undefined" : typeof self);
    var NODE_JS = !root.JS_MD5_NO_NODE_JS && "object" == typeof process && process.versions && process.versions.node;
    if (NODE_JS) {
      root = global;
    } else {
      WEB_WORKER && (root = self);
    }
    var COMMON_JS = !root.JS_MD5_NO_COMMON_JS && "object" == typeof module && module.exports;
    var AMD = "function" == typeof define && define.amd;
    var ARRAY_BUFFER = !root.JS_MD5_NO_ARRAY_BUFFER && "undefined" != typeof ArrayBuffer;
    var HEX_CHARS = "0123456789abcdef".split("");
    var EXTRA = [128, 32768, 8388608, -2147483648];
    var SHIFT = [0, 8, 16, 24];
    var OUTPUT_TYPES = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"];
    var BASE64_ENCODE_CHAR = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    var blocks = [];
    var buffer8;
    if (ARRAY_BUFFER) {
      var buffer = new ArrayBuffer(68);
      buffer8 = new Uint8Array(buffer);
      blocks = new Uint32Array(buffer);
    }
    !root.JS_MD5_NO_NODE_JS && Array.isArray || (Array.isArray = function (t) {
      return "[object Array]" === Object.prototype.toString.call(t);
    });
    !ARRAY_BUFFER || !root.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW && ArrayBuffer.isView || (ArrayBuffer.isView = function (t) {
      return "object" == typeof t && t.buffer && t.buffer.constructor === ArrayBuffer;
    });
    var createOutputMethod = function createOutputMethod(t) {
      return function (e) {
        return new Md5(true).update(e)[t]();
      };
    };
    var createMethod = function createMethod() {
      var t = createOutputMethod("hex");
      NODE_JS && (t = nodeWrap(t));
      t.create = function () {
        return new Md5();
      };
      t.update = function (e) {
        return t.create().update(e);
      };
      for (var e = 0; e < OUTPUT_TYPES.length; ++e) {
        var i = OUTPUT_TYPES[e];
        t[i] = createOutputMethod(i);
      }
      return t;
    };
    var nodeWrap = function nodeWrap(method) {
      var crypto = eval("require('crypto')");
      var Buffer = eval("require('buffer').Buffer");
      var nodeMethod = function nodeMethod(t) {
        if ("string" == typeof t) {
          return crypto.createHash("md5").update(t, "utf8").digest("hex");
        }
        if (null == t) {
          throw ERROR;
        }
        t.constructor === ArrayBuffer && (t = new Uint8Array(t));
        if (Array.isArray(t) || ArrayBuffer.isView(t) || t.constructor === Buffer) {
          return crypto.createHash("md5").update(new Buffer(t)).digest("hex");
        } else {
          return method(t);
        }
      };
      return nodeMethod;
    };
    function Md5(t) {
      if (t) {
        blocks[0] = blocks[16] = blocks[1] = blocks[2] = blocks[3] = blocks[4] = blocks[5] = blocks[6] = blocks[7] = blocks[8] = blocks[9] = blocks[10] = blocks[11] = blocks[12] = blocks[13] = blocks[14] = blocks[15] = 0;
        this.blocks = blocks;
        this.buffer8 = buffer8;
      } else if (ARRAY_BUFFER) {
        var e = new ArrayBuffer(68);
        this.buffer8 = new Uint8Array(e);
        this.blocks = new Uint32Array(e);
      } else {
        this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      }
      this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0;
      this.finalized = this.hashed = false;
      this.first = true;
    }
    Md5.prototype.update = function (t) {
      if (!this.finalized) {
        var e;
        var i = typeof t;
        if ("string" !== i) {
          if ("object" !== i) {
            throw ERROR;
          }
          if (null === t) {
            throw ERROR;
          }
          if (ARRAY_BUFFER && t.constructor === ArrayBuffer) {
            t = new Uint8Array(t);
          } else if (!(Array.isArray(t) || ARRAY_BUFFER && ArrayBuffer.isView(t))) {
            throw ERROR;
          }
          e = true;
        }
        var n;
        var r;
        var o = 0;
        var a = t.length;
        var s = this.blocks;
        for (var c = this.buffer8; o < a;) {
          if (this.hashed) {
            this.hashed = false;
            s[0] = s[16];
            s[16] = s[1] = s[2] = s[3] = s[4] = s[5] = s[6] = s[7] = s[8] = s[9] = s[10] = s[11] = s[12] = s[13] = s[14] = s[15] = 0;
          }
          if (e) {
            if (ARRAY_BUFFER) {
              for (r = this.start; o < a && r < 64; ++o) {
                c[r++] = t[o];
              }
            } else {
              for (r = this.start; o < a && r < 64; ++o) {
                s[r >> 2] |= t[o] << SHIFT[3 & r++];
              }
            }
          } else if (ARRAY_BUFFER) {
            for (r = this.start; o < a && r < 64; ++o) {
              if ((n = t.charCodeAt(o)) < 128) {
                c[r++] = n;
              } else if (n < 2048) {
                c[r++] = 192 | n >> 6;
                c[r++] = 128 | 63 & n;
              } else if (n < 55296 || n >= 57344) {
                c[r++] = 224 | n >> 12;
                c[r++] = 128 | n >> 6 & 63;
                c[r++] = 128 | 63 & n;
              } else {
                n = 65536 + ((1023 & n) << 10 | 1023 & t.charCodeAt(++o));
                c[r++] = 240 | n >> 18;
                c[r++] = 128 | n >> 12 & 63;
                c[r++] = 128 | n >> 6 & 63;
                c[r++] = 128 | 63 & n;
              }
            }
          } else {
            for (r = this.start; o < a && r < 64; ++o) {
              if ((n = t.charCodeAt(o)) < 128) {
                s[r >> 2] |= n << SHIFT[3 & r++];
              } else if (n < 2048) {
                s[r >> 2] |= (192 | n >> 6) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | 63 & n) << SHIFT[3 & r++];
              } else if (n < 55296 || n >= 57344) {
                s[r >> 2] |= (224 | n >> 12) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | n >> 6 & 63) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | 63 & n) << SHIFT[3 & r++];
              } else {
                n = 65536 + ((1023 & n) << 10 | 1023 & t.charCodeAt(++o));
                s[r >> 2] |= (240 | n >> 18) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | n >> 12 & 63) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | n >> 6 & 63) << SHIFT[3 & r++];
                s[r >> 2] |= (128 | 63 & n) << SHIFT[3 & r++];
              }
            }
          }
          this.lastByteIndex = r;
          this.bytes += r - this.start;
          if (r >= 64) {
            this.start = r - 64;
            this.hash();
            this.hashed = true;
          } else {
            this.start = r;
          }
        }
        if (this.bytes > 4294967295) {
          this.hBytes += this.bytes / 4294967296 << 0;
          this.bytes = this.bytes % 4294967296;
        }
        return this;
      }
    };
    Md5.prototype.finalize = function () {
      if (!this.finalized) {
        this.finalized = true;
        var t = this.blocks;
        var e = this.lastByteIndex;
        t[e >> 2] |= EXTRA[3 & e];
        if (e >= 56) {
          this.hashed || this.hash();
          t[0] = t[16];
          t[16] = t[1] = t[2] = t[3] = t[4] = t[5] = t[6] = t[7] = t[8] = t[9] = t[10] = t[11] = t[12] = t[13] = t[14] = t[15] = 0;
        }
        t[14] = this.bytes << 3;
        t[15] = this.hBytes << 3 | this.bytes >>> 29;
        this.hash();
      }
    };
    Md5.prototype.hash = function () {
      var t;
      var e;
      var i;
      var n;
      var r;
      var o;
      var a = this.blocks;
      if (this.first) {
        e = ((e = ((t = ((t = a[0] - 680876937) << 7 | t >>> 25) - 271733879 << 0) ^ (i = ((i = (-271733879 ^ (n = ((n = (-1732584194 ^ 2004318071 & t) + a[1] - 117830708) << 12 | n >>> 20) + t << 0) & (-271733879 ^ t)) + a[2] - 1126478375) << 17 | i >>> 15) + n << 0) & (n ^ t)) + a[3] - 1316259209) << 22 | e >>> 10) + i << 0;
      } else {
        t = this.h0;
        e = this.h1;
        i = this.h2;
        e = ((e += ((t = ((t += ((n = this.h3) ^ e & (i ^ n)) + a[0] - 680876936) << 7 | t >>> 25) + e << 0) ^ (i = ((i += (e ^ (n = ((n += (i ^ t & (e ^ i)) + a[1] - 389564586) << 12 | n >>> 20) + t << 0) & (t ^ e)) + a[2] + 606105819) << 17 | i >>> 15) + n << 0) & (n ^ t)) + a[3] - 1044525330) << 22 | e >>> 10) + i << 0;
      }
      e = ((e += ((t = ((t += (n ^ e & (i ^ n)) + a[4] - 176418897) << 7 | t >>> 25) + e << 0) ^ (i = ((i += (e ^ (n = ((n += (i ^ t & (e ^ i)) + a[5] + 1200080426) << 12 | n >>> 20) + t << 0) & (t ^ e)) + a[6] - 1473231341) << 17 | i >>> 15) + n << 0) & (n ^ t)) + a[7] - 45705983) << 22 | e >>> 10) + i << 0;
      e = ((e += ((t = ((t += (n ^ e & (i ^ n)) + a[8] + 1770035416) << 7 | t >>> 25) + e << 0) ^ (i = ((i += (e ^ (n = ((n += (i ^ t & (e ^ i)) + a[9] - 1958414417) << 12 | n >>> 20) + t << 0) & (t ^ e)) + a[10] - 42063) << 17 | i >>> 15) + n << 0) & (n ^ t)) + a[11] - 1990404162) << 22 | e >>> 10) + i << 0;
      e = ((e += ((t = ((t += (n ^ e & (i ^ n)) + a[12] + 1804603682) << 7 | t >>> 25) + e << 0) ^ (i = ((i += (e ^ (n = ((n += (i ^ t & (e ^ i)) + a[13] - 40341101) << 12 | n >>> 20) + t << 0) & (t ^ e)) + a[14] - 1502002290) << 17 | i >>> 15) + n << 0) & (n ^ t)) + a[15] + 1236535329) << 22 | e >>> 10) + i << 0;
      e = ((e += ((n = ((n += (e ^ i & ((t = ((t += (i ^ n & (e ^ i)) + a[1] - 165796510) << 5 | t >>> 27) + e << 0) ^ e)) + a[6] - 1069501632) << 9 | n >>> 23) + t << 0) ^ t & ((i = ((i += (t ^ e & (n ^ t)) + a[11] + 643717713) << 14 | i >>> 18) + n << 0) ^ n)) + a[0] - 373897302) << 20 | e >>> 12) + i << 0;
      e = ((e += ((n = ((n += (e ^ i & ((t = ((t += (i ^ n & (e ^ i)) + a[5] - 701558691) << 5 | t >>> 27) + e << 0) ^ e)) + a[10] + 38016083) << 9 | n >>> 23) + t << 0) ^ t & ((i = ((i += (t ^ e & (n ^ t)) + a[15] - 660478335) << 14 | i >>> 18) + n << 0) ^ n)) + a[4] - 405537848) << 20 | e >>> 12) + i << 0;
      e = ((e += ((n = ((n += (e ^ i & ((t = ((t += (i ^ n & (e ^ i)) + a[9] + 568446438) << 5 | t >>> 27) + e << 0) ^ e)) + a[14] - 1019803690) << 9 | n >>> 23) + t << 0) ^ t & ((i = ((i += (t ^ e & (n ^ t)) + a[3] - 187363961) << 14 | i >>> 18) + n << 0) ^ n)) + a[8] + 1163531501) << 20 | e >>> 12) + i << 0;
      e = ((e += ((n = ((n += (e ^ i & ((t = ((t += (i ^ n & (e ^ i)) + a[13] - 1444681467) << 5 | t >>> 27) + e << 0) ^ e)) + a[2] - 51403784) << 9 | n >>> 23) + t << 0) ^ t & ((i = ((i += (t ^ e & (n ^ t)) + a[7] + 1735328473) << 14 | i >>> 18) + n << 0) ^ n)) + a[12] - 1926607734) << 20 | e >>> 12) + i << 0;
      e = ((e += ((o = (n = ((n += ((r = e ^ i) ^ (t = ((t += (r ^ n) + a[5] - 378558) << 4 | t >>> 28) + e << 0)) + a[8] - 2022574463) << 11 | n >>> 21) + t << 0) ^ t) ^ (i = ((i += (o ^ e) + a[11] + 1839030562) << 16 | i >>> 16) + n << 0)) + a[14] - 35309556) << 23 | e >>> 9) + i << 0;
      e = ((e += ((o = (n = ((n += ((r = e ^ i) ^ (t = ((t += (r ^ n) + a[1] - 1530992060) << 4 | t >>> 28) + e << 0)) + a[4] + 1272893353) << 11 | n >>> 21) + t << 0) ^ t) ^ (i = ((i += (o ^ e) + a[7] - 155497632) << 16 | i >>> 16) + n << 0)) + a[10] - 1094730640) << 23 | e >>> 9) + i << 0;
      e = ((e += ((o = (n = ((n += ((r = e ^ i) ^ (t = ((t += (r ^ n) + a[13] + 681279174) << 4 | t >>> 28) + e << 0)) + a[0] - 358537222) << 11 | n >>> 21) + t << 0) ^ t) ^ (i = ((i += (o ^ e) + a[3] - 722521979) << 16 | i >>> 16) + n << 0)) + a[6] + 76029189) << 23 | e >>> 9) + i << 0;
      e = ((e += ((o = (n = ((n += ((r = e ^ i) ^ (t = ((t += (r ^ n) + a[9] - 640364487) << 4 | t >>> 28) + e << 0)) + a[12] - 421815835) << 11 | n >>> 21) + t << 0) ^ t) ^ (i = ((i += (o ^ e) + a[15] + 530742520) << 16 | i >>> 16) + n << 0)) + a[2] - 995338651) << 23 | e >>> 9) + i << 0;
      e = ((e += ((n = ((n += (e ^ ((t = ((t += (i ^ (e | ~n)) + a[0] - 198630844) << 6 | t >>> 26) + e << 0) | ~i)) + a[7] + 1126891415) << 10 | n >>> 22) + t << 0) ^ ((i = ((i += (t ^ (n | ~e)) + a[14] - 1416354905) << 15 | i >>> 17) + n << 0) | ~t)) + a[5] - 57434055) << 21 | e >>> 11) + i << 0;
      e = ((e += ((n = ((n += (e ^ ((t = ((t += (i ^ (e | ~n)) + a[12] + 1700485571) << 6 | t >>> 26) + e << 0) | ~i)) + a[3] - 1894986606) << 10 | n >>> 22) + t << 0) ^ ((i = ((i += (t ^ (n | ~e)) + a[10] - 1051523) << 15 | i >>> 17) + n << 0) | ~t)) + a[1] - 2054922799) << 21 | e >>> 11) + i << 0;
      e = ((e += ((n = ((n += (e ^ ((t = ((t += (i ^ (e | ~n)) + a[8] + 1873313359) << 6 | t >>> 26) + e << 0) | ~i)) + a[15] - 30611744) << 10 | n >>> 22) + t << 0) ^ ((i = ((i += (t ^ (n | ~e)) + a[6] - 1560198380) << 15 | i >>> 17) + n << 0) | ~t)) + a[13] + 1309151649) << 21 | e >>> 11) + i << 0;
      e = ((e += ((n = ((n += (e ^ ((t = ((t += (i ^ (e | ~n)) + a[4] - 145523070) << 6 | t >>> 26) + e << 0) | ~i)) + a[11] - 1120210379) << 10 | n >>> 22) + t << 0) ^ ((i = ((i += (t ^ (n | ~e)) + a[2] + 718787259) << 15 | i >>> 17) + n << 0) | ~t)) + a[9] - 343485551) << 21 | e >>> 11) + i << 0;
      if (this.first) {
        this.h0 = t + 1732584193 << 0;
        this.h1 = e - 271733879 << 0;
        this.h2 = i - 1732584194 << 0;
        this.h3 = n + 271733878 << 0;
        this.first = false;
      } else {
        this.h0 = this.h0 + t << 0;
        this.h1 = this.h1 + e << 0;
        this.h2 = this.h2 + i << 0;
        this.h3 = this.h3 + n << 0;
      }
    };
    Md5.prototype.hex = function () {
      this.finalize();
      var t = this.h0;
      var e = this.h1;
      var i = this.h2;
      var n = this.h3;
      return HEX_CHARS[t >> 4 & 15] + HEX_CHARS[15 & t] + HEX_CHARS[t >> 12 & 15] + HEX_CHARS[t >> 8 & 15] + HEX_CHARS[t >> 20 & 15] + HEX_CHARS[t >> 16 & 15] + HEX_CHARS[t >> 28 & 15] + HEX_CHARS[t >> 24 & 15] + HEX_CHARS[e >> 4 & 15] + HEX_CHARS[15 & e] + HEX_CHARS[e >> 12 & 15] + HEX_CHARS[e >> 8 & 15] + HEX_CHARS[e >> 20 & 15] + HEX_CHARS[e >> 16 & 15] + HEX_CHARS[e >> 28 & 15] + HEX_CHARS[e >> 24 & 15] + HEX_CHARS[i >> 4 & 15] + HEX_CHARS[15 & i] + HEX_CHARS[i >> 12 & 15] + HEX_CHARS[i >> 8 & 15] + HEX_CHARS[i >> 20 & 15] + HEX_CHARS[i >> 16 & 15] + HEX_CHARS[i >> 28 & 15] + HEX_CHARS[i >> 24 & 15] + HEX_CHARS[n >> 4 & 15] + HEX_CHARS[15 & n] + HEX_CHARS[n >> 12 & 15] + HEX_CHARS[n >> 8 & 15] + HEX_CHARS[n >> 20 & 15] + HEX_CHARS[n >> 16 & 15] + HEX_CHARS[n >> 28 & 15] + HEX_CHARS[n >> 24 & 15];
    };
    Md5.prototype.toString = Md5.prototype.hex;
    Md5.prototype.digest = function () {
      this.finalize();
      var t = this.h0;
      var e = this.h1;
      var i = this.h2;
      var n = this.h3;
      return [255 & t, t >> 8 & 255, t >> 16 & 255, t >> 24 & 255, 255 & e, e >> 8 & 255, e >> 16 & 255, e >> 24 & 255, 255 & i, i >> 8 & 255, i >> 16 & 255, i >> 24 & 255, 255 & n, n >> 8 & 255, n >> 16 & 255, n >> 24 & 255];
    };
    Md5.prototype.array = Md5.prototype.digest;
    Md5.prototype.arrayBuffer = function () {
      this.finalize();
      var t = new ArrayBuffer(16);
      var e = new Uint32Array(t);
      e[0] = this.h0;
      e[1] = this.h1;
      e[2] = this.h2;
      e[3] = this.h3;
      return t;
    };
    Md5.prototype.buffer = Md5.prototype.arrayBuffer;
    Md5.prototype.base64 = function () {
      var t;
      var e;
      var i;
      var n = "";
      var r = this.array();
      for (var o = 0; o < 15;) {
        t = r[o++];
        e = r[o++];
        i = r[o++];
        n += BASE64_ENCODE_CHAR[t >>> 2] + BASE64_ENCODE_CHAR[63 & (t << 4 | e >>> 4)] + BASE64_ENCODE_CHAR[63 & (e << 2 | i >>> 6)] + BASE64_ENCODE_CHAR[63 & i];
      }
      t = r[o];
      return n + (BASE64_ENCODE_CHAR[t >>> 2] + BASE64_ENCODE_CHAR[t << 4 & 63] + "==");
    };
    var exports = createMethod();
    if (COMMON_JS) {
      module.exports = exports;
    } else {
      root.md5 = exports;
      AMD && define(function () {
        return exports;
      });
    }
  })();
}).call(this, require("5"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});