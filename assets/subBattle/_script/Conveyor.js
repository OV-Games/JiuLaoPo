cc.Class({
  extends: cc.Component,
  properties: {
    tangentSpeed: 150
  },
  onPreSolve(t) {
    t.setTangentSpeed(this.tangentSpeed);
  }
});