var $z1DataMgr = require("DataMgr");
cc.Class({
  extends: $z1DataMgr,
  noticeVersion: null,
  properties: {},
  canPlay() {
    return true;
  },
  needShowFeedback() {
    return true;
  }
});