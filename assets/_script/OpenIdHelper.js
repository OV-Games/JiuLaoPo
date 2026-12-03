var i = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
var n = i.length;
var r = {
  random(t, e) {
    switch (arguments.length) {
      case 1:
        if (0 == t) {
          return 0;
        } else {
          return parseInt(Math.random() * t + 1, 10);
        }
      case 2:
        return parseInt(Math.random() * (e - t + 1) + t, 10);
      default:
        return 0;
    }
  },
  getRandomCharStr(t) {
    var e = "";
    for (var r = 0; r < t; r++) {
      var o = this.random(0, n - 1);
      e += i[o];
    }
    return e;
  },
  generateOpenId() {
    var t = new Date().getTime() % 1e11;
    for (var e = ""; t >= n;) {
      e = i[t % n] + e;
      t /= n;
      t = Math.floor(t);
    }
    var r = e.length;
    return this.getRandomCharStr(16 - r) + e;
  }
};
module.exports = r;