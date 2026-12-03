var cc_Intersection = cc.Intersection;
var n = cc.Enum({
  None: 0,
  CollisionEnter: 1,
  CollisionStay: 2,
  CollisionExit: 3
});
function r(t, e) {
  this.collider1 = t;
  this.collider2 = e;
  this.touching = false;
  var n = t instanceof cc.BoxCollider || t instanceof cc.PolygonCollider;
  var r = e instanceof cc.BoxCollider || e instanceof cc.PolygonCollider;
  var o = t instanceof cc.CircleCollider;
  var a = e instanceof cc.CircleCollider;
  if (n && r) {
    this.testFunc = cc_Intersection.polygonPolygon;
  } else if (o && a) {
    this.testFunc = cc_Intersection.circleCircle;
  } else if (n && a) {
    this.testFunc = cc_Intersection.polygonCircle;
  } else if (o && r) {
    this.testFunc = cc_Intersection.polygonCircle;
    this.collider1 = e;
    this.collider2 = t;
  } else {
    cc.errorID(6601, cc.js.getClassName(t), cc.js.getClassName(e));
  }
}
r.prototype.test = function () {
  var t = this.collider1.world;
  var e = this.collider2.world;
  return !!t.aabb.intersects(e.aabb) && (this.testFunc === cc_Intersection.polygonPolygon ? this.testFunc(t.points, e.points) : this.testFunc === cc_Intersection.circleCircle ? this.testFunc(t, e) : this.testFunc === cc_Intersection.polygonCircle && this.testFunc(t.points, e));
};
r.prototype.updateState = function () {
  var t = this.test();
  var e = n.None;
  if (t && !this.touching) {
    this.touching = true;
    e = n.CollisionEnter;
  } else if (t && this.touching) {
    e = n.CollisionStay;
  } else if (!t && this.touching) {
    this.touching = false, e = n.CollisionExit;
  }
  return e;
};
r.CollisionType = n;
module.exports = r;