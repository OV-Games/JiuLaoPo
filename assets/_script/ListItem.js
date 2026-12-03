cc.Class({
  extends: cc.Component,
  properties: {},
  setData(t, e, i) {
    this.data = t;
    this.index = e;
    this.onPressCallBack = i;
    this.onSetData();
  },
  onSetData() {},
  onPress() {
    this.onPressCallBack && this.onPressCallBack();
  }
});