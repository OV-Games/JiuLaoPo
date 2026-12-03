(function () {
  var t = window.cc;
  t.director.gameSpeed = 1;
  var e = t.Director.prototype.calculateDeltaTime;
  t.director.calculateDeltaTime = function (t) {
    e.call(this, t);
    this._deltaTime *= this.gameSpeed;
  };
})();