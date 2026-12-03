cc.Class({
  extends: cc.Layout,
  properties: {
    _isCenter: cc.Boolean = true,
    directionY: {
      default: cc.Layout.VerticalDirection.BOTTOM_TO_TOP,
      type: cc.Layout.VerticalDirection,
      notify() {
        this._doLayout();
      }
    },
    directionX: {
      default: cc.Layout.HorizontalDirection.LEFT_TO_RIGHT,
      type: cc.Layout.HorizontalDirection,
      notify() {
        this._doLayout();
      }
    },
    isCenter: {
      get() {
        return this._isCenter;
      },
      set(t) {
        this._isCenter = t;
        if (t) {
          this.node.anchorX = .5;
          this.node.anchorY = .5;
        }
      }
    },
    row_limit_count: {
      type: cc.Integer,
      default: 1,
      notify() {
        this._doLayout();
      },
      visible() {
        return this.startAxis === cc.Layout.AxisDirection.HORIZONTAL;
      }
    },
    column_limit_count: {
      type: cc.Integer,
      default: 1,
      notify() {
        this._doLayout();
      },
      visible() {
        return this.startAxis === cc.Layout.AxisDirection.VERTICAL;
      }
    }
  },
  _doLayoutGridAxisHorizontal(t, e) {
    if (this.isCenter) {
      this._doLayoutGridAxisHorizontalByCenter(t, e);
    } else {
      this._super(t, e);
    }
  },
  _doLayoutGridAxisVertical(t, e) {
    if (this.isCenter) {
      this._doLayoutGridAxisVerticalByCenter(t, e);
    } else {
      this._super(t, e);
    }
  },
  _doLayoutGridAxisHorizontalByCenter() {
    var t = this.node.children;
    var e = 0;
    for (var i = 0; i < t.length; ++i) {
      (h = t[i]).activeInHierarchy && e++;
    }
    var o = Math.ceil(e / this.row_limit_count);
    var n = Math.ceil(o / 2);
    var a = 0;
    var s = o % 2 == 0;
    var r = this.directionY == cc.Layout.VerticalDirection.BOTTOM_TO_TOP ? -1 : 1;
    var c = this.directionX == cc.Layout.HorizontalDirection.LEFT_TO_RIGHT ? 1 : -1;
    for (i = 0; i < t.length; ++i) {
      var h;
      if ((h = t[i]).activeInHierarchy) {
        h.anchorX = .5;
        h.anchorY = .5;
        var l = h.height * (this.affectedByScale ? h.scaleY : 1);
        var d = h.width * (this.affectedByScale ? h.scaleX : 1);
        a++;
        var u;
        var g;
        var p = Math.ceil(a / this.row_limit_count);
        var f = a - (p - 1) * this.row_limit_count;
        g = s ? p <= n ? (p - .5) * (l + this.spacingY) : (n - p + .5) * (l + this.spacingY) : p < n ? p * (l + this.spacingY) : p > n ? (n - p) * (l + this.spacingY) : 0;
        var S = e > p * this.row_limit_count ? this.row_limit_count : e - (p - 1) * this.row_limit_count;
        var v = S % 2 == 0;
        var C = Math.ceil(S / 2);
        u = v ? f <= C ? (f - .5) * (d + this.spacingX) : (C - f + .5) * (d + this.spacingX) : f < C ? f * (d + this.spacingX) : f > C ? (C - f) * (d + this.spacingX) : 0;
        h.setPosition(cc.v2(c * u, r * g));
      }
    }
  },
  _doLayoutGridAxisVerticalByCenter() {
    var t = this.node.children;
    var e = 0;
    for (var i = 0; i < t.length; ++i) {
      (h = t[i]).activeInHierarchy && e++;
    }
    var o = Math.ceil(e / this.column_limit_count);
    var n = Math.ceil(o / 2);
    var a = 0;
    var s = o % 2 == 0;
    var r = this.directionY == cc.Layout.VerticalDirection.BOTTOM_TO_TOP ? -1 : 1;
    var c = this.directionX == cc.Layout.HorizontalDirection.LEFT_TO_RIGHT ? 1 : -1;
    for (i = 0; i < t.length; ++i) {
      var h;
      if ((h = t[i]).activeInHierarchy) {
        h.anchorX = .5;
        h.anchorY = .5;
        var l = h.height * (this.affectedByScale ? h.scaleY : 1);
        var d = h.width * (this.affectedByScale ? h.scaleX : 1);
        a++;
        var u;
        var g;
        var p = Math.ceil(a / this.column_limit_count);
        var f = a - (p - 1) * this.column_limit_count;
        u = s ? p <= n ? (p - .5) * (d + this.spacingX) : (n - p + .5) * (d + this.spacingX) : p < n ? p * (d + this.spacingX) : p > n ? (n - p) * (d + this.spacingX) : 0;
        var S = e > p * this.column_limit_count ? this.column_limit_count : e - (p - 1) * this.column_limit_count;
        var v = S % 2 == 0;
        var C = Math.ceil(S / 2);
        g = v ? f <= C ? (f - .5) * (l + this.spacingY) : (C - f + .5) * (l + this.spacingY) : f < C ? f * (l + this.spacingY) : f > C ? (C - f) * (l + this.spacingY) : 0;
        h.setPosition(cc.v2(c * u, r * g));
      }
    }
  }
});