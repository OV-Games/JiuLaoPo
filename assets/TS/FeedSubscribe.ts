import DouyinRewardedAd from "./DouyinRewardedAd";

const {ccclass, property} = cc._decorator;

// 声明抖音全局对象
declare const tt: any;

@ccclass
export default class FeedSubscribe extends cc.Component {

    public static instance: FeedSubscribe = null;
    public showTime = 0;
    public showBool = false;
    
    // 存储上次弹订阅的时间戳
    private lastSubscribeTimeKey = 'lastSubscribeTime';
    // 存储是否是第一次弹订阅
    private hasShownSubscribeKey = 'hasShownSubscribe';
    // 存储上次进入游戏的时间（用于记录但不覆盖弹订阅时间）
    private lastEnterTimeKey = 'lastEnterGameTime';
    // 24小时的时间间隔（毫秒）
    private readonly TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

    constructor() {
        super();
    }

    onLoad() {
        // 在这里设置单例，确保只有一个实例
        if (FeedSubscribe.instance === null) {
            FeedSubscribe.instance = this;
            cc.game.addPersistRootNode(this.node);
        } else {
            this.node.destroy();
            return;
        }
        
        this.showTime++;
        cc.systemEvent.on('CALL_FEED_SUBSCRIBE_CHECK', this.OnCheckFeedSubscribeStatus, this);
        cc.systemEvent.on('CALL_ONADDNUM', this.OnAddNum, this);
        
        // 记录进入游戏时间（不覆盖弹订阅时间）
        this.updateEnterTimeOnly();
    }

    start() {
        this.OnLogin();
    }

    onDestroy() {
        // 移除事件监听
        cc.systemEvent.off('CALL_FEED_SUBSCRIBE_CHECK', this.OnCheckFeedSubscribeStatus, this);
        cc.systemEvent.off('CALL_ONADDNUM', this.OnAddNum, this);
        
        // 清理单例引用
        if (FeedSubscribe.instance === this) {
            FeedSubscribe.instance = null;
        }
    }

    // 登录抖音
    OnLogin() {
        // 检查是否是抖音环境
        if (typeof tt === 'undefined' || !tt.createRewardedVideoAd) {
            console.log("PC环境下直接返回++++");
            return;
        }
        
        const _self = this;  // 保存 this 引用
        tt.login({
            force: true,
            success(res) {
                console.log(`login 调用成功${res.code} ${res.anonymousCode}`);
                // _self.OnCheckFeedSubscribeStatus();
                DouyinRewardedAd.instance.initRewardedAd();
                _self.OnLaunchOption();

                // 延时1秒执行 OnReportScene
                setTimeout(() => {
                    console.log("延时1秒执行 OnReportScene++++");
                    _self.OnReportScene();
                }, 1500);  // 1000毫秒 = 1秒


                // _self.OnReportScene();
            },
            fail(res) {
                console.log(`login 调用失败`);
            },
        });
    }

    update(dt) {
        // 可以在这里添加定时检查逻辑，如果需要的话
    }

    OnAddNum() { 
        this.showTime++;
        console.log('次数1+++++' + this.showTime);
    }

    // 查询全场景订阅状态
    OnCheckFeedSubscribeStatus() {  
        this.showTime++;
        if (this.showTime <= 2) {
            console.log('次数不够，不弹订阅+++++++++');
            return;
        }
        
        // 检查是否可以弹出订阅
        if (!this.checkCanShowSubscribe()) {
            console.log('条件不满足，不弹订阅+++++++++');
            return;
        } else {
            console.log('条件满足，可以弹订阅了+++++++++');
            // 标记已经弹过订阅
            this.setHasShownSubscribe(true);
            // 更新弹订阅的时间，重置24小时计时
            this.updateLastSubscribeTime();
        }
        
        console.log("查询全场景订阅状态++++");
        // 检查是否是抖音环境
        if (typeof tt === 'undefined' || !tt.createRewardedVideoAd) {
            console.log("PC环境++++");
            return;
        }
        
        const _self = this;  // 保存 this 引用
        tt.checkFeedSubscribeStatus({
            type: "play",
            allScene: true,
            success(res) {
                console.log(res.status)
                if (!res.status) {
                    console.log("还没订阅....");
                    _self.FeedTest();
                } else {
                    console.log("已经订阅了....");
                }
            },
            fail(res) {
                console.log(res.errMsg)
            },
        })
    }

    // 发起全场景订阅
    public FeedTest() { 
        this.showBool = true;
        console.log("发起全场景订阅++++++");
        tt.requestFeedSubscribe({
            type: "play",
            scene: 2,
            contentIDs: ["CONTENT12605390594"],
            success(res) {
                console.log("订阅成功：" + res.success)
            },
            fail(res) {
                console.log("订阅失败：" + res.errMsg)
            },
        })
    }

    // 获取启动参数
    OnLaunchOption() {
        var options = tt.getLaunchOptionsSync();
        console.log("获取启动参数:" + options);
    }

    // 上报场景加载完...
    public OnReportScene() {
        // 检查是否是抖音环境
        if (typeof tt === 'undefined' || !tt.createRewardedVideoAd) {
            console.log("PC环境下直接返回++++");
            return;
        }
        
        const _self = this;  // 保存 this 引用
        console.log("上报场景加载完...");
        tt.reportScene({
            sceneId: 7001,
            costTime: 100,
            success(res) {
                // 上报接口执行完成后的回调，用于检查上报数据是否符合预期
                console.log("上报接口执行完成后的回调:" + res)
                _self.OnStoreFeedData();
            },
            fail(res) {
                // 上报报错时的回调，用于查看上报错误的原因：如参数类型错误等
                console.log("上报报错时的回调:" + res)
            }
        })
    }

    private OnStoreFeedData() {
        console.log("抖音服务器直流++++++++++++");
        
        tt.storeFeedData({
            scene: 2, // 离线或者体力
            contentID: "CONTENT12605390594",
            leftValue: "timeStampMs",
            operator: ">=",
            // 设置为10分钟前的时间戳
            rightValue: this.GetPastTimestampMs(1).toString(), // 1分钟后的时间戳
            status: 1,
            extra: "extra",
            success: (res) => {
                console.log(`抖音服务器直流上报成功storeFeedData success: ${res}`);
            },
            fail: (errorInfo) => {
                // console.error('抖音服务器直流上报失败错误对象详细内容:');
                console.error('抖音服务器直流上报失败错误对象详细内容:', errorInfo.errMsg);
                // console.error('errCode:', errorInfo.errCode);
                // console.error('完整对象:', JSON.stringify(errorInfo));
            }
        });
        
        console.log("抖音服务器直流使用 storeFeedData 方法，并设置回调!");
    }
    
    // 获取过去某个时间点的时间戳
    private GetPastTimestampMs(minutesAgo: number): number {
        return Date.now() - minutesAgo * 60 * 1000;
    }
    
    // 获取上次弹订阅的时间
    private getLastSubscribeTime(): number {
        const timeStr = cc.sys.localStorage.getItem(this.lastSubscribeTimeKey);
        if (timeStr) {
            return parseInt(timeStr, 10);
        }
        return 0;
    }
    
    // 获取上次进入游戏的时间（仅记录用）
    private getLastEnterTime(): number {
        const timeStr = cc.sys.localStorage.getItem(this.lastEnterTimeKey);
        if (timeStr) {
            return parseInt(timeStr, 10);
        }
        return 0;
    }
    
    // 更新上次弹订阅的时间（仅在弹订阅时更新）
    private updateLastSubscribeTime(): void {
        const currentTime = Date.now();
        cc.sys.localStorage.setItem(this.lastSubscribeTimeKey, currentTime.toString());
        console.log(`更新弹订阅时间: ${currentTime}`);
    }
    
    // 仅更新进入游戏时间（不覆盖弹订阅时间）
    private updateEnterTimeOnly(): void {
        const currentTime = Date.now();
        cc.sys.localStorage.setItem(this.lastEnterTimeKey, currentTime.toString());
        console.log(`记录进入游戏时间: ${currentTime}（不用于24小时计算）`);
    }
    
    // 设置是否已经弹过订阅
    private setHasShownSubscribe(hasShown: boolean): void {
        cc.sys.localStorage.setItem(this.hasShownSubscribeKey, hasShown ? 'true' : 'false');
        console.log(`设置弹过订阅状态: ${hasShown}`);
    }
    
    // 获取是否已经弹过订阅
    private getHasShownSubscribe(): boolean {
        const shown = cc.sys.localStorage.getItem(this.hasShownSubscribeKey);
        return shown === 'true';
    }
    
    /**
     * 判断是否满足24小时间隔（基于上次弹订阅的时间）
     * @returns {boolean} true-满足24小时，false-不满足24小时
     */
    public On24Time(): boolean {
        const lastSubscribeTime = this.getLastSubscribeTime();
        const currentTime = Date.now();
        
        console.log(`上次弹订阅时间: ${lastSubscribeTime}, 当前时间: ${currentTime}`);
        
        // 如果没有上次弹订阅的记录，说明从未弹过订阅
        if (lastSubscribeTime === 0) {
            console.log("从未弹过订阅");
            return true; // 可以弹订阅
        }
        
        // 计算时间差
        const timeDiff = currentTime - lastSubscribeTime;
        console.log(`距离上次弹订阅间隔: ${timeDiff}ms, 24小时需要: ${this.TWENTY_FOUR_HOURS}ms`);
        
        // 判断是否超过24小时
        const isOver24Hours = timeDiff >= this.TWENTY_FOUR_HOURS;
        
        if (isOver24Hours) {
            console.log("已经满足24小时间隔");
        } else {
            const remainingHours = (this.TWENTY_FOUR_HOURS - timeDiff) / (60 * 60 * 1000);
            console.log(`还需要等待: ${remainingHours.toFixed(2)} 小时`);
        }
        
        return isOver24Hours;
    }
    
    /**
     * 检查是否可以弹出订阅
     * 新用户第一次进入：允许弹出
     * 老用户：需要满足24小时间隔
     * @returns {boolean} true-可以弹出，false-不可以弹出
     */
    public checkCanShowSubscribe(): boolean {
        const hasShownSubscribe = this.getHasShownSubscribe();
        console.log(`是否弹过订阅: ${hasShownSubscribe}`);
        
        // 如果从未弹过订阅，新用户，直接允许
        if (!hasShownSubscribe) {
            console.log("新用户第一次，允许弹订阅");
            return true;
        }
        
        // 弹过订阅的老用户，需要检查24小时（基于上次弹订阅的时间）
        return this.On24Time();
    }
    
    /**
     * 检查并重置时间（如果满足24小时）
     * @returns {boolean} true-满足24小时并已重置，false-不满足24小时
     */
    public checkAndResetIf24Hours(): boolean {
        // 检查是否可以弹出订阅
        if (this.checkCanShowSubscribe()) {
            // 满足条件，更新弹订阅时间为当前时间
            this.updateLastSubscribeTime();
            // 标记已经弹过订阅
            this.setHasShownSubscribe(true);
            return true;
        }
        return false;
    }
}