// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

// 声明抖音全局对象
declare const tt: any;

@ccclass
export default class DouyinRewardedAd extends cc.Component {

    public static instance: DouyinRewardedAd = null;

    @property
    adUnitId: string = ''; // 在编辑器中设置你的广告位ID

    private adInstance: any = null;
    private isAdReady: boolean = false;
    private rewardCallback: ((success: boolean) => void) | null = null;
    private isShowingAd: boolean = false;

    constructor() {
        super();
        DouyinRewardedAd.instance = this;
    }

    onLoad() {
       
        
        cc.game.addPersistRootNode(this.node);
       
        // this.initRewardedAd();

       

    }

    /**
     * 初始化激励视频广告
     */
    public initRewardedAd() {
        // 检查是否是抖音环境
        if (typeof tt === 'undefined' || !tt.createRewardedVideoAd) {
            console.warn('DDD不是抖音环境，激励视频广告功能不可用');
            return;
        }

        if (!this.adUnitId) {
            console.error('请设置激励视频广告位ID');
            return;
        }
        console.log("初始化激励....."+this.adUnitId);
        try {
            // 创建激励视频广告实例
            this.adInstance = tt.createRewardedVideoAd({
                adUnitId: this.adUnitId
            });

            // 监听广告加载成功
            this.adInstance.onLoad(() => {
                console.log('DDD抖音激励视频广告加载成功');
                this.isAdReady = true;
            });

            // 监听广告错误
            this.adInstance.onError((err: any) => {
                console.error('DDD抖音激励视频广告加载失败', err);
                this.isAdReady = false;
                // 加载失败后3秒重试
                this.scheduleOnce(() => {
                    this.loadAd();
                }, 3);
            });

            // 监听广告关闭
            this.adInstance.onClose((res: any) => {
                console.log('DDD抖音激励视频广告关闭', res);
                this.isShowingAd = false;
                
                // 判断是否应该发放奖励
                const shouldReward = res && res.isEnded;
                if (this.rewardCallback) {
                    this.rewardCallback(shouldReward);
                    this.rewardCallback = null;
                }
                
                // 广告关闭后重新加载
                this.loadAd();
            });

            // 初始加载广告
            this.loadAd();

        } catch (error) {
            console.error('初始化激励视频广告异常', error);
        }
    }

    /**
     * 加载广告
     */
    private loadAd() {
        if (this.adInstance) {
            this.adInstance.load()
                .then(() => {
                    console.log('激励视频广告开始加载+++++');
                })
                .catch((err: any) => {
                    console.error('激励视频广告加载失败', err);
                    this.isAdReady = false;
                });
        }
    }

    /**
     * 显示激励视频广告
     * @param onReward 奖励回调函数
     * @returns 是否成功展示
     */
     public showRewardedAd(onReward: (success: boolean) => void): void {
        if (!this.adInstance) {
            console.warn('DDD激励视频广告实例未创建');
            onReward(false);  // 确保调用失败回调
            return;
        }
    
        // if (!this.isAdReady) {
        //     console.warn('DDD激励视频广告未就绪');
        //     onReward(false);  // 确保调用失败回调
        //     return;
        // }
    
        if (this.isShowingAd) {
            console.warn('DDD激励视频广告正在展示中');
            onReward(false);  // 确保调用失败回调
            return;
        }
    
        // 设置奖励回调
        this.rewardCallback = onReward;
    
        try {
            this.isShowingAd = true;
            this.adInstance.show()
                .then(() => {
                    console.log('DDD激励视频广告展示成功');
                })
                .catch((err: any) => {
                    console.error('DDD激励视频广告展示失败', err);
                    this.isShowingAd = false;
                    // 确保调用失败回调
                    if (this.rewardCallback) {
                        this.rewardCallback(false);
                        this.rewardCallback = null;
                    }
                });
        } catch (error) {
            console.error('DDD展示激励视频广告异常', error);
            this.isShowingAd = false;
            // 确保调用失败回调
            if (this.rewardCallback) {
                this.rewardCallback(false);
                this.rewardCallback = null;
            }
        }
    }

    /**
     * 简化版的播放激励视频方法
     * @param onSuccess 成功回调
     */
    public playVideo(onSuccess: () => void): void {
        console.log('DDD简化版的播放激励视频方法');
        this.showRewardedAd((success: boolean) => {
            if (success) {
                onSuccess();
            } else {
                console.log('DDD激励视频广告未完整播放，不发放奖励');
                // 可以在这里添加用户提示
                // this.showToast('请完整观看广告');
            }
        });
    }

    /**
     * 检查广告是否就绪
     */
    public isAdLoaded(): boolean {
        return this.isAdReady && !this.isShowingAd;
    }

    /**
     * 手动重新加载广告
     */
    public reloadAd() {
        this.loadAd();
    }

    /**
     * 销毁时清理广告实例
     */
    onDestroy() {
        if (this.adInstance) {
            this.adInstance.destroy?.();
            this.adInstance = null;
        }
        this.isAdReady = false;
        this.rewardCallback = null;
    }
}