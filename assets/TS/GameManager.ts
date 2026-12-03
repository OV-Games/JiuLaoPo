const { ccclass } = cc._decorator;

@ccclass
export class SimpleMonitor extends cc.Component {
    onLoad() {
        // cc.game.addPersistRootNode(this.node);
        
        // // 开启内置统计面板（按Ctrl+Shift+L显示/隐藏）
        // cc.debug.setDisplayStats(true);
        
        // // 只输出FPS到控制台
        // this.schedule(() => {
        //     const fps = cc.game['_frameRate'] || 0;
        //     console.log(`FPS: ${Math.floor(fps)}`);
        // }, 1.0);
    }
}