// ieee754
exports.read = function (t, e, i, n, r) {
    var o,
      a,
      s = 8 * r - n - 1,
      c = (1 << s) - 1,
      u = c >> 1,
      l = -7,
      h = i ? r - 1 : 0,
      d = i ? -1 : 1,
      f = t[e + h];
    for (h += d, o = f & (1 << -l) - 1, f >>= -l, l += s; l > 0; o = 256 * o + t[e + h], h += d, l -= 8);
    for (a = o & (1 << -l) - 1, o >>= -l, l += n; l > 0; a = 256 * a + t[e + h], h += d, l -= 8);
    if (0 === o) o = 1 - u;else {
      if (o === c) return a ? NaN : Infinity * (f ? -1 : 1);
      a += Math.pow(2, n), o -= u;
    }
    return (f ? -1 : 1) * a * Math.pow(2, o - n);
  }, exports.write = function (t, e, i, n, r, o) {
    var a,
      s,
      c,
      u = 8 * o - r - 1,
      l = (1 << u) - 1,
      h = l >> 1,
      d = 23 === r ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
      f = n ? 0 : o - 1,
      g = n ? 1 : -1,
      p = e < 0 || 0 === e && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === Infinity ? (s = isNaN(e) ? 1 : 0, a = l) : (a = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -a)) < 1 && (a--, c *= 2), (e += a + h >= 1 ? d / c : d * Math.pow(2, 1 - h)) * c >= 2 && (a++, c /= 2), a + h >= l ? (s = 0, a = l) : a + h >= 1 ? (s = (e * c - 1) * Math.pow(2, r), a += h) : (s = e * Math.pow(2, h - 1) * Math.pow(2, r), a = 0)); r >= 8; t[i + f] = 255 & s, f += g, s /= 256, r -= 8);
    for (a = a << r | s, u += r; u > 0; t[i + f] = 255 & a, f += g, a /= 256, u -= 8);
    t[i + f - g] |= 128 * p;
  };