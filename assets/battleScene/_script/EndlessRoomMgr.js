var $z1RoomMgr$$1 = require("RoomMgr");
cc.Class({
  extends: $z1RoomMgr$$1,
  properties: {},
  getRoomConfig(t) {
    return ConfigMgr.getEndlessRoomConfig(t);
  }
});