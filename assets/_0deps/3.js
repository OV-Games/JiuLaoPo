// isarray
var i = {}.toString;
  module.exports = Array.isArray || function (t) {
    return "[object Array]" == i.call(t);
  };