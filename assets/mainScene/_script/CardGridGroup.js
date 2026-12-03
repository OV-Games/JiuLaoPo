var $z1CenterLayout = require("CenterLayout");
cc.Class({
  extends: cc.Component,
  gridGroup: null,
  gridPosGroup: null,
  properties: {
    rows: 3,
    column: 3,
    centerLayout: $z1CenterLayout
  },
  onLoad() {
    this.InitGridGroup();
  },
  Init(t) {
    this.InitGridPosGroup(t);
    this.showGrid();
  },
  InitGridGroup() {
    if (!this.gridGroup || !this.gridPosGroup) {
      this.gridPosGroup = new Array(this.rows);
      for (var t = 0; t < this.rows; t++) {
        this.gridPosGroup[t] = new Array(this.column).fill(0);
      }
      this.gridGroup = this.node.children;
    }
  },
  InitGridPosGroup(t) {
    for (var e = 0; e < this.rows; e++) {
      for (var i = 0; i < this.column; i++) {
        this.gridPosGroup[e][i] = 0;
      }
    }
    var o = t.split(";");
    for (var n = 0; n < o.length; n++) {
      var a = parseInt(o[n]);
      if (!isNaN(a)) {
        var s = Math.floor(a / this.column);
        var r = a % this.column;
        s > this.rows || s < 0 || r > this.column || r < 0 || (this.gridPosGroup[s][r] = 1);
      }
    }
  },
  showGrid() {
    var t = -1;
    var e = -1;
    var i = -1;
    var o = -1;
    for (var n = 0; n < this.gridPosGroup.length; n++) {
      for (var a = 0; a < this.gridPosGroup[0].length; a++) {
        if (1 == this.gridPosGroup[n][a]) {
          e = -1 == e ? n : Math.min(e, n);
          t = -1 == t ? n : Math.max(t, n);
          o = -1 == o ? a : Math.min(o, a);
          i = -1 == i ? a : Math.max(i, a);
        }
      }
    }
    this.centerLayout.row_limit_count = i + 1;
    this.centerLayout.column_limit_count = t + 1;
    var s = new Array(this.rows);
    for (var r = 0; r < this.gridPosGroup.length; r++) {
      var c = this.gridPosGroup[r];
      s[r] = new Array(this.column).fill(0);
      for (var h = 0; h < c.length; h++) {
        var l = c[h];
        var d = r * this.column + h;
        this.gridGroup[d].active = r <= t && r >= e && h >= o && h <= i;
        this.gridGroup[d].opacity = 1 == l ? 255 : 0;
        s[r][h] = this.gridGroup[d].active;
      }
    }
  }
});