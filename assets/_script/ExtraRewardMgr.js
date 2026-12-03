var $z1DataModule = require("DataModule");
cc.Class({
  extends: $z1DataModule,
  properties: {
    extra_reward_list: {
      visible: false,
      get() {
        return this.getDataByKey("extra_reward_list", []);
      }
    },
    video_total_times: {
      visible: false,
      get() {
        return this.getIntData("video_total_times", 0);
      },
      set(t) {
        this.setIntData("video_total_times", t, true);
      }
    }
  },
  onLoad() {
    this._super();
  },
  initDataKey() {
    this._super();
    this.addDataKey("extra_reward_list");
    this.addDataKey("video_total_times");
  },
  initData() {
    this._super();
    this.setDataByKey("extra_reward_list", []);
    this.initIntData("video_total_times", 0);
  },
  getExtraRewardTimes(t) {
    return this.extra_reward_list[t] || 0;
  },
  addExtraRewardTimes(t) {
    var e = this.getExtraRewardTimes(t) + 1;
    this.extra_reward_list[t] = e;
    this.video_total_times++;
    this.save();
  },
  getExtraReward(t, e) {
    var i = this;
    console.log("直接返回成功333++++++++");
    
    // 检查是否是抖音环境
    if (typeof tt === 'undefined' || !tt.createRewardedVideoAd) {
        console.warn("不是抖音环境，直接成功");
        LoadingMask.hide();
        i.addExtraRewardTimes(t);
        e.success && e.success();
        GlobalEvent.emit("WATCH_VIDEO_SUCCESS", t);
        return;
    }

    // console.warn("不是抖音环境，直接成功");
    // LoadingMask.hide();
    // i.addExtraRewardTimes(t);
    // e.success && e.success();
    // GlobalEvent.emit("WATCH_VIDEO_SUCCESS", t);
    // return;

    LoadingMask.show();
    
    // 使用节点查找方式获取 DouyinRewardedAd 实例
    const findDouyinRewardedAd = () => {
        let adNode = cc.find('DouyinRewardedAd');
        if (!adNode) {
            adNode = cc.find('Canvas/DouyinRewardedAd');
        }
        if (!adNode) {
            // 遍历常驻节点
            const persistNodes = cc.game._persistRootNodes || [];
            for (let node of persistNodes) {
                if (node.getComponent('DouyinRewardedAd')) {
                    adNode = node;
                    break;
                }
            }
        }
        return adNode ? adNode.getComponent('DouyinRewardedAd') : null;
    };
    
    const adInstance = findDouyinRewardedAd();
    
    if (adInstance && adInstance.showRewardedAd) {
        console.log("找到 DouyinRewardedAd 实例，播放激励视频");
        
        // 直接使用 showRewardedAd 方法，它有完整的成功/失败处理
        adInstance.showRewardedAd(function(success) {
            if (success) {
                // 成功回调
                console.log("激励视频播放成功");
                LoadingMask.hide();
                i.addExtraRewardTimes(t);
                e.success && e.success();
                GlobalEvent.emit("WATCH_VIDEO_SUCCESS", t);
            } else {
                console.log("激励视频播放失败或未完整播放");
                LoadingMask.hide();
                e && e.fail && e.fail();
                var n = LanguageMgr.getLocalizedString("tip_no_video");
                Utils.showTip(n);
            }
        });
        
    } else {
        console.warn("未找到 DouyinRewardedAd 实例或 showRewardedAd 方法不存在");
        LoadingMask.hide();
        e && e.fail && e.fail();
        var n = LanguageMgr.getLocalizedString("tip_no_video");
        Utils.showTip(n);
    }
}
});