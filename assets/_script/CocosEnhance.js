window.cc.Node.prototype.setGroup = function (t) {
  this.group = t;
  var e = this.children;
  for (var i = 0; i < e.length; ++i) {
    e[i].setGroup(t);
  }
};