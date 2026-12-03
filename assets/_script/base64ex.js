(function (t) {
  "use strict";

  var i = ["S", "Q", "v", "X", "C", "Z", "i", "J", "x", "c", "6", "G", "b", "A", "r", "F", "8", "V", "y", "p", "B", "l", "7", "5", "4", "n", "2", "R", "u", "M", "Y", "3", "d", "D", "t", "s", "P", "9", "g", "k", "q", "e", "o", "H", "W", "1", "a", "0", "h", "U", "K", "+", "T", "j", "m", "/", "L", "I", "E", "f", "z", "w", "O", "N"];
  var n = {
    init() {
      this.CHAR_INDEX = {};
      for (var t = 0; t < i.length; t++) {
        var e = i[t];
        this.CHAR_INDEX[e] = t;
      }
    },
    encodeJson(e) {
      var i = JSON.stringify(e);
      var n = t.from(i, "utf8");
      return "NM" + this.encodeBufferBase64(n) + "SL";
    },
    decodeJson(e) {
      var i = e.slice(2, -2);
      var n = this.decodeArrayBufferBase64(i);
      return JSON.parse(t.from(n).toString("utf8"));
    },
    encodeBufferBase64(t, e) {
      e || (e = t.byteLength);
      var n = Math.ceil(e / 3);
      var r = "";
      for (var o = 0; o < n; o++) {
        var a = t[3 * o];
        r += i[a >> 2];
        if (3 * o + 1 < e) {
          var s = t[3 * o + 1];
          r += i[((3 & a) << 4) + (s >> 4)];
          if (3 * o + 2 < e) {
            var c = t[3 * o + 2];
            r += i[((15 & s) << 2) + (c >> 6)];
            r += i[63 & c];
          } else {
            r += i[(15 & s) << 2] + "=";
          }
        } else {
          r += i[(3 & a) << 4] + "==";
        }
      }
      return r;
    },
    encodeArrayBufferBase64(t, e) {
      e || (e = t.byteLength);
      var n = new DataView(t);
      var r = Math.ceil(e / 3);
      var o = "";
      for (var a = 0; a < r; a++) {
        var s = n.getUint8(3 * a);
        o += i[s >> 2];
        if (3 * a + 1 < e) {
          var c = n.getUint8(3 * a + 1);
          o += i[((3 & s) << 4) + (c >> 4)];
          if (3 * a + 2 < e) {
            var u = n.getUint8(3 * a + 2);
            o += i[((15 & c) << 2) + (u >> 6)];
            o += i[63 & u];
          } else {
            o += i[(15 & c) << 2] + "=";
          }
        } else {
          o += i[(3 & s) << 4] + "==";
        }
      }
      return o;
    },
    decodeArrayBufferBase64(t) {
      var e = t.length;
      var i = Math.floor(e / 4);
      if (4 * i != e) {
        return "{}";
      }
      var n = 3 * i;
      "=" == t[e - 1] && n--;
      "=" == t[e - 2] && n--;
      var r = new ArrayBuffer(n);
      var o = new DataView(r);
      for (var a = 0; a < i; a++) {
        var s = t[4 * a];
        var c = t[4 * a + 1];
        var u = t[4 * a + 2];
        var l = t[4 * a + 3];
        var h = this.CHAR_INDEX[s];
        var d = this.CHAR_INDEX[c];
        var f = (h << 2) + (d >> 4);
        o.setUint8(3 * a, f);
        if ("=" != u) {
          var g = this.CHAR_INDEX[u];
          var p = ((15 & d) << 4) + (g >> 2);
          o.setUint8(3 * a + 1, p);
          if ("=" != l) {
            var m = ((3 & g) << 6) + this.CHAR_INDEX[l];
            o.setUint8(3 * a + 2, m);
          }
        }
      }
      return r;
    },
    test() {
      var t = {
        b: "企图掉落"
      };
      var e = this.encodeJson(t);
      var i = this.decodeJson(e);
      console.log(t);
      console.log(i);
      console.log(JSON.stringify(t) == JSON.stringify(i), e);
      var r = new ArrayBuffer(10);
      var o = new DataView(r);
      for (var a = 0; a < r.byteLength; a++) {
        o.setUint8(a, 243);
      }
      var s = n.encodeArrayBufferBase64(r);
      var c = n.decodeArrayBufferBase64(s);
      console.log(r, c, s);
    }
  };
  n.init();
  module.exports = n;
}).call(this, require("2").Buffer);