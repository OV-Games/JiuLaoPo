var $z1NavigationPage = require("NavigationPage");
cc.Class({
  extends: $z1NavigationPage,
  properties: {
    heroRoot: cc.Node,
    recordLabel: cc.Label
  },
  onLoad() {
    this.StageMgr = Utils.getRootModel("StageMgr");
    this.ConfigMgr = Utils.getRootModel("ConfigMgr");
    this.CardMgr = Utils.getRootModel("CardMgr");
    this.EnergyMgr = Utils.getRootModel("EnergyMgr");
    this.heroList = [];
    GlobalEvent.on("CARD_SET_BATTLE", this.UpdateHeros, this);
    GlobalEvent.on("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.UpdateHeros, this);
  },
  onOpened() {
    this.UpdateStageRecord();
    this.UpdateHeros();
  },
  UpdateStageRecord() {
    var t = this.StageMgr.getEndlessRecord();
    this.recordLabel.string = LanguageMgr.getLocalizedString("wave_str", [t]);
  },
  RemoveHeros() {
    for (var t = 0; t < this.heroRoot.children.length; t++) {
      this.heroRoot.children[t].active = false;
    }
    for (var e = 0; e < this.heroList.length; e++) {
      var i = this.heroList[e];
      this.StageMgr.uiPool.putObj("Role", i);
      this.heroRoot.children[e].active = false;
    }
    this.heroList.length = 0;
  },
  UpdateHeros() {
    this.RemoveHeros();
    if (AssetMgr.isBundleLoaded(Define.BUNDLE.SPINE)) {
      var t = this.CardMgr.battle_card_list;
      for (var e = 0; e < t.length; e++) {
        var i = t[e];
        var o = this.ConfigMgr.getCardConfig(i);
        if (o) {
          var n = o.level1;
          this.loadRoleSpine(n, this.heroList, this.heroRoot.children[e]);
          this.heroRoot.children[e].active = true;
        }
      }
    }
  },
  loadRoleSpine(t, e, i) {
    if (i) {
      var o = this.ConfigMgr.getCharacterConfig(t);
      o && o.spine && o.skin && this.StageMgr.uiPool.getObj("Role", function (t) {
        t.parent = i;
        var n = t.getComponent("sp.Skeleton");
        e.push(n.node);
        n && AssetMgr.loadSpine(n, o.spine, function (t) {
          if (t) {
            cc.error("未找到皮肤数据", t);
          } else {
            n.node.setScale(o.scale || .75);
            n.setAnimation(0, o.idleAnim, true);
            n.setSkin(o.skin);
          }
        });
      });
    }
  },
  onDestroy() {
    GlobalEvent.off("CARD_SET_BATTLE", this.UpdateHeros, this);
    GlobalEvent.off("BUNDLE_LOADED_" + Define.BUNDLE.SPINE, this.UpdateHeros, this);
  },
  onPressedBattle() {
    if (this.CardMgr.IsFull()) {
      if (AssetMgr.isBattleReady() && DataMgr.canPlay() && PlatformUtils.checkPackageSign()) {
        var t = ConfigMgr.getStageConfig(Define.STAGE_TYPE.ENDLESS, 1, true);
        if (t) {
          var e = t.costEnergy;
          if (1 == this.EnergyMgr.consumEnergy(e)) {
            AudioMgr.playEffect("ui_main_start");
            GlobalEvent.emit("SHOW_MASK_ALL");
            GlobalEvent.emit("BEFORE_GOTO_BATTLE", Define.STAGE_TYPE.ENDLESS, 1);
            this.battle_times++;
            Utils.loadSceneWithTransform(Define.SCENE_NAME.ENDLESS, "endless", function () {
              GlobalEvent.emit("HIDE_MASK_ALL");
              GlobalEvent.emit("START_BATTLE", Define.STAGE_TYPE.ENDLESS, 1);
            });
          } else {
            Utils.showTip(LanguageMgr.getLocalizedString("energy_lack"));
          }
        } else {
          Utils.showTip("Stage Error!!1_" + Define.STAGE_TYPE.ENDLESS);
        }
      } else {
        var i = LanguageMgr.getLocalizedString("tip_data_loading");
        Utils.showTip(i);
      }
    } else {
      var o = LanguageMgr.getLocalizedString("card_not_full");
      Utils.showTip(o);
    }
  }
});