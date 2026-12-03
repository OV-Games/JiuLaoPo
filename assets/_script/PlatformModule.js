cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad() {
    var t = "common";
    switch (cc.sys.platform) {
      case cc.sys.ANDROID:
        t = "android";
        break;
      case cc.sys.IPHONE:
      case cc.sys.IPAD:
        t = "ios";
        break;
      case cc.sys.WECHAT_GAME:
        t = "undefined" != typeof KSGameGlobal ? "ks" : "wechat";
        break;
      case cc.sys.BYTEDANCE_GAME:
        t = "tt";
    }
    var e = this.node.name;
    var i = Define.PLATFORM_SCRIPT_CONFIG[t][e];
    if (Utils.isStringNull(i)) {
      t = "common";
      i = Define.PLATFORM_SCRIPT_CONFIG[t][e];
    }
    this.addComponent(i);
  }
});