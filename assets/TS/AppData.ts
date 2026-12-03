
const {ccclass, property} = cc._decorator;

@ccclass
export  class AppData extends cc.Component {
    public static instance: AppData = null;
   
    
    /**正式环境 */
    public url = 'https://egg.yiyuanda.top/index.php';
  
    /**本地缓存数据,都放这里 */
    public loadData={
        /** 音效设置*/
        gamecode:false,
    }

   


    constructor() {
       
        super();
        AppData.instance = this;
        //console.log(  "初始化1...");
       
    }
    
    protected onLoad(): void {
        console.log(  "AppData初始化...");
        this.LoadData();
    }
   
    /**
    * 数据加载
    */
    private LoadData() {
       
        var self = this.loadData;
        var userData = cc.sys.localStorage.getItem('userData');
        // console.log("数据加载1...",userData);
        if (userData && userData != "") {
            var json = JSON.parse(userData);
            for (var key in json) {
                // console.log("数据加载2readData " + key);
                self[key] = json[key];
            }
        }
        
    }
    /**
    * 数据保存
    */
    public SaveData() {
        
        // console.log("数据保存...",JSON.stringify(this.loadData));
        cc.sys.localStorage.setItem('userData', JSON.stringify(this.loadData));
    }


}

