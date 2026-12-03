cc.Class({
  extends: cc.Component,
  dataSet: null,
  properties: {},
  start() {},
  setDataSet(t, e) {
    undefined === e && (e = null);
    this.dataSet = t;
    this.onPressCallBack = e;
  },
  getCount() {
    return this.dataSet.length;
  },
  getItem(t) {
    return this.dataSet[t];
  },
  getView(t, e) {
    this.updateView(t, e);
    return t;
  },
  updateView(t, e) {
    var i = t.getComponent("ListItem");
    i && i.setData(this.getItem(e), e, this.onPressCallBack);
  }
});