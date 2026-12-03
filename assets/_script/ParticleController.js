cc.Class({
  extends: cc.Component,
  properties: {},
  getParticle(t) {
    var e = cc.find(t, this.node);
    if (e) {
      return e.getComponent(cc.ParticleSystem);
    }
    cc.error("Set particle value error: no path", t, this.node.name);
  },
  setValue(t, e, i) {
    var n = this.getParticle(t);
    n && (n[e] = i);
  },
  setVec2Value(t, e, i, n) {
    var r = this.getParticle(t);
    r && (r[e] = cc.v2(i, n));
  },
  setVec3Value(t, e, i, n, r) {
    var o = this.getParticle(t);
    o && (o[e] = cc.v3(i, n, r));
  },
  setVec4Value(t, e, i, n, r, o) {
    var a = this.getParticle(t);
    a && (a[e] = cc.color(i, n, r, o));
  }
});