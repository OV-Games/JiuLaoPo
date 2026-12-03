cc.Class({
  extends: cc.Component,
  finishTaskCount: null,
  totalTaskCount: null,
  isLoading: null,
  isGameStarted: null,
  properties: {
    progressBar: cc.ProgressBar,
    loadingTip: cc.Label,
    startGameBtn: cc.Node,
    logo: cc.Sprite,
    ttLogo: cc.SpriteFrame,
    wxLogo: cc.SpriteFrame,
    iosLogo: cc.SpriteFrame,
    companyLabel: cc.Label,
    authorNumberLabel: cc.Label,
    logoAnim: cc.Animation
  },
  onLoad() {
    Utils.replaceAPI();
    this.progressBar.progress = 0;
    this.isLoading = false;
    this.isGameStarted = false;
    cc.game.addPersistRootNode(this.node);
    this.node.zIndex = Define.UI_MAX_ZINDEX;
    this.totalTaskCount = AssetMgr.getBundleCount() + 2;
    this.finishTaskCount = 0;
    this.startGameBtn.active = false;
    this.loadingTip.string = "正在加载资源";
    GlobalEvent.on("PLAYER_DATA_LOADED", this.onPlayerDataLoaded, this);
    GlobalEvent.on("BUNDLE_LOADED", this.onBundleLoaded, this);
    GlobalEvent.on("SERVER_CONFIG_LOADED", this.onServerConfigLoaded, this);
    // this.companyLabel.string = PlatformUtils.getCompanyName();
    var t = PlatformUtils.getSoftwareAuthorNumber();
    // if (Utils.isStringNull(t)) {
    //   this.authorNumberLabel.node.active = false;
    // } else {
    //   this.authorNumberLabel.node.active = true;
    //   this.authorNumberLabel.string = "软著登记号：" + PlatformUtils.getSoftwareAuthorNumber();
    // }
    this.logoAnim.node.zIndex = Define.UI_MAX_ZINDEX + 1;
    this.logoAnim.node.active = true;
    this.logoAnim.on(cc.Animation.EventType.FINISHED, this.onLogoAnimFinished, this);
    this.logoAnim.play();
  },
  onLogoAnimFinished() {
    this.logoAnim.node.active = false;
    this.isLoading = true;
  },
  start() {
    this.updateLogo();
  },
  updateLogo() {
    switch (cc.sys.platform) {
      case cc.sys.WECHAT_GAME:
        this.logo.spriteFrame = this.wxLogo;
        break;
      case cc.sys.IPHONE:
      case cc.sys.IPAD:
        this.logo.spriteFrame = this.iosLogo;
        break;
      case cc.sys.BYTEDANCE_GAME:
      default:
        this.logo.spriteFrame = this.ttLogo;
    }
  },
  setLoadingTip(t) {
    this.loadingTip.string = t;
  },
  onPlayerDataLoaded() {
    this.finishTaskCount++;
    this.checkGameReady();
  },
  onBundleLoaded() {
    this.finishTaskCount++;
    this.checkGameReady();
  },
  onServerConfigLoaded() {
    this.checkGameReady();
  },
  getCurrMaxPercent() {
    if (this.finishTaskCount <= 0) {
      return 0;
    } else {
      return Math.min(1, this.finishTaskCount / this.totalTaskCount) - .1;
    }
  },
  update(t) {
    if (this.isLoading) {
      var e = this.getCurrMaxPercent();
      this.progressBar.progress < e && (this.progressBar.progress += Math.min(t, e - this.progressBar.progress));
    }
  },
  checkGameReady() {
    if (!this.isGameStarted && DataMgr.isAllDataLoaded && AssetMgr.isNessaseryBundleLoaded()) {
      if (!PlatformUtils.isSubBattleDuringCheck() || DataMgr.getServerConfig("feedback", 0)) {
        var t = PlatformUtils.getLaunchStageType();
        if (!Utils.isStringNull(t)) {
          if (!AssetMgr.isSubBattleReady()) {
            return;
          }
          if (this.startSubBattle(t, 999)) {
            return;
          }
        }
        if (!PlatformUtils.getLaunchSubGames() || AssetMgr.isMainSceneReady()) {
          if (GuideMgr.isGuideBattleOver()) {
            if (!AssetMgr.isMainSceneReady()) {
              return;
            }
          } else if (!AssetMgr.isBattleReady()) {
            return;
          }
          this.onGameReady();
        }
      } else {
        if (!AssetMgr.isSubBattleReady()) {
          return;
        }
        this.startSubBattle(PlatformUtils.getCheckSubBattleType(), 0);
      }
    }
  },
  onGameReady() {
    this.progressBar.progress = 1;
    PlatformUtils.log("onGameReady");
    this.onPressedStartGame();
  },
  onPressedStartGame() {
    var t = this;
    if (DataMgr.canPlay()) {
      this.isGameStarted = true;
      // if (!DataMgr.isGameMgr()) {
      //   var e = DataMgr.getServerConfig("ad_check", 0);
      //   if (e > 0 && EconomicMgr.getResource("ad_ticket") > e) {
      //     return void UiTipMgr.showTip("账号已被暂停使用，如有疑问请联系客服");
      //   }
      // }
      this.startGameBtn.active = false;
      var i = PlatformUtils.getLaunchSubGames();
      if (i && "paowu" != i) {
        this.loadScene(Define.SCENE_NAME.MAIN, function () {
          t.fadeOut();
        });
      } else if (GuideMgr.isGuideBattleOver()) {
        this.loadScene(Define.SCENE_NAME.MAIN, function () {
          t.fadeOut();
        });
      } else {
        GlobalEvent.emit("BEFORE_GOTO_BATTLE", Define.STAGE_TYPE.MAIN, 1);
        this.loadScene(Define.SCENE_NAME.BATTLE, function () {
          t.fadeOut();
          GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.MAIN, 1);
        });

        // this.OnSubBattle();


      }
    } else {
      UiTipMgr.showTip(LanguageMgr.getLocalizedString("login_tip1"));
    }
  },
  startSubBattle(t) {
    var e = this;
    if (DataMgr.canPlay()) {
      return this.isGameStarted = true, this.loadScene(Define.SUB_SCENE_NAME[t], function () {
        e.fadeOut();
        GlobalEvent.emit("START_BATTLE", t, 999);
      }), true;
    } else {
      return UiTipMgr.showTip("请更新到最新版本"), false;
    }
  },
  loadScene(t, e) {
    cc.director.loadScene(t, function () {
      GlobalEvent.emit("LOGIN_OVER", t);
      e && e();
    });
  },
  fadeOut() {
    var t = this;
    GlobalEvent.targetOff(this);
    cc.tween(this.node).to(.3, {
      opacity: 0
    }).call(function () {
      t.removeSelf();
    }).start();
    cc.tween(this.progressBarNode).to(.3, {
      opacity: 0
    }).start();
  },
  removeSelf() {
    cc.game.removePersistRootNode(this.node);
    this.node.destroy();
  },
  onDestroy() {
    GlobalEvent.off("PLAYER_DATA_LOADED", this.onPlayerDataLoaded, this);
    GlobalEvent.off("BUNDLE_LOADED", this.onBundleLoaded, this);
    GlobalEvent.off("SERVER_CONFIG_LOADED", this.onServerConfigLoaded, this);
  },
  OnSubBattle()
  {
    var t = this;
      // 先查看ConfigMgr有哪些可用方法
      // console.log("ConfigMgr methods:", Object.keys(ConfigMgr || {}));
            
      // 尝试使用更通用的方法
      var stageType = "sun"; // 你想要进入的副本类型
      var subStageIndex = 0; // 你想要进入的副本索引
      
      // 方法1：尝试使用StageMgr（从第一个代码片段看到StageMgr被使用）
      if (typeof StageMgr !== 'undefined') {
        // console.log("StageMgr:", StageMgr);
        
        // 尝试获取副本信息
        var stageInfo = StageMgr.getStageInfo && StageMgr.getStageInfo(stageType, subStageIndex);
        // console.log("Stage info from StageMgr:", stageInfo);
      }
      
      // 方法2：尝试通过DataMgr获取
      if (typeof DataMgr !== 'undefined') {
        // console.log("DataMgr methods:", Object.keys(DataMgr || {}));
        
        // 可能DataMgr有获取玩家副本数据的方法
        var playerSubStages = DataMgr.getPlayerSubStages && DataMgr.getPlayerSubStages();
        // console.log("Player sub stages:", playerSubStages);
      }
      
      // 方法3：查看第一个代码片段中的使用方式
      // 从第一个代码片段看到有：StageMgr[this.stageType + "_battle_time"]
      // 这可能意味着副本数据存储在StageMgr中
      
      // 方法4：尝试使用已知的有效副本类型
      // 从第一个代码片段看，副本类型可能是动态的，但我们可以尝试一些常见类型
      var possibleStageTypes = ["main", "sub", "sun", "moon", "star", "battle", "dungeon"];
      
      // 查找可用的场景名称
      var availableSceneNames = [];
      for (var key in Define.SUB_SCENE_NAME) {
        availableSceneNames.push(key);
      }
      // console.log("Available SUB_SCENE_NAME keys:", availableSceneNames);
      
      // 查找可用的场景
      var availableScenes = [];
      for (var key in Define.SCENE_NAME) {
        availableScenes.push(key + ": " + Define.SCENE_NAME[key]);
      }
      // console.log("Available SCENE_NAME:", availableScenes);
      
      // 选择第一个可用的副本类型
      var selectedStageType = null;
      for (var i = 0; i < possibleStageTypes.length; i++) {
        if (Define.SUB_SCENE_NAME[possibleStageTypes[i]]) {
          selectedStageType = possibleStageTypes[i];
          break;
        }
      }
      
      // 如果没有找到，使用默认的
      if (!selectedStageType) {
        selectedStageType = "main";
      }
      
      // 获取场景名称
      var sceneName = Define.SUB_SCENE_NAME[selectedStageType];
      if (!sceneName) {
        // 如果SUB_SCENE_NAME中没有，尝试从SCENE_NAME中找
        sceneName = Define.SCENE_NAME.SUB_BATTLE || "SubBattle";
      }
      
     //  console.log("Selected stageType:", selectedStageType, "sceneName:", sceneName);
      
      // 尝试获取有效的subStageIndex
      // 通常第一个可用的索引是0或1
      var validSubStageIndex = 0;
      
      // 可以先尝试0，如果不行再尝试1
      // 从引导代码看，使用的是1：GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.MAIN, 1);
      
      // 如果我们选择的是"main"类型，使用索引1（像引导那样）
      if (selectedStageType === "main") {
        validSubStageIndex = 1;
      }
      
      // console.log("Final params - stageType:", selectedStageType, "index:", validSubStageIndex, "scene:", sceneName);
      
      GlobalEvent.emit("BEFORE_GOTO_BATTLE", selectedStageType, validSubStageIndex);
      this.loadScene(sceneName, function () {
        t.fadeOut();
        GlobalEvent.emit("START_BATTLE", selectedStageType, validSubStageIndex);
      });
  }
});