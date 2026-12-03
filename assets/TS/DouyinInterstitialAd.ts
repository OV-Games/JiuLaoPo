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
export default class DouyinInterstitialAd extends cc.Component {

    public static instance: DouyinInterstitialAd = null;

    @property
    adUnitId: string = ''; // 在编辑器中设置你的广告位ID

    @property
    cdTime: number = 60; // CD时间，单位：秒，默认60秒

    private adInstance: any = null;
    private isAdReady: boolean = false;
    private lastPlayTime: number = 0; // 上次播放时间戳
    private isInCD: boolean = false; // 是否在CD中
    private cdTimer: number = 0; // CD计时器

    constructor() {
        super();
        DouyinInterstitialAd.instance = this;
       
    }

    onLoad() {
        // this.initInterstitialAd();
    }

    start() {

    }

    update(dt: number) {
        // 更新CD计时
        if (this.isInCD) {
            this.cdTimer -= dt;
            if (this.cdTimer <= 0) {
                this.isInCD = false;
                this.cdTimer = 0;
                console.log('广告CD结束');
              
            }
        }
    }

    /**
     * 初始化插屏广告
     */
    private initInterstitialAd() {
        // 检查是否是抖音环境
        if (typeof tt === 'undefined' || !tt.createInterstitialAd) {
            console.warn('不是抖音环境，广告功能不可用');
            return;
        }

        if (!this.adUnitId) {
            console.error('请设置广告位ID');
            return;
        }

        try {
            // 创建插屏广告实例
            this.adInstance = tt.createInterstitialAd({
                adUnitId: this.adUnitId
            });

            // 监听广告加载成功
            this.adInstance.onLoad(() => {
                console.log('抖音插屏广告加载成功');
                this.isAdReady = true;
               
            });

            // 监听广告错误
            this.adInstance.onError((err: any) => {
                console.error('抖音插屏广告加载失败', err);
                this.isAdReady = false;
              
            });

            // 监听广告关闭
            this.adInstance.onClose(() => {
                console.log('抖音插屏广告关闭');
                this.isAdReady = false;
                // 广告关闭后开始CD计时
                this.startCD();
                // 重新加载广告
                this.loadAd();
            });

            // 初始加载广告
            this.loadAd();

        } catch (error) {
            console.error('初始化插屏广告异常', error);
        }
    }

    /**
     * 开始CD计时
     */
    private startCD() {
        this.lastPlayTime = Date.now();
        this.isInCD = true;
        this.cdTimer = this.cdTime;
        console.log(`广告进入CD，${this.cdTime}秒后可再次播放`);
       
    }

    /**
     * 检查是否在CD中
     */
    public isInCoolDown(): boolean {
        return this.isInCD;
    }

    /**
     * 获取剩余CD时间
     */
    public getRemainingCDTime(): number {
        return Math.max(0, Math.ceil(this.cdTimer));
    }

   

    /**
     * 加载广告
     */
    private loadAd() {
        if (this.adInstance && !this.isInCD) {
            this.adInstance.load()
                .then(() => {
                    console.log('广告开始加载');
                })
                .catch((err: any) => {
                    console.error('广告加载失败', err);
                    this.isAdReady = false;
                   
                });
        }
    }

    /**
     * 显示插屏广告
     * @returns 是否成功展示
     */
    public async showInterstitialAd(): Promise<boolean> {
        return new Promise((resolve) => {
            // 检查CD状态
            if (this.isInCD) {
                const remainingTime = this.getRemainingCDTime();
                console.warn(`广告在CD中，剩余${remainingTime}秒`);
                resolve(false);
                return;
            }

            if (!this.adInstance) {
                console.warn('广告实例未创建');
                resolve(false);
                return;
            }

            if (!this.isAdReady) {
                console.warn('广告未就绪');
                resolve(false);
                return;
            }

            try {
                this.adInstance.show()
                    .then(() => {
                        console.log('插屏广告展示成功');
                        resolve(true);
                    })
                    .catch((err: any) => {
                        console.error('插屏广告展示失败', err);
                        resolve(false);
                    });
            } catch (error) {
                console.error('展示广告异常', error);
                resolve(false);
            }
        });
    }

    /**
     * 检查广告是否就绪（包括CD状态）
     */
    public isAdLoaded(): boolean {
        return this.isAdReady && !this.isInCD;
    }

    /**
     * 强制重置CD（用于调试或特殊情况）
     */
    public resetCD() {
        this.isInCD = false;
        this.cdTimer = 0;
        this.lastPlayTime = 0;
        console.log('广告CD已重置');
      
    }

    /**
     * 手动重新加载广告
     */
    public reloadAd() {
        if (!this.isInCD) {
            this.loadAd();
        }
    }

    /**
     * 示例：在按钮点击时显示广告
     */
    public onShowAdButtonClick() {
        console.log("显示插屏2++++++++++");
        if (this.isInCD) {
            const remainingTime = this.getRemainingCDTime();
            console.log(`广告CD中，请等待${remainingTime}秒`);
            // 这里可以给用户提示
            return;
        }
        console.log("显示插屏3++++++++++");
        this.showInterstitialAd().then(success => {
            if (success) {
                console.log('广告展示成功，给予奖励或执行后续逻辑');
                // 这里可以添加广告展示成功后的逻辑
            } else {
                console.log('广告展示失败，执行备用逻辑');
                // 这里可以添加广告失败时的备用逻辑
            }
        });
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
        this.isInCD = false;
    }
}