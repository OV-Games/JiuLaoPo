window.GRID_TYPE = {
  NONE: 0,
  RED: 1,
  YELLOW: 2,
  BLUE: 3,
  GREEN: 4,
  PURPLE: 5,
  WALL: 6
};
var i = [GRID_TYPE.YELLOW, GRID_TYPE.RED, GRID_TYPE.GREEN, GRID_TYPE.BLUE, GRID_TYPE.PURPLE];
cc.Class({
  extends: cc.Component,
  gridList: null,
  halfGridSize: null,
  properties: {
    gridSize: 50,
    rowCount: 20,
    colCount: 12,
    startX: 10,
    startY: 200,
    gridPrefab: cc.Prefab
  },
  onLoad() {
    window.Match3Mgr = this;
    this.halfGridSize = this.gridSize / 2;
    this.initGridList();
  },
  onStartMatch3(t, e) {
    this.difficulty = t;
    this.count = Math.min(i.length, 3 + t);
    this.init([]);
    PhysicsMgr.init(this.rowCount, this.colCount, e);
  },
  getGridIndex(t) {
    return [Math.floor((t.y - this.startY) / this.gridSize), Math.floor((t.x - this.startX) / this.gridSize)];
  },
  getGrid(t, e) {
    if (this.gridList[t]) {
      return this.gridList[t][e];
    }
  },
  initGridList() {
    this.gridList = [];
    for (var t = 0; t < this.rowCount; t++) {
      this.gridList[t] = [];
      for (var e = 0; e < this.colCount; e++) {
        var i = cc.instantiate(this.gridPrefab);
        i.parent = this.node;
        var n = i.getComponent("Match3Grid");
        this.gridList[t][e] = n;
        n.init(t, e, GRID_TYPE.NONE);
      }
    }
  },
  getGridPosition(t, e) {
    return cc.v2(this.startX + e * this.gridSize + this.halfGridSize, this.startY + t * this.gridSize + this.halfGridSize);
  },
  init(t) {
    var e;
    this.difficulty;
    e = this.initMatrixPerfect(this.rowCount, this.colCount, this.count);
    for (var n = 0; n < e.length; n++) {
      var o = e[n];
      for (var s = 0; s < o.length; s++) {
        var r = this.getGrid(n, s);
        if (r) {
          var a = o[s];
          r.setType(i[a]);
        }
      }
    }
    for (var l = 0; l < t.length; l++) {
      var h = t[l];
      var c = this.gridIndex(h[0], h[1]);
      c && c.setType(GRID_TYPE.WALL);
    }
  },
  initMaze1(t, e, i) {
    var n = [];
    for (var o = 0; o < t; o++) {
      n[o] = this._generateRow(n, o, e, i);
    }
    return n;
  },
  _generateRow(t, e, i, n, o) {
    var s = [];
    for (var r = 0; r < i; r++) {
      var a = [];
      for (var l = 0; l < n; l++) {
        o && o[r] && o[r][l] || null != s[r - 1] && s[r - 1] == s[r - 2] && s[r - 1] == l || null != t[e - 2] && null != t[e - 1] && t[e - 1][r] == t[e - 2][r] && t[e - 1][r] == l || a.push(l);
      }
      var h = Utils.random(0, a.length - 1);
      s[r] = a[h];
    }
    return s;
  },
  _getRangefor2(t, e, i, n) {
    var o = [];
    for (var s = 0; s < i; s++) {
      var r = {};
      o[s] = r;
      for (var a = 0; a < n; a++) {
        (null == t[e - 1] || t[e - 1][s] != a) && (null == t[e - 2] || t[e - 2][s] != a) || (r[a] = 1);
      }
    }
    return o;
  },
  initMaze2(t, e, i) {
    var n = [];
    for (var o = 0; o < t; o++) {
      var s = null;
      o >= 3 && o <= 6 && (s = this._getRangefor2(n, o, e, i));
      n[o] = this._generateRow(n, o, e, i, s);
    }
    return n;
  },
  swap(t, e, i, n, o, s) {
    var r = t[i][n];
    t[i][n] = t[o][s];
    t[o][s] = r;
    e[i][n] = 1;
    e[o][s] = 1;
    cc.log("swap " + (i + 1) + "," + (n + 1) + " to " + (o + 1) + "," + (s + 1));
    return 1;
  },
  canPut(t, e, i, n, o) {
    var s = t[e];
    if (null == s || null == s[i]) {
      return false;
    }
    var r = [[[e, i - 2], [e, i - 1]], [[e, i - 1], [e, i + 1]], [[e, i + 1], [e, i + 2]], [[e - 2, i], [e - 1, i]], [[e - 1, i], [e + 1, i]], [[e + 1, i], [e + 2, i]]];
    for (var a = 0; a < r.length; a++) {
      var l = r[a];
      var h = l[0];
      var c = h[0];
      var u = h[1];
      var g = l[1];
      var d = g[0];
      var f = g[1];
      if ((null == o || !(o[0] == c && o[1] == u || o[0] == d && o[1] == f)) && null != t[c] && null != t[d] && t[c][u] == t[d][f] && t[c][u] == n) {
        return false;
      }
    }
    return true;
  },
  canSwap(t, e, i, n, o, s) {
    var r = e[i];
    if (null == r || null == r[n]) {
      return false;
    }
    var a = r[n];
    var l = e[o][s];
    if (a == l) {
      return false;
    }
    if (-1 != a) {
      if (!t[i] || null != t[i][n]) {
        return false;
      }
      if (!this.canPut(e, o, s, a, [i, n])) {
        return false;
      }
    }
    return !!this.canPut(e, i, n, l, [o, s]);
  },
  initMatrixPerfect(t, e, i) {
    var n = [];
    var o = [];
    var s = new Array(t);
    for (var r = 0; r < i; r++) {
      o[r] = r;
    }
    for (var a = 0; a < t; a++) {
      for (var l = 0; l < e; l++) {
        n[a] = new Array(e).fill(-1);
        s[a] = {};
      }
    }
    var h;
    var c = -9999;
    var u = [];
    var g = t - 1;
    for (var d = true; g >= 4;) {
      if (g == t - 1) {
        c = h = e - 3;
      } else if (d && g > 2 && g < t - 2 && Utils.random(1, 100) < 80) {
        d = false;
        c = h - 1;
      } else {
        d = true;
        c = h = c >= e - 3 ? c - 1 : 0 == c ? 1 : c < 0 ? 0 : 0 == Utils.random(0, 1) ? c + 1 : c - 1;
      }
      var f = Utils.random(0, i - 2);
      var p = o[f];
      o[f] = o[i - 1];
      o[i - 1] = p;
      if (d) {
        var T = n[g];
        for (var B = h; B < h + 3; B++) {
          T[B] = p;
        }
        u.push([g, h, "row"]);
        g--;
      } else {
        for (var m = g - 2; m <= g; m++) {
          n[m][h] = p;
        }
        u.push([g, h, "col"]);
        g -= 3;
      }
    }
    for (var E = 0; E < u.length; E++) {
      var _ = u[E];
      var L = _[0];
      var v = _[1];
      var M = [];
      if ("row" == _[2]) {
        var S = n[L];
        for (var P = v; P < v + 3; P++) {
          if (null == s[L][P] && -1 != S[P]) {
            this.canSwap(s, n, L + 1, P, L, P) && M.push([L, P, L + 1, P]);
            this.canSwap(s, n, L - 1, P, L, P) && M.push([L, P, L - 1, P]);
            if (P == v) {
              this.canSwap(s, n, L, P - 1, L, P) && M.push([L, P, L, P - 1]);
            } else {
              P == v + 2 && this.canSwap(s, n, L, P + 1, L, P) && M.push([L, P, L, P + 1]);
            }
          }
        }
      } else {
        for (var b = L - 2; b <= L; b++) {
          if (null == s[b][v] && null != n[b] && -1 != n[b][v]) {
            this.canSwap(s, n, b, v + 1, b, v) && M.push([b, v, b, v + 1]);
            this.canSwap(s, n, b, v - 1, b, v) && M.push([b, v, b, v + 1]);
            if (b == L - 2) {
              this.canSwap(s, n, b - 1, v, b, v) && M.push([b, v, b - 1, v]);
            } else {
              b == L && this.canSwap(s, n, b + 1, v, b, v) && M.push([b, v, b + 1, v]);
            }
          }
        }
      }
      if (M.length > 0) {
        var R = M[Utils.random(0, M.length - 1)];
        var C = R[0];
        var A = R[1];
        var y = R[2];
        var I = R[3];
        this.swap(n, s, C, A, y, I);
      }
    }
    for (var x = 0; x < t; x++) {
      this._fillRow(n, x, e, i);
    }
    return n;
  },
  _fillRow(t, e, i, n, o) {
    var s = t[e];
    for (var r = 0; r < i; r++) {
      if (-1 == s[r]) {
        var a = [];
        for (var l = 0; l < n; l++) {
          o && o[r] && o[r][l] || null != s[r - 2] && null != s[r - 1] && s[r - 1] == s[r - 2] && s[r - 1] == l || null != s[r - 1] && null != s[r + 1] && s[r - 1] == s[r + 1] && s[r - 1] == l || null != s[r + 1] && null != s[r + 2] && s[r + 1] == s[r + 2] && s[r + 1] == l || null != t[e - 2] && null != t[e - 1] && t[e - 1][r] == t[e - 2][r] && t[e - 1][r] == l || null != t[e - 1] && null != t[e + 1] && t[e - 1][r] == t[e + 1][r] && t[e - 1][r] == l || null != t[e + 1] && null != t[e + 2] && t[e + 1][r] == t[e + 2][r] && t[e + 1][r] == l || a.push(l);
        }
        var h = Utils.random(0, a.length - 1);
        s[r] = a[h];
      }
    }
    return s;
  },
  isGridType(t, e, i) {
    var n = this.getGrid(t, e);
    return !!n && n.type == i;
  },
  getRandomGridType(t, e) {
    var n = [];
    for (var o = 0; o < this.count; o++) {
      var s = i[o];
      this.isGridType(t - 1, e, s) && this.isGridType(t - 2, e, s) || this.isGridType(t, e - 1, s) && this.isGridType(t, e - 2, s) || n.push(s);
    }
    return n[Utils.random(0, n.length - 1)];
  },
  checkMatch3(t) {
    var e = t.row;
    var i = t.col;
    var n = t.type;
    var o = [];
    var s = [];
    for (var r = 1; r <= 2; r++) {
      var a = this.getGrid(e, i - r);
      if (!a || a.type != n) {
        break;
      }
      s.push(a);
    }
    for (var l = 1; l <= 2; l++) {
      var h = this.getGrid(e, i + l);
      if (!h || h.type != n) {
        break;
      }
      s.push(h);
    }
    s.length >= 2 && (o = o.concat(s));
    var c = [];
    for (var u = 1; u <= 2; u++) {
      var g = this.getGrid(e + u, i);
      if (!g || g.type != n) {
        break;
      }
      c.push(g);
    }
    for (var d = 1; d <= 2; d++) {
      var f = this.getGrid(e - d, i);
      if (!f || f.type != n) {
        break;
      }
      c.push(f);
    }
    c.length >= 2 && (o = o.concat(c));
    if (o.length >= 2) {
      for (var p = 0; p < o.length; p++) {
        o[p].setType(GRID_TYPE.NONE, true);
      }
      t.setType(GRID_TYPE.NONE, true);
      return true;
    }
    return false;
  },
  tryExchangeGrid(t, e) {
    this.exchangeGrid(t, e);
    var i = this.checkMatch3(t);
    var n = this.checkMatch3(e);
    i || n || this.exchangeGrid(t, e, .1);
  },
  exchangeGrid(t, e, i) {
    var n = [t.row, t.col];
    var o = [e.row, e.col];
    t.setIndex(o[0], o[1], i);
    e.setIndex(n[0], n[1], i);
    this.gridList[n[0]][n[1]] = e;
    this.gridList[o[0]][o[1]] = t;
  },
  onDestroy() {
    window.Match3Mgr = null;
    cc.director.getPhysicsManager().enabled = false;
  }
});