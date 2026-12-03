cc.Class({
  extends: cc.Component,
  row: null,
  col: null,
  type: null,
  exchangeTarget: null,
  _touchId: null,
  originPos: null,
  properties: {
    stick: cc.Sprite,
    sprite: cc.Sprite,
    spriteFrames: [cc.SpriteFrame],
    stickFrames: [cc.SpriteFrame],
    animation: cc.Animation
  },
  onLoad() {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchItem, this);
    this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onMoveItem, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    this.animation.on(cc.Animation.EventType.FINISHED, this.onAnimFinished, this);
    this._touchId = -1;
  },
  init(t, e, i) {
    this.setIndex(t, e);
    this.setType(i);
  },
  setIndex(t, e, i, n) {
    this.row = t;
    this.col = e;
    this.originPos = Match3Mgr.getGridPosition(t, e);
    this.setToOriginPos(i, n);
    this.exchangeTarget = null;
  },
  setToOriginPos(t, e) {
    this.setPosition(this.originPos, t, e);
  },
  setPosition(t, e, i) {
    this.node.stopAllActions();
    if (!e || e <= 0) {
      this.node.position = t;
      return void (i && i());
    }
    cc.tween(this.node).to(e, {
      x: t.x,
      y: t.y
    }).call(function () {
      i && i();
    }).start();
  },
  setType(t, e) {
    this.type = t;
    this.node.zIndex = 1e3 - this.row - this.col;
    if (t != GRID_TYPE.NONE) {
      this.node.active = true;
      this.animation.play("screw_init");
      this.stick.spriteFrame = this.stickFrames[t];
      this.sprite.spriteFrame = this.spriteFrames[t];
    } else if (e) {
      this.node.zIndex += 1e4;
      this.animation.play("screw");
    } else {
      this.node.active = false;
    }
  },
  getType() {
    return this.type;
  },
  onTouchItem(t) {
    if (this.canExchange() && !BattleMgr.isPause && !(this._touchId >= 0)) {
      var e = t.getTouches()[0];
      this._touchId = e.getID();
      this.exchangeTarget = null;
      this.node.zIndex += 1e3;
    }
  },
  getTouch(t) {
    var e = t.getTouches();
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (n.getID() == this._touchId) {
        return n;
      }
    }
  },
  getExchangeTarget(t) {
    if (t.x < -10) {
      return Match3Mgr.getGrid(this.row, this.col - 1);
    } else {
      if (t.x > 10) {
        return Match3Mgr.getGrid(this.row, this.col + 1);
      } else {
        if (t.y < -10) {
          return Match3Mgr.getGrid(this.row - 1, this.col);
        } else {
          if (t.y > 10) {
            return Match3Mgr.getGrid(this.row + 1, this.col);
          } else {
            return undefined;
          }
        }
      }
    }
  },
  onMoveItem(t) {
    var e = this.getTouch(t);
    if (e) {
      var i = e.getLocation();
      var n = e.getStartLocation();
      var o = i.sub(n);
      if (!this.exchangeTarget) {
        var s = this.getExchangeTarget(o);
        s && s.canExchange() && (this.exchangeTarget = s);
      }
      if (this.exchangeTarget) {
        if (this.exchangeTarget.col < this.col) {
          var r = this.exchangeTarget.originPos.x - this.originPos.x;
          var a = Math.max(r, o.x);
          a = Math.min(a, 0);
          this.node.x = this.originPos.x + a;
          this.exchangeTarget.node.x = this.exchangeTarget.originPos.x - a;
        } else if (this.exchangeTarget.col > this.col) {
          var l = this.exchangeTarget.originPos.x - this.originPos.x;
          var h = Math.min(l, o.x);
          h = Math.max(h, 0);
          this.node.x = this.originPos.x + h;
          this.exchangeTarget.node.x = this.exchangeTarget.originPos.x - h;
        } else if (this.exchangeTarget.row < this.row) {
          var c = this.exchangeTarget.originPos.y - this.originPos.y;
          var u = Math.max(c, o.y);
          u = Math.min(u, 0);
          this.node.y = this.originPos.y + u;
          this.exchangeTarget.node.y = this.exchangeTarget.originPos.y - u;
        } else if (this.exchangeTarget.row > this.row) {
          var g = this.exchangeTarget.originPos.y - this.originPos.y;
          var d = Math.min(g, o.y);
          d = Math.max(d, 0);
          this.node.y = this.originPos.y + d;
          this.exchangeTarget.node.y = this.exchangeTarget.originPos.y - d;
        }
      }
    }
  },
  onTouchEnd() {
    var t = this;
    this._touchId = -1;
    if (this.exchangeTarget) {
      if (this.exchangeTarget.type == this.type) {
        this.exchangeTarget.setToOriginPos(.1);
        this.exchangeTarget = null;
        return void this.setToOriginPos(.1, function () {
          t.node.zIndex -= 1e3;
        });
      }
      var e = Match3Mgr.getGridIndex(this.node.position);
      if (e[0] == this.exchangeTarget.row && e[1] == this.exchangeTarget.col) {
        return void Match3Mgr.tryExchangeGrid(this, this.exchangeTarget);
      } else {
        return this.exchangeTarget.setToOriginPos(.1), this.exchangeTarget = null, void this.setToOriginPos(.1, function () {
          t.node.zIndex -= 1e3;
        });
      }
    }
    this.exchangeTarget = null;
    this.setToOriginPos(.1, function () {
      t.node.zIndex -= 1e3;
    });
  },
  onAnimFinished() {
    this.type == GRID_TYPE.NONE && (this.node.active = false);
  },
  onScrewOver() {
    PhysicsMgr.removeGrid(this.row, this.col);
  },
  canExchange() {
    return this.type != GRID_TYPE.NONE && this.type != GRID_TYPE.WALL;
  }
});