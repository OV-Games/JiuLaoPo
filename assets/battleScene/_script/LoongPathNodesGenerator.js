var i = {
  GenerateLoopPath(t, e, i, r, o, n, a, s, c, h, l) {
    var d = e;
    var u = t;
    a = a || 50;
    var f = Math.abs(r - i) / 2;
    l = l || 70;
    c = c || 10;
    h = h || 2;
    s = s || 200;
    var g = [new cc.Vec2(u, d)];
    n = n || 1;
    for (var p = Math.round(f / Math.max(1, Math.floor(f / s))); d >= o;) {
      for (var v = 0; v < f; v++) {
        var m = this.getPositionAxis(n, i, r, v, f);
        var _ = 2 * Math.PI * (v % p / p);
        var T = d + c * Math.sin(h * _);
        g.push(cc.v2(m, T));
      }
      var M = n > 0 ? r : i;
      var E = d - a;
      this.CalculateCirclePos(g, a, l, function (t) {
        return .5 * Math.PI - t * n;
      }, cc.v2(M, E), .25);
      this.CalculateCirclePos(g, a, l, function (t) {
        if (n > 0) {
          return -t;
        } else {
          return Math.PI + t;
        }
      }, cc.v2(M, E), .25);
      d -= 2 * a;
      n *= -1;
    }
    var C = new cc.Vec2((i + r) / 2, d);
    this.insertEndPath(g, C);
    g.push(new cc.Vec2((i + r) / 2, Define.LOONG_BATTLE_MIN_Y - 500));
    return g;
  },
  insertEndPath(t, e) {
    var i = t[t.length - 1];
    var r = e.sub(i);
    var o = r.normalize();
    var n = r.x / o.x / 2;
    for (var a = 0; a <= n;) {
      a++;
      var s = i.add(o.mul(a));
      t.push(s);
    }
  },
  getPositionAxis(t, e, i, r, o) {
    return (t > 0 ? e : i) + r / o * (i - e) * t;
  },
  CalculateCirclePos(t, e, i, r, o, n) {
    n = n || 1;
    for (var a = 0; a < i; a++) {
      var s = r(2 * Math.PI * (a / i) * n);
      var c = o.x + e * Math.cos(s);
      var h = o.y + e * Math.sin(s);
      t.push(cc.v2(c, h));
    }
  },
  GenerateDoubleLoopPath(t, e, i, r, o, n, a, s, c, h, l) {
    a = a || 50;
    l = l || 30;
    c = c || 10;
    h = h || 1;
    s = s || 200;
    return [this.GenerateLoopPath(t, e, i, 310, o, 1, a, s, c, h, l), this.GenerateLoopPath_3(670, 1600, 480, o + 100, n, 60, s / 2, c, h, l, -1, -1), this.GenerateLoopPath_3(480, 1600, 480, o, n, 60, s / 2, c, h, l, 1, -1)];
  },
  GenerateDoubleLoopPath_1(t, e, i, r, o, n, a, s, c, h, l) {
    a = a || 50;
    l = l || 30;
    c = c || 10;
    h = h || 1;
    s = s || 200;
    return [this.GenerateLoopPath_3(100, 1600, 240, o + 50, n, 60, s / 2, c, h, l, 1, -1), this.GenerateLoopPath(810, 1450, 450, 720, o, -1, a, s, c, h, l), this.GenerateLoopPath_3(480, 1600, 240, o, n, 60, s / 2, c, h, l, 1, -1)];
  },
  GenerateCirclePath() {
    var t = start_y;
    var e = start_x;
    radius = radius || 500;
    numPoints = numPoints || 200;
    amplitude = amplitude || 10;
    frequency = frequency || 2;
    new cc.Vec2(e, t);
  },
  GenerateLoopPath_1(t, e, i, r, o, n, a, s, c, h, l, d) {
    var u = e;
    var f = t;
    l = l || 10;
    d = d || 2;
    c = c || 200;
    var g = [];
    var p = 1;
    var v = 1600 - u;
    var m = v / 2;
    var _ = Math.round(m / Math.max(1, Math.floor(m / c)));
    for (var T = 1; T <= m; T++) {
      var M = 1600 - T / m * v;
      var E = 2 * Math.PI * (T % _ / _);
      var C = t + l * Math.sin(d * E);
      g.push(new cc.Vec2(C, M));
    }
    var R = 0;
    for (var B = r; f > i || 2 != p;) {
      var L = f;
      var A = u;
      var S = undefined;
      switch (p) {
        case 1:
          u -= B += i;
          S = this.getDetailPoints(f, A, u, true, false, c, l, d);
          p++;
          break;
        case 2:
          f += R += i;
          S = this.getDetailPoints(u, L, f, false, true, c, l, d);
          p++;
          break;
        case 3:
          u += B += i;
          S = this.getDetailPoints(f, A, u, true, false, c, l, d);
          p++;
          break;
        case 4:
          f -= R += i;
          S = this.getDetailPoints(u, L, f, false, true, c, l, d);
          p = 1;
      }
      S && g.push.apply(g, S);
    }
    var y = new cc.Vec2((Define.SUB_BATTLE_MIN_X + Define.SUB_BATTLE_MAX_X) / 2, u);
    this.insertEndPath(g, y);
    g.push(new cc.Vec2((Define.SUB_BATTLE_MIN_X + Define.SUB_BATTLE_MAX_X) / 2, Define.LOONG_BATTLE_MIN_Y - 500));
    return [g];
  },
  getDetailPoints(t, e, i, r, o, n, a, s) {
    var c = [];
    var h = i - e;
    var l = Math.abs(h / 2);
    var d = Math.round(l / n);
    var u = Math.round(l / d);
    l = d * u;
    for (var f = 1; f <= l; f++) {
      var g = e + f / l * h;
      var p = 2 * Math.PI * (f % u / u);
      var v = t + a * Math.sin(s * p);
      if (r) {
        c.push(new cc.Vec2(v, g));
      } else {
        c.push(new cc.Vec2(g, v));
      }
    }
    return c;
  },
  GenerateLoopPath_2(t, e, i, r, o, n, a, s, c, h, l) {
    var d = e;
    var u = t;
    n = n || 50;
    a = a || 200;
    var f = Math.abs(r - i) / 2;
    h = h || 10;
    s = s || 10;
    c = c || 2;
    var g = [new cc.Vec2(u, d)];
    l = l || 1;
    for (var p = Math.round(f / Math.max(1, Math.floor(f / a))); d < o;) {
      for (var v = 0; v < f; v++) {
        var m = this.getPositionAxis(l, i, r, v, f);
        var _ = 2 * Math.PI * (v % p / p);
        var T = d + s * Math.sin(c * _);
        g.push(cc.v2(m, T));
      }
      var M = l > 0 ? r : i;
      var E = d + n;
      this.CalculateCirclePos(g, n, h, function (t) {
        return 1.5 * Math.PI + t * l;
      }, cc.v2(M, E), .25);
      this.CalculateCirclePos(g, n, h, function (t) {
        if (l < 0) {
          return Math.PI - t;
        } else {
          return t;
        }
      }, cc.v2(M, E), .25);
      d += 2 * n;
      l *= -1;
    }
    g.push(new cc.Vec2((i + r) / 2, d));
    g.push(new cc.Vec2((i + r) / 2, Define.LOONG_BATTLE_MIN_Y - 500));
    return g;
  },
  GenerateLoopPath_3(t, e, i, r, o, n, a, s, c, h, l, d) {
    var u = e;
    var f = t;
    a = a || 200;
    n = n || 50;
    var g = Math.abs(o - r) / 2;
    h = h || 10;
    s = s || 10;
    c = c || 2;
    var p = [new cc.Vec2(f, u)];
    l = l || 1;
    d = d || 1;
    for (var v = Math.round(g / Math.max(1, Math.floor(g / a))); (f - i) * l < 0 || d > 0;) {
      for (var m = 0; m < g; m++) {
        var _ = this.getPositionAxis(d, r, o, m, g);
        var T = 2 * Math.PI * (m % v / v);
        var M = f + s * Math.cos(c * T);
        p.push(cc.v2(M, _));
      }
      var E = d < 0 ? r : o;
      var C = f + l * n;
      this.CalculateCirclePos(p, n, h, function (t) {
        if (l < 0) {
          return t * d;
        } else {
          return Math.PI - d * t;
        }
      }, cc.v2(C, E), .25);
      this.CalculateCirclePos(p, n, h, function (t) {
        if (d < 0) {
          return 1.5 * Math.PI + l * t;
        } else {
          return .5 * Math.PI - l * t;
        }
      }, cc.v2(C, E), .25);
      f += 2 * n * l;
      d *= -1;
    }
    for (var R = 0; R < g; R++) {
      var B = this.getPositionAxis(d, r, o, R, g);
      var L = 2 * Math.PI * (R % v / v);
      var A = f + s * Math.cos(c * L);
      p.push(cc.v2(A, B));
    }
    var S = new cc.Vec2(f, 360);
    this.insertEndPath(p, S);
    p.push(new cc.Vec2(f, Define.LOONG_BATTLE_MIN_Y - 500));
    return p;
  },
  GenerateDetailPathByPoints(t, e, i) {
    e = e || 10;
    i = i || 1;
    var r = [];
    var o = 0;
    for (var n = 0; o < t.length;) {
      var a = t[o];
      var s = t[o - 1];
      if (s) {
        var c = Math.abs(s.x - a.x) / 2 + Math.abs(s.y - a.y) / 2;
        var h = this.getEquidistantPoints(s, a, c, n, e, i);
        n += c;
        r.push.apply(r, h);
        o++;
      } else {
        r.push(new cc.v2(a.x, a.y));
        o++;
      }
    }
    return [r];
  },
  getEquidistantPoints(t, e, i, r, o, n) {
    var a = [];
    var s = (e.x - t.x) / i;
    var c = (e.y - t.y) / i;
    for (var h = 1; h <= i; h++) {
      var l = (r + h) % 120;
      var d = 2 * Math.PI * (l / 120);
      var u = o * Math.sin(n * d);
      var f = t.x + s * h;
      var g = t.y + c * h;
      if (t.x != e.x) {
        g += u;
      } else {
        f += u;
      }
      a.push(new cc.v2(f, g));
    }
    return a;
  },
  LogPathPoints(t) {
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      console.log(i.x, i.y);
    }
  }
};
window.LoongPathNodesGenerator = i;