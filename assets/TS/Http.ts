
const {ccclass, property} = cc._decorator;
import { AppData } from './AppData';
@ccclass
export  class Http extends cc.Component {


    static headers = {"Content-Type": "application/x-www-form-urlencoded"};
   
    private static async send(method, path, data = null) {
        return new Promise<any>((resolve, reject) => {
            var xhr = new XMLHttpRequest();
            xhr.withCredentials = false;
            xhr.timeout = 5000;
            if(path=='/fb-passport/applet')
            {
                console.log("10秒超时..");
                xhr.timeout = 10000;
            }
            var str = "?";
            // if (method != 'POST' && method != 'PUT') {
                for (var k in data) {
                    if (str != "?") {
                        str += "&";
                    }
                    str += k + "=" + data[k];
                }
            // }
            if (str == "?") 
                str = "";

            var requestURL =AppData.instance.url + path + encodeURI(str);
            //console.log(requestURL+'..'+path+'...'+encodeURI(str));
            xhr.open(method, requestURL, true);
            
            // xhr.setRequestHeader('x-ca-timestamp', (new Date()).toISOString());
            for (let key in this.headers) {
                xhr.setRequestHeader(key, this.headers[key]);
            }
            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4 && (xhr.status >= 200 && xhr.status < 300)) {
                    try {
                        let ret = JSON.parse(xhr.responseText);
                        resolve(ret);
                    } catch (e) {
                         console.error("err:" + e);
                    }
                }
            };
            //console.log("发送：",data);
            // xhr.send(JSON.stringify(data));
            xhr.send(data);
            //xhr.send(method == 'GET' ||method == 'POST' || method == 'PUT' && data ? JSON.stringify(data) : null);
        })
    }
    public static async get(path, data=null) {
        // console.log("发送的数据:",data)
         return this.send('GET', path, data);
    }
    public static async post(path, data=null) {
        return this.send('POST', path, data);
    }

    // /**
    //  * 登录，分第一步，第二步
    //  */
    // public static async Login(loginData) {
    //     //console.log("发送的数据:",loginData)
    //     let ret = await  Http.post(AppEnum.RPC.applet,loginData);
    //     //console.log("服务器返回的数据：",ret)
    //     return ret;
    // }


}

