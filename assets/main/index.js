System.register("chunks:///_virtual/AdService.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports('adRewardText', adRewardText);
      cclegacy._RF.push({}, "b7c1dniT2pMLpqRLV6PChs0", "AdService", undefined);
      /**
       * Mock rewarded-video ad used until real platform ads are wired up
       * (tt.createRewardedVideoAd / wx.createRewardedVideoAd). It mirrors the
       * platform contract: the reward is only granted after the video is watched
       * to the end; closing early grants nothing. Swap this class for the real
       * SDK calls without touching the placement logic in JiuLaoPoGame.
       */
      var MockRewardedAd = exports('MockRewardedAd', /*#__PURE__*/function () {
        function MockRewardedAd(placement, duration) {
          if (duration === void 0) {
            duration = 3;
          }
          this.elapsed = 0;
          this.placement = placement;
          this.duration = duration;
        }
        var _proto = MockRewardedAd.prototype;
        /** Returns true once the video has been watched in full. */
        _proto.tick = function tick(dt) {
          this.elapsed = Math.min(this.duration, this.elapsed + dt);
          return this.ready;
        }

        /** Grant the reward: only if the whole video was watched. */;
        _proto.claim = function claim() {
          return this.ready;
        }

        /** Closing before the end never grants the reward. */;
        _proto.closeEarly = function closeEarly() {
          return false;
        };
        _createClass(MockRewardedAd, [{
          key: "ready",
          get: function get() {
            return this.elapsed >= this.duration;
          }
        }]);
        return MockRewardedAd;
      }());
      function adRewardText(placement, amount) {
        switch (placement) {
          case 'revive':
            return '复活继续 +30秒';
          case 'extraTime':
            return '+30秒';
          case 'doubleReward':
            return "\u91D1\u5E01\u7FFB\u500D +" + amount;
          case 'hint':
            return '获得一步提示';
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JiuLaoPoGame.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AdService.ts', './LevelConfig.ts', './RescueBoard.ts', './ScrewCell.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _createForOfIteratorHelperLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Label, sp, UITransform, Prefab, AudioSource, AudioClip, Button, setDisplayStats, PhysicsSystem2D, Vec2, instantiate, sys, BoxCollider2D, Size, Color, Sprite, Vec3, Component, MockRewardedAd, adRewardText, LEVELS, levelAt, boardLayout, RescueBoard, randomInt, ScrewCell;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Label = module.Label;
      sp = module.sp;
      UITransform = module.UITransform;
      Prefab = module.Prefab;
      AudioSource = module.AudioSource;
      AudioClip = module.AudioClip;
      Button = module.Button;
      setDisplayStats = module.setDisplayStats;
      PhysicsSystem2D = module.PhysicsSystem2D;
      Vec2 = module.Vec2;
      instantiate = module.instantiate;
      sys = module.sys;
      BoxCollider2D = module.BoxCollider2D;
      Size = module.Size;
      Color = module.Color;
      Sprite = module.Sprite;
      Vec3 = module.Vec3;
      Component = module.Component;
    }, function (module) {
      MockRewardedAd = module.MockRewardedAd;
      adRewardText = module.adRewardText;
    }, function (module) {
      LEVELS = module.LEVELS;
      levelAt = module.levelAt;
      boardLayout = module.boardLayout;
    }, function (module) {
      RescueBoard = module.RescueBoard;
      randomInt = module.randomInt;
    }, function (module) {
      ScrewCell = module.ScrewCell;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _dec25, _dec26, _dec27, _dec28, _dec29, _dec30, _dec31, _dec32, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19, _descriptor20, _descriptor21, _descriptor22, _descriptor23, _descriptor24, _descriptor25, _descriptor26, _descriptor27, _descriptor28, _descriptor29, _descriptor30, _descriptor31, _descriptor32, _descriptor33, _descriptor34, _descriptor35, _descriptor36, _descriptor37, _descriptor38, _descriptor39, _descriptor40, _descriptor41, _descriptor42, _descriptor43, _descriptor44, _descriptor45, _descriptor46, _descriptor47, _descriptor48, _descriptor49, _descriptor50, _class3;
      cclegacy._RF.push({}, "28abd5xOE5Pg6oSKkBWvUFA", "JiuLaoPoGame", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var JiuLaoPoGame = exports('JiuLaoPoGame', (_dec = ccclass('JiuLaoPoGame'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property(Node), _dec7 = property(Node), _dec8 = property(Label), _dec9 = property(sp.Skeleton), _dec10 = property(Label), _dec11 = property(Label), _dec12 = property(UITransform), _dec13 = property(Prefab), _dec14 = property(Prefab), _dec15 = property([Prefab]), _dec16 = property(AudioSource), _dec17 = property(AudioSource), _dec18 = property(AudioClip), _dec19 = property(AudioClip), _dec20 = property(AudioClip), _dec21 = property(AudioClip), _dec22 = property(AudioClip), _dec23 = property(Node), _dec24 = property(Label), _dec25 = property(Label), _dec26 = property(Label), _dec27 = property(Label), _dec28 = property(Label), _dec29 = property(Button), _dec30 = property(Button), _dec31 = property(Button), _dec32 = property(Button), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(JiuLaoPoGame, _Component);
        function JiuLaoPoGame() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "boardLayer", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "chamber", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "player", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pusher", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "help", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "helpFrame", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "helpText", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "character", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timer", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "counter", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "progress", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "screw", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "support", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rocks", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "music", _descriptor15, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "effects", _descriptor16, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "screwSound", _descriptor17, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "helpSound", _descriptor18, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lateHelpSound", _descriptor19, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "winSound", _descriptor20, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "loseSound", _descriptor21, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "overlay", _descriptor22, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "title", _descriptor23, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "description", _descriptor24, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "primaryText", _descriptor25, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "secondaryText", _descriptor26, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "muteText", _descriptor27, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "primary", _descriptor28, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "secondary", _descriptor29, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mute", _descriptor30, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pauseButton", _descriptor31, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rowCount", _descriptor32, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "colCount", _descriptor33, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gridSize", _descriptor34, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gridX", _descriptor35, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gridY", _descriptor36, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "total", _descriptor37, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goal", _descriptor38, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeLimit", _descriptor39, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "reward", _descriptor40, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spawnY", _descriptor41, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spawnMinX", _descriptor42, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spawnMaxX", _descriptor43, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bottomY", _descriptor44, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pusherStart", _descriptor45, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pusherEnd", _descriptor46, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pusherSpeed", _descriptor47, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerStart", _descriptor48, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerEnd", _descriptor49, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerSpeed", _descriptor50, _assertThisInitialized(_this));
          _this.page = 'menu';
          _this.levelIndex = 0;
          _this.unlockedLevel = 0;
          _this.baseRect = {
            x: 56,
            y: 256,
            width: 640,
            height: 704
          };
          _this.hasCleared = false;
          _this.levelSelect = null;
          _this.coins = 0;
          _this.revived = false;
          _this.doubled = false;
          _this.extraTimeUsed = false;
          _this.hintUsed = false;
          _this.reviveButton = null;
          _this.doubleButton = null;
          _this.extraTimeButton = null;
          _this.hintButton = null;
          _this.levelLabel = null;
          _this.adUi = null;
          _this.ad = null;
          _this.adDesc = null;
          _this.adClaimButton = null;
          _this.adClaimLabel = null;
          _this.adClaimBasePos = null;
          _this.adRejectAt = -10;
          _this.adShake = 0;
          _this.hintCells = null;
          _this.hintElapsed = 0;
          _this.adPulse = 0;
          _this.screwBaseScale = 1;
          _this.board = null;
          _this.remaining = 0;
          _this.dropped = 0;
          _this.spawned = 0;
          _this.rockNodes = [];
          _this.pieces = [];
          _this.supports = [];
          _this.clearing = [];
          _this.drag = null;
          _this.returning = null;
          _this.muted = false;
          return _this;
        }
        var _proto = JiuLaoPoGame.prototype;
        _proto.onLoad = function onLoad() {
          setDisplayStats(false);
          this.baseRect = {
            x: this.gridX,
            y: this.gridY,
            width: this.colCount * this.gridSize,
            height: this.rowCount * this.gridSize
          };
          this.loadProgress();
          this.levelIndex = this.unlockedLevel;
          var physics = PhysicsSystem2D.instance;
          physics.gravity = new Vec2(0, -320);
          physics.fixedTimeStep = 1 / 60;
          physics.velocityIterations = physics.positionIterations = 10;
          this.primary.node.on(Button.EventType.CLICK, this.onPrimary, this);
          this.secondary.node.on(Button.EventType.CLICK, this.onSecondary, this);
          this.mute.node.on(Button.EventType.CLICK, this.toggleMute, this);
          this.pauseButton.node.on(Button.EventType.CLICK, this.pause, this);
          this.boardLayer.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.boardLayer.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
          this.boardLayer.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.boardLayer.on(Node.EventType.TOUCH_CANCEL, this.cancelDrag, this);
          this.buildLevelSelect();
          this.buildAdButtons();
          this.buildAdUi();
          this.buildHintButton();
          this.buildLevelLabel();
          this.showMenu();
        }

        // Menu-only level list (built from the existing secondary button so the
        // scene file stays untouched): testers can enter any level directly.
        ;

        _proto.buildLevelSelect = function buildLevelSelect() {
          var _this2 = this;
          var select = new Node('LevelSelect');
          select.addComponent(UITransform).setContentSize(720, 1550);
          this.overlay.addChild(select);
          var heading = instantiate(this.description.node);
          heading.setPosition(0, -282);
          heading.getComponent(UITransform).setContentSize(500, 44);
          heading.getComponent(Label).string = '选择关卡';
          select.addChild(heading);
          LEVELS.forEach(function (level, index) {
            var button = instantiate(_this2.secondary.node);
            var col = index % 2;
            var row = Math.floor(index / 2);
            button.setPosition(col === 0 ? -140 : 140, -352 - row * 80);
            button.getComponent(UITransform).setContentSize(262, 64);
            var label = button.getChildByName('Label').getComponent(Label);
            label.string = "\u7B2C" + (index + 1) + "\u5173 " + level.name;
            label.fontSize = 28;
            button.getChildByName('Label').getComponent(UITransform).setContentSize(262, 64);
            button.on(Button.EventType.CLICK, function () {
              return _this2.startRound(index);
            }, _this2);
            select.addChild(button);
          });
          this.levelSelect = select;
        };
        _proto.resumePlay = function resumePlay() {
          this.page = 'playing';
          this.overlay.active = false;
          this.pauseButton.interactable = true;
          this.character.paused = false;
          PhysicsSystem2D.instance.enable = true;
          if (!this.muted) this.music.play();
        };
        _proto.onPrimary = function onPrimary() {
          if (this.page === 'paused') {
            this.resumePlay();
          } else if (this.page === 'won') {
            this.startRound(Math.min(this.levelIndex + 1, LEVELS.length - 1));
          } else {
            this.startRound();
          }
        };
        _proto.onSecondary = function onSecondary() {
          if (this.page === 'menu') this.startRound(0);else this.showMenu();
        };
        _proto.loadProgress = function loadProgress() {
          try {
            var _sys$localStorage;
            var raw = (_sys$localStorage = sys.localStorage) == null ? void 0 : _sys$localStorage.getItem(JiuLaoPoGame.SAVE_KEY);
            var parsed = raw === null || raw === undefined ? 0 : parseInt(raw, 10);
            this.unlockedLevel = Number.isFinite(parsed) ? Math.max(0, Math.min(LEVELS.length - 1, parsed)) : 0;
          } catch (_unused) {
            this.unlockedLevel = 0;
          }
          try {
            var _sys$localStorage2;
            var _raw = (_sys$localStorage2 = sys.localStorage) == null ? void 0 : _sys$localStorage2.getItem(JiuLaoPoGame.COINS_KEY);
            var _parsed = _raw === null || _raw === undefined ? 0 : parseInt(_raw, 10);
            this.coins = Number.isFinite(_parsed) && _parsed > 0 ? _parsed : 0;
          } catch (_unused2) {
            this.coins = 0;
          }
        };
        _proto.saveCoins = function saveCoins() {
          try {
            var _sys$localStorage3;
            (_sys$localStorage3 = sys.localStorage) == null || _sys$localStorage3.setItem(JiuLaoPoGame.COINS_KEY, String(this.coins));
          } catch (_unused3) {
            // Storage unavailable; balance stays in memory for this session.
          }
        };
        _proto.saveProgress = function saveProgress() {
          try {
            var _sys$localStorage4;
            (_sys$localStorage4 = sys.localStorage) == null || _sys$localStorage4.setItem(JiuLaoPoGame.SAVE_KEY, String(this.unlockedLevel));
          } catch (_unused4) {
            // Storage unavailable (e.g. private browsing); progress stays in memory.
          }
        };
        _proto.clearRound = function clearRound() {
          this.cancelDrag();
          this.finishReturn();
          for (var _iterator = _createForOfIteratorHelperLoose(this.rockNodes), _step; !(_step = _iterator()).done;) {
            var rock = _step.value;
            this.remove(rock);
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.supports), _step2; !(_step2 = _iterator2()).done;) {
            var row = _step2.value;
            for (var _iterator3 = _createForOfIteratorHelperLoose(row), _step3; !(_step3 = _iterator3()).done;) {
              var support = _step3.value;
              this.remove(support);
            }
          }
          for (var _i = 0, _arr = [].concat(this.boardLayer.children); _i < _arr.length; _i++) {
            var child = _arr[_i];
            this.remove(child);
          }
          this.rockNodes = [];
          this.supports = [];
          this.pieces = [];
          this.clearing = [];
          this.board = null;
          this.spawned = this.dropped = 0;
          this.hasCleared = false;
          this.revived = this.doubled = this.extraTimeUsed = this.hintUsed = false;
          this.clearHint();
          this.remaining = this.timeLimit;
          this.renderScore();
        };
        _proto.remove = function remove(node) {
          if (!node.isValid) return;
          node.active = false;
          node.destroy();
        };
        _proto.startRound = function startRound(index) {
          this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(index != null ? index : this.levelIndex)));
          var level = levelAt(this.levelIndex);
          var layout = boardLayout(level, this.baseRect);
          this.rowCount = level.rows;
          this.colCount = level.columns;
          this.gridSize = layout.cellSize;
          this.gridX = layout.originX;
          this.gridY = layout.originY;
          this.total = level.total;
          this.goal = level.goal;
          this.timeLimit = level.timeLimit;
          this.reward = level.reward;
          this.refreshLevelLabel();
          this.clearRound();
          this.board = new RescueBoard(level.rows, level.columns, Math.random, level.colors);
          var screwScale = this.gridSize / 64;
          this.screwBaseScale = screwScale;
          for (var row = 0; row < this.rowCount; row++) {
            this.pieces[row] = [];
            this.supports[row] = [];
            for (var col = 0; col < this.colCount; col++) {
              var cell = {
                row: row,
                col: col
              };
              var screw = instantiate(this.screw);
              var support = instantiate(this.support);
              screw.setPosition(this.position(cell));
              screw.setScale(screwScale, screwScale, 1);
              support.setPosition(this.position(cell));
              support.getComponent(BoxCollider2D).size = new Size(this.gridSize, this.gridSize);
              this.boardLayer.addChild(screw);
              this.chamber.addChild(support);
              var piece = screw.getComponent(ScrewCell);
              piece.setColor(this.board.value(cell));
              this.pieces[row][col] = piece;
              this.supports[row][col] = support;
            }
          }
          this.layoutMarkers(level);
          this.pusher.setPosition(this.pusherStart, this.pusher.position.y);
          this.player.setPosition(this.playerStart, this.player.position.y);
          this.help.active = false;
          this.character.setSkin('a');
          this.character.setAnimation(0, 'push', true);
          this.character.paused = false;
          this.overlay.active = false;
          this.pauseButton.interactable = true;
          this.page = 'playing';
          PhysicsSystem2D.instance.enable = true;
          if (!this.muted) this.music.play();
        }

        // Rewarded-ad entry points from level 2 on: revive on defeat, double the
        // coins on victory, +30s from the pause panel. Visibility is refreshed in
        // show(); each placement grants at most once per round.
        // Test-phase styling: ad entries are deliberately oversized, bright and
        // pulsing so testers cannot miss them. Revert to platform-style buttons
        // (with the platform ad badge) when real ads are wired up.
        ;

        _proto.styleAdButton = function styleAdButton(button, text, fontSize) {
          var labelNode = button.getChildByName('Label');
          var label = labelNode.getComponent(Label);
          label.string = text;
          label.fontSize = fontSize;
          label.color = new Color(255, 255, 255, 255);
          label.enableOutline = true;
          label.outlineColor = new Color(120, 0, 25, 255);
          label.outlineWidth = 4;
          button.getComponent(Sprite).color = new Color(255, 45, 95, 255);
        };
        _proto.makeAdButton = function makeAdButton(source, text, placement, parent) {
          var _this3 = this;
          var button = instantiate(source);
          button.setPosition(0, -302);
          button.getComponent(UITransform).setContentSize(480, 88);
          button.getChildByName('Label').getComponent(UITransform).setContentSize(480, 88);
          this.styleAdButton(button, text, 30);
          button.on(Button.EventType.CLICK, function () {
            return _this3.showAd(placement);
          }, this);
          parent.addChild(button);
          return button;
        };
        _proto.buildAdButtons = function buildAdButtons() {
          var box = new Node('AdButtons');
          box.addComponent(UITransform).setContentSize(720, 1550);
          this.overlay.addChild(box);
          this.reviveButton = this.makeAdButton(this.primary.node, '【广告】看广告复活 +30秒', 'revive', box);
          this.doubleButton = this.makeAdButton(this.primary.node, '【广告】看广告翻倍', 'doubleReward', box);
          this.extraTimeButton = this.makeAdButton(this.secondary.node, '【广告】看广告 +30秒', 'extraTime', box);
          this.refreshAdButtons();
        };
        _proto.refreshAdButtons = function refreshAdButtons() {
          var ads = this.levelIndex >= 1;
          if (this.reviveButton) this.reviveButton.active = this.page === 'lost' && ads && !this.revived;
          if (this.doubleButton) {
            this.doubleButton.active = this.page === 'won' && ads && !this.doubled;
            this.doubleButton.getChildByName('Label').getComponent(Label).string = "\u3010\u5E7F\u544A\u3011\u770B\u5E7F\u544A\u7FFB\u500D +" + this.reward + "\u91D1\u5E01";
          }
          if (this.extraTimeButton) {
            this.extraTimeButton.active = this.page === 'paused' && ads && !this.extraTimeUsed;
          }
        }

        // In-game hint entry from level 2 on. In the test build it stays visible
        // for the whole round (not just the final seconds) so testers find it.
        ;

        _proto.buildHintButton = function buildHintButton() {
          var _this4 = this;
          var hud = this.node.getChildByName('HUD');
          if (!hud) return;
          var button = instantiate(this.mute.node);
          button.setPosition(588, 1306);
          button.getComponent(UITransform).setContentSize(232, 68);
          button.getChildByName('Label').getComponent(UITransform).setContentSize(232, 68);
          this.styleAdButton(button, '【广告】看广告提示', 24);
          button.on(Button.EventType.CLICK, function () {
            return _this4.showAd('hint');
          }, this);
          button.active = false;
          hud.addChild(button);
          this.hintButton = button;
        }

        // Fake rewarded-video player: a cloned panel asking the player to wait
        // for the reward, mirroring tt/wx rewarded ads (full watch required).
        ;

        _proto.buildAdUi = function buildAdUi() {
          var _this5 = this;
          var panel = this.overlay.getChildByName('Panel');
          var dim = this.overlay.getChildByName('Dim');
          if (!panel || !dim) return;
          var ui = new Node('MockAd');
          ui.addComponent(UITransform).setContentSize(720, 1550);
          this.node.addChild(ui);
          var dimClone = instantiate(dim);
          dimClone.setPosition(360, 775);
          ui.addChild(dimClone);
          var adPanel = instantiate(panel);
          adPanel.setPosition(360, 775);
          ui.addChild(adPanel);
          adPanel.getChildByName('Sound').active = false;
          adPanel.getChildByName('Title').getComponent(Label).string = '模拟广告';
          this.adDesc = adPanel.getChildByName('Description').getComponent(Label);
          var primary = adPanel.getChildByName('Primary');
          this.adClaimLabel = primary.getChildByName('Label').getComponent(Label);
          this.adClaimLabel.string = '领取奖励（还差3秒）';
          this.adClaimButton = primary.getComponent(Button);
          this.adClaimBasePos = primary.position.clone();
          primary.on(Button.EventType.CLICK, function () {
            return _this5.claimAd();
          }, this);
          var secondary = adPanel.getChildByName('Secondary');
          secondary.getChildByName('Label').getComponent(Label).string = '放弃奖励';
          secondary.on(Button.EventType.CLICK, function () {
            return _this5.cancelAd();
          }, this);
          ui.active = false;
          this.adUi = ui;
        };
        _proto.showAd = function showAd(placement) {
          if (this.ad || !this.adUi) return;
          this.ad = new MockRewardedAd(placement, 3);
          this.adRejectAt = -10;
          this.adShake = 0;
          this.adUi.active = true;
          this.overlay.active = false;
          if (this.adClaimButton && this.adClaimBasePos) {
            this.adClaimButton.node.setPosition(this.adClaimBasePos);
            this.adClaimButton.node.setScale(1, 1, 1);
          }
          if (this.adDesc) {
            this.adDesc.string = adRewardText(placement, this.reward) + "\n\u89C2\u770B\u5B8C\u6574\u89C6\u9891\u540E\u9886\u53D6";
          }
          PhysicsSystem2D.instance.enable = false;
          this.music.pause();
        };
        _proto.claimAd = function claimAd() {
          if (!this.ad) return;
          if (this.ad.claim()) {
            this.endAd(true);
          } else {
            // Clickable but grants nothing until the video finishes: shake the
            // button and warn, instead of a dead-looking disabled button.
            this.adRejectAt = this.ad.elapsed;
            this.adShake = 0.6;
          }
        };
        _proto.cancelAd = function cancelAd() {
          var _this$ad;
          (_this$ad = this.ad) == null || _this$ad.closeEarly();
          this.endAd(false);
        };
        _proto.endAd = function endAd(rewarded) {
          var _this$ad2;
          var placement = (_this$ad2 = this.ad) == null ? void 0 : _this$ad2.placement;
          this.ad = null;
          if (this.adUi) this.adUi.active = false;
          if (rewarded && placement) this.grantAdReward(placement);
          this.overlay.active = this.page !== 'playing';
          if (this.page === 'playing') {
            PhysicsSystem2D.instance.enable = true;
            if (placement === 'hint' && !this.muted) this.music.play();
          }
          this.refreshAdButtons();
        };
        _proto.grantAdReward = function grantAdReward(placement) {
          switch (placement) {
            case 'revive':
              this.revived = true;
              this.timeLimit += 30;
              this.remaining += 30;
              this.resumePlay();
              break;
            case 'extraTime':
              this.extraTimeUsed = true;
              this.timeLimit += 30;
              this.remaining += 30;
              this.resumePlay();
              break;
            case 'doubleReward':
              this.doubled = true;
              this.coins += this.reward;
              this.saveCoins();
              this.description.string = "\u7B2C" + (this.levelIndex + 1) + "\u5173\u5B8C\u6210\uFF01\u77F3\u5934\u6570\u91CF " + this.dropped + " / " + this.goal + "\n\u5956\u52B1 " + this.reward * 2 + " \u91D1\u5E01 \xB7 \u4F59\u989D " + this.coins;
              break;
            case 'hint':
              this.hintUsed = true;
              this.showHint();
              break;
          }
        };
        _proto.showHint = function showHint() {
          var _this$board;
          var move = (_this$board = this.board) == null ? void 0 : _this$board.hintMove();
          if (!move) return;
          this.hintCells = [move.from, move.to];
          this.hintElapsed = 0;
        };
        _proto.clearHint = function clearHint() {
          if (this.hintCells) {
            for (var _iterator4 = _createForOfIteratorHelperLoose(this.hintCells), _step4; !(_step4 = _iterator4()).done;) {
              var _this$pieces$cell$row;
              var cell = _step4.value;
              var piece = (_this$pieces$cell$row = this.pieces[cell.row]) == null ? void 0 : _this$pieces$cell$row[cell.col];
              if (piece != null && piece.node.isValid) {
                piece.node.setScale(this.screwBaseScale, this.screwBaseScale, 1);
              }
            }
          }
          this.hintCells = null;
          this.hintElapsed = 0;
        };
        _proto.pulseAdButtons = function pulseAdButtons(dt) {
          this.adPulse += dt;
          var scale = 1 + 0.06 * Math.sin(this.adPulse * 6);
          for (var _i2 = 0, _arr2 = [this.reviveButton, this.doubleButton, this.extraTimeButton, this.hintButton]; _i2 < _arr2.length; _i2++) {
            var button = _arr2[_i2];
            if (button != null && button.active) button.setScale(scale, scale, 1);
          }
        };
        _proto.tickHint = function tickHint(dt) {
          if (!this.hintCells) return;
          this.hintElapsed += dt;
          if (this.hintElapsed > 3) {
            this.clearHint();
            return;
          }
          var scale = this.screwBaseScale * (1 + 0.18 * Math.sin(this.hintElapsed * 10));
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.hintCells), _step5; !(_step5 = _iterator5()).done;) {
            var _this$pieces$cell$row2;
            var cell = _step5.value;
            var piece = (_this$pieces$cell$row2 = this.pieces[cell.row]) == null ? void 0 : _this$pieces$cell$row2[cell.col];
            if (piece != null && piece.node.isValid) piece.node.setScale(scale, scale, 1);
          }
        }

        // Current-level caption at the top centre of the HUD (cloned from the
        // stone counter label, so the scene file stays untouched).
        ;

        _proto.buildLevelLabel = function buildLevelLabel() {
          var hud = this.node.getChildByName('HUD');
          if (!hud) return;
          var labelNode = instantiate(this.counter.node);
          labelNode.setPosition(360, 1508);
          labelNode.getComponent(UITransform).setContentSize(340, 50);
          var label = labelNode.getComponent(Label);
          label.fontSize = 30;
          label.enableOutline = true;
          label.outlineWidth = 3;
          hud.addChild(labelNode);
          this.levelLabel = label;
          this.refreshLevelLabel();
        };
        _proto.refreshLevelLabel = function refreshLevelLabel() {
          if (this.levelLabel) {
            this.levelLabel.string = "\u7B2C" + (this.levelIndex + 1) + "\u5173 \xB7 " + levelAt(this.levelIndex).name;
          }
        }

        // The scene carries row/column markers for the original 11x10 board;
        // move them onto the current grid and hide markers outside it. Row labels
        // run A (top) downwards in the scene, so a shorter board uses the last
        // N row markers to keep A at the top row.
        ;

        _proto.layoutMarkers = function layoutMarkers(level, originX, originY, cellSize) {
          if (originX === void 0) {
            originX = this.gridX;
          }
          if (originY === void 0) {
            originY = this.gridY;
          }
          if (cellSize === void 0) {
            cellSize = this.gridSize;
          }
          var hud = this.node.getChildByName('HUD');
          if (!hud) return;
          for (var i = 0; i < 11; i++) {
            var marker = hud.getChildByName("Row" + (i + 1));
            if (!marker) continue;
            var row = i - (11 - level.rows);
            marker.active = row >= 0 && row < level.rows;
            if (marker.active) marker.setPosition(originX - 27, originY + (row + 0.5) * cellSize);
          }
          for (var j = 0; j < 10; j++) {
            var _marker = hud.getChildByName("Column" + (j + 1));
            if (!_marker) continue;
            _marker.active = j < level.columns;
            _marker.setPosition(originX + (j + 0.5) * cellSize, originY + level.rows * cellSize - 4);
          }
        };
        _proto.showMenu = function showMenu() {
          PhysicsSystem2D.instance.enable = false;
          this.character.paused = true;
          this.music.stop();
          this.effects.stop();
          this.clearRound();
          this.help.active = false;
          this.levelIndex = this.unlockedLevel;
          var level = levelAt(this.levelIndex);
          var layout = boardLayout(level, this.baseRect);
          this.layoutMarkers(level, layout.originX, layout.originY, layout.cellSize);
          this.show('menu', '救小姨子', "\u7B2C" + (this.levelIndex + 1) + "\u5173 \xB7 " + level.name + " \xB7 " + this.coins + "\u91D1\u5E01\n" + level.timeLimit + " \u79D2\u5185\u8BA9 " + level.goal + " \u5757\u77F3\u5934\u843D\u4E0B", "\u5F00\u59CB\u7B2C" + (this.levelIndex + 1) + "\u5173", this.unlockedLevel > 0 ? '从第1关开始' : '');
        };
        _proto.pause = function pause() {
          if (this.page !== 'playing') return;
          this.freeze();
          this.show('paused', "\u6682\u505C \xB7 \u7B2C" + (this.levelIndex + 1) + "\u5173", '', '继续', '返回');
        };
        _proto.freeze = function freeze() {
          this.cancelDrag();
          this.finishReturn();
          if (this.hintButton) this.hintButton.active = false;
          PhysicsSystem2D.instance.enable = false;
          this.character.paused = true;
          this.music.pause();
          this.effects.stop();
        };
        _proto.settle = function settle(won) {
          this.freeze();
          this.music.stop();
          this.play(won ? this.winSound : this.loseSound);
          if (won) {
            this.unlockedLevel = Math.max(this.unlockedLevel, Math.min(this.levelIndex + 1, LEVELS.length - 1));
            this.saveProgress();
            this.coins += this.reward;
            this.saveCoins();
          }
          var hasNext = this.levelIndex < LEVELS.length - 1;
          var count = '石头数量 ' + this.dropped + ' / ' + this.goal;
          this.show(won ? 'won' : 'lost', won ? '救援成功' : '时间到', won ? "\u7B2C" + (this.levelIndex + 1) + "\u5173\u5B8C\u6210\uFF01" + count + "\n\u5956\u52B1 " + this.reward + " \u91D1\u5E01 \xB7 \u4F59\u989D " + this.coins : count + '\n再试一次，优先打开落石通道', won ? hasNext ? '下一关' : '再玩一次' : '再玩一次', '返回');
        };
        _proto.show = function show(page, title, text, primary, secondary) {
          this.page = page;
          this.title.string = title;
          this.description.string = text;
          this.primaryText.string = primary;
          this.secondaryText.string = secondary;
          this.secondary.node.active = !!secondary;
          this.pauseButton.interactable = false;
          this.overlay.active = true;
          if (this.levelSelect) this.levelSelect.active = page === 'menu';
          this.refreshAdButtons();
        };
        _proto.toggleMute = function toggleMute() {
          this.muted = !this.muted;
          this.muteText.string = this.muted ? '声音 关' : '声音 开';
        };
        _proto.play = function play(clip, volume) {
          if (volume === void 0) {
            volume = 1;
          }
          if (!this.muted) this.effects.playOneShot(clip, volume);
        };
        _proto.position = function position(_ref) {
          var row = _ref.row,
            col = _ref.col;
          return new Vec3(this.gridX + (col + 0.5) * this.gridSize, this.gridY + (row + 0.5) * this.gridSize, 0);
        };
        _proto.place = function place(cell, dx, dy) {
          if (dx === void 0) {
            dx = 0;
          }
          if (dy === void 0) {
            dy = 0;
          }
          var position = this.position(cell);
          this.pieces[cell.row][cell.col].node.setPosition(position.x + dx, position.y + dy);
        };
        _proto.gridTouch = function gridTouch(event) {
          var point = event.getUILocation();
          return this.boardLayer.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(point.x, point.y));
        };
        _proto.onTouchStart = function onTouchStart(event) {
          if (this.page !== 'playing' || this.drag || !this.board) return;
          this.finishReturn();
          var start = this.gridTouch(event);
          var from = {
            row: Math.floor((start.y - this.gridY) / this.gridSize),
            col: Math.floor((start.x - this.gridX) / this.gridSize)
          };
          if (!this.board.value(from)) return;
          this.clearHint();
          var id = event.getID();
          if (id === null) return;
          this.drag = {
            id: id,
            from: from,
            start: start,
            shift: new Vec2()
          };
          this.pieces[from.row][from.col].node.setSiblingIndex(this.boardLayer.children.length - 1);
        };
        _proto.onTouchMove = function onTouchMove(event) {
          var _this6 = this;
          var drag = this.drag;
          if (!drag || event.getID() !== drag.id || !this.board) return;
          var point = this.gridTouch(event);
          var dx = point.x - drag.start.x;
          var dy = point.y - drag.start.y;
          if (!drag.to) {
            var col = Math.abs(dx) > 10 ? Math.sign(dx) : 0;
            var row = !col && Math.abs(dy) > 10 ? Math.sign(dy) : 0;
            var to = {
              row: drag.from.row + row,
              col: drag.from.col + col
            };
            if (!row && !col || !this.board.value(to)) return;
            drag.to = to;
          }
          var limit = function limit(change, direction) {
            return direction * Math.min(_this6.gridSize, Math.max(0, direction * change));
          };
          drag.shift.set(limit(dx, drag.to.col - drag.from.col), limit(dy, drag.to.row - drag.from.row));
          this.place(drag.from, drag.shift.x, drag.shift.y);
          this.place(drag.to, -drag.shift.x, -drag.shift.y);
        };
        _proto.onTouchEnd = function onTouchEnd(event) {
          var drag = this.drag;
          if (!drag || event.getID() !== drag.id) return;
          this.drag = null;
          var from = drag.from,
            to = drag.to,
            shift = drag.shift;
          if (to) {
            var row = from.row + Math.floor(0.5 + shift.y / this.gridSize);
            var col = from.col + Math.floor(0.5 + shift.x / this.gridSize);
            if (row === to.row && col === to.col && this.exchange({
              from: from,
              to: to
            })) return;
          }
          this.returning = {
            from: from,
            to: to,
            shift: shift,
            elapsed: 0
          };
        };
        _proto.cancelDrag = function cancelDrag(event) {
          if (!this.drag || event && this.drag.id !== event.getID()) return;
          this.resetPreview(this.drag);
          this.drag = null;
        };
        _proto.resetPreview = function resetPreview(_ref2) {
          var from = _ref2.from,
            to = _ref2.to;
          this.place(from);
          if (to) this.place(to);
        };
        _proto.finishReturn = function finishReturn() {
          if (!this.returning) return;
          this.resetPreview(this.returning);
          this.returning = null;
        };
        _proto.exchange = function exchange(move) {
          var _this7 = this;
          var cleared = this.board.exchange(move);
          if (cleared.length === 0) return false;
          this.hasCleared = true;
          this.clearHint();
          var from = move.from,
            to = move.to;
          var a = this.pieces[from.row][from.col];
          var b = this.pieces[to.row][to.col];
          this.pieces[from.row][from.col] = b;
          this.pieces[to.row][to.col] = a;
          this.place(from);
          this.place(to);
          var _loop = function _loop() {
            var cell = _step6.value;
            var piece = _this7.pieces[cell.row][cell.col];
            var support = _this7.supports[cell.row][cell.col];
            piece.node.setSiblingIndex(_this7.boardLayer.children.length - 1);
            piece.unscrew(function () {
              return _this7.remove(support);
            }, function () {
              return _this7.play(_this7.screwSound, 0.35);
            });
            _this7.clearing.push(piece);
          };
          for (var _iterator6 = _createForOfIteratorHelperLoose(cleared), _step6; !(_step6 = _iterator6()).done;) {
            _loop();
          }
          return true;
        };
        _proto.update = function update(dt) {
          if (this.ad) {
            var _this$adClaimButton;
            var ready = this.ad.tick(dt);
            var remaining = Math.ceil(this.ad.duration - this.ad.elapsed);
            if (this.adClaimLabel) {
              this.adClaimLabel.string = ready ? '领取奖励' : "\u9886\u53D6\u5956\u52B1\uFF08\u8FD8\u5DEE" + remaining + "\u79D2\uFF09";
            }
            var rejected = this.ad.elapsed - this.adRejectAt < 1;
            if (this.adDesc) {
              this.adDesc.string = adRewardText(this.ad.placement, this.reward) + "\n" + (rejected ? '未观看完整视频，不能领取奖励' : ready ? '观看完成，点击领取奖励' : "\u5956\u52B1\u5C06\u5728 " + remaining + " \u79D2\u540E\u53D1\u653E");
            }
            var claimNode = (_this$adClaimButton = this.adClaimButton) == null ? void 0 : _this$adClaimButton.node;
            if (claimNode && this.adClaimBasePos) {
              if (this.adShake > 0) {
                this.adShake = Math.max(0, this.adShake - dt);
                var offset = Math.sin((0.6 - this.adShake) * 45) * this.adShake * 18;
                claimNode.setPosition(this.adClaimBasePos.x + offset, this.adClaimBasePos.y, this.adClaimBasePos.z);
                claimNode.setScale(1, 1, 1);
              } else if (ready) {
                claimNode.setPosition(this.adClaimBasePos);
                var scale = 1 + 0.07 * Math.sin((this.ad.elapsed - this.ad.duration) * 8);
                claimNode.setScale(scale, scale, 1);
              } else {
                claimNode.setPosition(this.adClaimBasePos);
                claimNode.setScale(1, 1, 1);
              }
            }
            return;
          }
          this.pulseAdButtons(dt);
          if (this.page !== 'playing') return;
          var previous = this.timeLimit - this.remaining;
          this.remaining = Math.max(0, this.remaining - dt);
          if (this.remaining === 0) {
            this.renderScore();
            this.settle(false);
            return;
          }
          if (this.returning) {
            var _this$returning = this.returning,
              from = _this$returning.from,
              to = _this$returning.to,
              shift = _this$returning.shift;
            this.returning.elapsed += dt;
            var fraction = Math.max(0, 1 - this.returning.elapsed / 0.1);
            this.place(from, shift.x * fraction, shift.y * fraction);
            if (to) this.place(to, -shift.x * fraction, -shift.y * fraction);
            if (fraction === 0) this.returning = null;
          }
          var elapsed = this.timeLimit - this.remaining;
          this.pusher.setPosition(Math.min(this.pusherEnd, this.pusherStart + elapsed * this.pusherSpeed), this.pusher.position.y);
          this.player.setPosition(Math.max(this.playerEnd, this.playerStart + elapsed * this.playerSpeed), this.player.position.y);
          this.updateHelp(previous, elapsed);
          if (this.hintButton) {
            this.hintButton.active = this.levelIndex >= 1 && !this.hintUsed;
          }
          this.tickHint(dt);
          this.clearing = this.clearing.filter(function (piece) {
            return piece.isValid;
          });
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.clearing), _step7; !(_step7 = _iterator7()).done;) {
            var piece = _step7.value;
            piece.tick(dt);
          }
          for (var i = 0; i < this.rocks.length && this.spawned < this.total; i++, this.spawned++) {
            var rock = instantiate(this.rocks[i]);
            rock.setPosition(randomInt(Math.random, this.spawnMinX, this.spawnMaxX), this.spawnY);
            this.chamber.addChild(rock);
            this.rockNodes.push(rock);
          }
          for (var index = this.rockNodes.length - 1; index >= 0; index--) {
            var _rock = this.rockNodes[index];
            if (_rock.position.y < this.bottomY) {
              this.remove(_rock);
              this.rockNodes.splice(index, 1);
              this.dropped++;
            }
          }
          this.renderScore();
          if (this.dropped >= this.goal) this.settle(true);
        };
        _proto.updateHelp = function updateHelp(previous, elapsed) {
          var lateStart = this.timeLimit - 10.1;
          var late = elapsed >= lateStart;
          var tutorial = this.levelIndex === 0 && !this.hasCleared && !late;
          var time = elapsed - (late ? lateStart : 1.4);
          var timedOpening = Math.max(0, Math.min(1, time / 0.2, (3.7 - time) / 0.2));
          var opening = tutorial ? 1 : timedOpening;
          this.help.active = opening > 0;
          if (this.help.active) {
            this.help.setScale(Math.max(opening, 0.1), 1, 1);
            this.helpText.string = late ? '我快不行了！ (>_<)' : tutorial ? '滑动连成三色！' : '救命啊！！ (>_<)';
            this.helpText.node.setPosition(late ? 50 : 0, 38.8);
            this.helpFrame.setPosition(late ? 50 : 0, 38);
          }
          if (previous < 1.7 && elapsed >= 1.7) this.play(this.helpSound);
          if (previous < this.timeLimit - 9.9 && elapsed >= this.timeLimit - 9.9) this.play(this.lateHelpSound);
        };
        _proto.renderScore = function renderScore() {
          var seconds = Math.ceil(this.remaining);
          var minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
          this.timer.string = minutes + ':' + (seconds % 60).toString().padStart(2, '0');
          this.counter.string = '石头数量：' + this.dropped;
          this.progress.width = 475 * this.dropped / this.total;
        };
        _proto.onDestroy = function onDestroy() {
          PhysicsSystem2D.instance.enable = false;
        };
        return JiuLaoPoGame;
      }(Component), _class3.SAVE_KEY = 'jiulaopo.unlockedLevel.v1', _class3.COINS_KEY = 'jiulaopo.coins.v1', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "boardLayer", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "chamber", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "player", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "pusher", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "help", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "helpFrame", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "helpText", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "character", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "timer", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "counter", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "progress", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "screw", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "support", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "rocks", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "music", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "effects", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "screwSound", [_dec18], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "helpSound", [_dec19], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "lateHelpSound", [_dec20], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor20 = _applyDecoratedDescriptor(_class2.prototype, "winSound", [_dec21], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor21 = _applyDecoratedDescriptor(_class2.prototype, "loseSound", [_dec22], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor22 = _applyDecoratedDescriptor(_class2.prototype, "overlay", [_dec23], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor23 = _applyDecoratedDescriptor(_class2.prototype, "title", [_dec24], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor24 = _applyDecoratedDescriptor(_class2.prototype, "description", [_dec25], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor25 = _applyDecoratedDescriptor(_class2.prototype, "primaryText", [_dec26], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor26 = _applyDecoratedDescriptor(_class2.prototype, "secondaryText", [_dec27], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor27 = _applyDecoratedDescriptor(_class2.prototype, "muteText", [_dec28], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor28 = _applyDecoratedDescriptor(_class2.prototype, "primary", [_dec29], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor29 = _applyDecoratedDescriptor(_class2.prototype, "secondary", [_dec30], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor30 = _applyDecoratedDescriptor(_class2.prototype, "mute", [_dec31], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor31 = _applyDecoratedDescriptor(_class2.prototype, "pauseButton", [_dec32], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor32 = _applyDecoratedDescriptor(_class2.prototype, "rowCount", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 11;
        }
      }), _descriptor33 = _applyDecoratedDescriptor(_class2.prototype, "colCount", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor34 = _applyDecoratedDescriptor(_class2.prototype, "gridSize", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 64;
        }
      }), _descriptor35 = _applyDecoratedDescriptor(_class2.prototype, "gridX", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 56;
        }
      }), _descriptor36 = _applyDecoratedDescriptor(_class2.prototype, "gridY", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 256;
        }
      }), _descriptor37 = _applyDecoratedDescriptor(_class2.prototype, "total", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 200;
        }
      }), _descriptor38 = _applyDecoratedDescriptor(_class2.prototype, "goal", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 160;
        }
      }), _descriptor39 = _applyDecoratedDescriptor(_class2.prototype, "timeLimit", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 60;
        }
      }), _descriptor40 = _applyDecoratedDescriptor(_class2.prototype, "reward", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      }), _descriptor41 = _applyDecoratedDescriptor(_class2.prototype, "spawnY", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1500;
        }
      }), _descriptor42 = _applyDecoratedDescriptor(_class2.prototype, "spawnMinX", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      }), _descriptor43 = _applyDecoratedDescriptor(_class2.prototype, "spawnMaxX", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 660;
        }
      }), _descriptor44 = _applyDecoratedDescriptor(_class2.prototype, "bottomY", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 100;
        }
      }), _descriptor45 = _applyDecoratedDescriptor(_class2.prototype, "pusherStart", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor46 = _applyDecoratedDescriptor(_class2.prototype, "pusherEnd", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 490;
        }
      }), _descriptor47 = _applyDecoratedDescriptor(_class2.prototype, "pusherSpeed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      }), _descriptor48 = _applyDecoratedDescriptor(_class2.prototype, "playerStart", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 485;
        }
      }), _descriptor49 = _applyDecoratedDescriptor(_class2.prototype, "playerEnd", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 149;
        }
      }), _descriptor50 = _applyDecoratedDescriptor(_class2.prototype, "playerSpeed", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return -6;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LevelConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports({
        boardLayout: boardLayout,
        levelAt: levelAt
      });
      cclegacy._RF.push({}, "957b915nZVLkLwR1bZ1DZe/", "LevelConfig", undefined);
      /**
       * Preliminary six-level ramp. The board keeps the original 640x704 footprint,
       * so early levels use fewer, larger cells and reach the original 2.4 tuning
       * (11x10, three colours, 160 of 200 stones in 60 seconds) only at the end.
       * Goal ratios rise gradually; early goals stay generous on purpose.
       */
      var LEVELS = exports('LEVELS', [{
        name: '新手引导',
        rows: 6,
        columns: 5,
        colors: 2,
        timeLimit: 60,
        total: 60,
        goal: 30,
        reward: 20
      }, {
        name: '初试身手',
        rows: 7,
        columns: 6,
        colors: 2,
        timeLimit: 60,
        total: 90,
        goal: 50,
        reward: 25
      }, {
        name: '三色登场',
        rows: 8,
        columns: 7,
        colors: 3,
        timeLimit: 60,
        total: 120,
        goal: 75,
        reward: 30
      }, {
        name: '步步紧逼',
        rows: 9,
        columns: 8,
        colors: 3,
        timeLimit: 60,
        total: 160,
        goal: 110,
        reward: 40
      }, {
        name: '石雨如织',
        rows: 10,
        columns: 9,
        colors: 3,
        timeLimit: 60,
        total: 180,
        goal: 135,
        reward: 45
      }, {
        name: '终局救援',
        rows: 11,
        columns: 10,
        colors: 3,
        timeLimit: 60,
        total: 200,
        goal: 160,
        reward: 50
      }]);
      function levelAt(index) {
        var clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(index)));
        return LEVELS[clamped];
      }

      /** Largest square cells that fit the level inside the fixed board rectangle, centred. */
      function boardLayout(level, rect) {
        var cellSize = Math.min(rect.width / level.columns, rect.height / level.rows);
        return {
          cellSize: cellSize,
          originX: rect.x + (rect.width - level.columns * cellSize) / 2,
          originY: rect.y + (rect.height - level.rows * cellSize) / 2
        };
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./AdService.ts', './JiuLaoPoGame.ts', './LevelConfig.ts', './RescueBoard.ts', './ScrewCell.ts'], function () {
  return {
    setters: [null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/RescueBoard.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports('randomInt', randomInt);
      cclegacy._RF.push({}, "3bdfdAvaNNNgKX1U/JQkbMf", "RescueBoard", undefined);
      var OFFSETS = [-1, 1];
      var MATCH_PAIRS = [[-2, -1], [-1, 1], [1, 2]];
      function randomInt(random, min, max) {
        return Math.floor(random() * (max - min + 1) + min);
      }
      var RescueBoard = exports('RescueBoard', /*#__PURE__*/function () {
        function RescueBoard(rows, columns, random, colorCount) {
          if (colorCount === void 0) {
            colorCount = 3;
          }
          this.cells = void 0;
          this.rows = rows;
          this.columns = columns;
          this.random = random;
          this.colorCount = colorCount;
          this.cells = Array.from({
            length: rows
          }, function () {
            return Array(columns).fill(-1);
          });
          // Only the original 11x10 three-colour board keeps the verified 2.4
          // generation path (seed parity, including its rare empty cells). Every
          // other board uses a fill that guarantees a coloured cell everywhere,
          // available moves, and no opening triple.
          if (colorCount >= 3 && rows === 11 && columns === 10) this.populate();else this.populateSimple();
          var colors = [2, 1, 4];
          for (var _iterator = _createForOfIteratorHelperLoose(this.cells), _step; !(_step = _iterator()).done;) {
            var row = _step.value;
            for (var col = 0; col < columns; col++) row[col] = row[col] < 0 ? 0 : colors[row[col]];
          }
        }
        var _proto = RescueBoard.prototype;
        _proto.value = function value(_ref) {
          var _this$cells$row$col, _this$cells$row;
          var row = _ref.row,
            col = _ref.col;
          return (_this$cells$row$col = (_this$cells$row = this.cells[row]) == null ? void 0 : _this$cells$row[col]) != null ? _this$cells$row$col : 0;
        };
        _proto.put = function put(_ref2, value) {
          var row = _ref2.row,
            col = _ref2.col;
          this.cells[row][col] = value;
        };
        _proto.fits = function fits(cell, value, ignore) {
          var _this = this;
          var row = cell.row,
            col = cell.col;
          var same = function same(r, c) {
            var _this$cells$r;
            return ((ignore == null ? void 0 : ignore.row) !== r || ignore.col !== c) && ((_this$cells$r = _this.cells[r]) == null ? void 0 : _this$cells$r[c]) === value;
          };
          return !MATCH_PAIRS.some(function (_ref3) {
            var a = _ref3[0],
              b = _ref3[1];
            return same(row + a, col) && same(row + b, col) || same(row, col + a) && same(row, col + b);
          });
        };
        _proto.swap = function swap(a, b) {
          var first = this.value(a);
          this.put(a, this.value(b));
          this.put(b, first);
        };
        _proto.populate = function populate() {
          var _this2 = this;
          var random = function random(min, max) {
            return randomInt(_this2.random, min, max);
          };
          var runs = [];
          var order = [0, 1, 2];
          var col = this.columns - 3;
          var pathCol = col;
          var across = true;
          for (var row = this.rows - 1; row >= 4;) {
            if (row !== this.rows - 1) {
              if (across && row < this.rows - 2 && random(1, 100) < 80) {
                across = false;
                pathCol = col - 1;
              } else {
                across = true;
                if (pathCol >= this.columns - 3) pathCol--;else if (pathCol === 0) pathCol = 1;else if (pathCol < 0) pathCol = 0;else pathCol += random(0, 1) === 0 ? 1 : -1;
                col = pathCol;
              }
            }
            var pick = random(0, 1);
            var color = order[pick];
            order[pick] = order[2];
            order[2] = color;
            for (var slot = 0; slot < 3; slot++) {
              this.put({
                row: across ? row : row - slot,
                col: across ? col + slot : col
              }, color);
            }
            runs.push({
              row: row,
              col: col,
              across: across
            });
            row -= across ? 1 : 3;
          }
          var moved = new Set();
          var key = function key(_ref4) {
            var row = _ref4.row,
              col = _ref4.col;
            return row * _this2.columns + col;
          };
          var _loop = function _loop() {
            var run = _runs[_i];
            var choices = [];
            var offer = function offer(from, to, destination) {
              var _this2$cells$to$row;
              if (destination === void 0) {
                destination = to;
              }
              var color = _this2.value(from);
              var neighbor = (_this2$cells$to$row = _this2.cells[to.row]) == null ? void 0 : _this2$cells$to$row[to.col];
              if (neighbor === undefined || neighbor === color) return;
              if (neighbor !== -1 && (moved.has(key(to)) || !_this2.fits(from, neighbor, to))) return;
              if (_this2.fits(to, color, from)) choices.push({
                from: from,
                to: destination
              });
            };
            for (var offset = 0; offset < 3; offset++) {
              var _row = run.across ? run.row : run.row - 2 + offset;
              var _col = run.across ? run.col + offset : run.col;
              var cell = {
                row: _row,
                col: _col
              };
              if (moved.has(key(cell)) || _this2.value(cell) === -1) continue;
              if (run.across) {
                offer(cell, {
                  row: _row + 1,
                  col: _col
                });
                offer(cell, {
                  row: _row - 1,
                  col: _col
                });
                if (offset === 0) offer(cell, {
                  row: _row,
                  col: _col - 1
                });
                if (offset === 2) offer(cell, {
                  row: _row,
                  col: _col + 1
                });
              } else {
                offer(cell, {
                  row: _row,
                  col: _col + 1
                });
                // The 2.4 generator tests the left neighbor here but records the right one.
                offer(cell, {
                  row: _row,
                  col: _col - 1
                }, {
                  row: _row,
                  col: _col + 1
                });
                if (offset === 0) offer(cell, {
                  row: _row - 1,
                  col: _col
                });
                if (offset === 2) offer(cell, {
                  row: _row + 1,
                  col: _col
                });
              }
            }
            if (choices.length > 0) {
              var _choices$random = choices[random(0, choices.length - 1)],
                from = _choices$random.from,
                to = _choices$random.to;
              _this2.swap(from, to);
              moved.add(key(from));
              moved.add(key(to));
            }
          };
          for (var _i = 0, _runs = runs; _i < _runs.length; _i++) {
            _loop();
          }
          for (var _row2 = 0; _row2 < this.rows; _row2++) {
            var _loop2 = function _loop2() {
              var cell = {
                row: _row2,
                col: _col2
              };
              if (_this2.value(cell) !== -1) return 1; // continue
              var colors = [0, 1, 2].filter(function (color) {
                return _this2.fits(cell, color);
              });
              _this2.put(cell, colors[random(0, colors.length - 1)]);
            };
            for (var _col2 = 0; _col2 < this.columns; _col2++) {
              if (_loop2()) continue;
            }
          }
        }

        // Fill-based generation: no opening triple can form (a cell may only take
        // a colour that fits). A cell can occasionally fit no colour (boxed in by
        // two different pairs, common with two colours), so attempts are only
        // accepted with zero empty cells; retries keep the fewest holes, then the
        // most available moves.
        //
        // The rightmost three columns are planted with a guaranteed solution: in
        // every row the run's left cell is swapped with the cell just left of the
        // run, so swapping it back clears the run. Playing one such move per row
        // opens a full shaft under the stone entry (top-right), so stones can
        // always start falling — a random fill alone leaves ~10% of larger boards
        // with no move touching the entry cells at all.
        ;

        _proto.populateSimple = function populateSimple() {
          var _this3 = this;
          var wanted = Math.max(3, Math.floor(this.rows * this.columns / 10));
          var runStart = this.columns - 3;
          var best = null;
          var bestHoles = Infinity;
          var bestPremade = Infinity;
          var bestShaft = false;
          var bestMoves = -1;
          var _loop3 = function _loop3() {
            for (var _iterator2 = _createForOfIteratorHelperLoose(_this3.cells), _step2; !(_step2 = _iterator2()).done;) {
              var _row5 = _step2.value;
              _row5.fill(-1);
            }
            var reserved = new Set();
            var reserve = function reserve(row, col) {
              return reserved.add(row * _this3.columns + col);
            };
            var _loop4 = function _loop4() {
              var runColor = randomInt(_this3.random, 0, _this3.colorCount - 1);
              var others = Array.from({
                length: _this3.colorCount
              }, function (_, color) {
                return color;
              }).filter(function (color) {
                return color !== runColor;
              });
              var outsideColor = others[randomInt(_this3.random, 0, others.length - 1)];
              _this3.put({
                row: _row3,
                col: runStart - 1
              }, runColor);
              _this3.put({
                row: _row3,
                col: runStart
              }, outsideColor);
              _this3.put({
                row: _row3,
                col: runStart + 1
              }, runColor);
              _this3.put({
                row: _row3,
                col: runStart + 2
              }, runColor);
              reserve(_row3, runStart - 1);
              reserve(_row3, runStart);
              reserve(_row3, runStart + 1);
              reserve(_row3, runStart + 2);
            };
            for (var _row3 = 0; _row3 < _this3.rows; _row3++) {
              _loop4();
            }
            var holes = 0;
            var _loop5 = function _loop5(_row4) {
              var _loop6 = function _loop6(_col3) {
                if (reserved.has(_row4 * _this3.columns + _col3)) return 1; // continue
                var fits = Array.from({
                  length: _this3.colorCount
                }, function (_, color) {
                  return color;
                }).filter(function (color) {
                  return _this3.fits({
                    row: _row4,
                    col: _col3
                  }, color);
                });
                if (fits.length > 0) _this3.put({
                  row: _row4,
                  col: _col3
                }, fits[randomInt(_this3.random, 0, fits.length - 1)]);else holes++;
              };
              for (var _col3 = 0; _col3 < _this3.columns; _col3++) {
                if (_loop6(_col3)) continue;
              }
            };
            for (var _row4 = 0; _row4 < _this3.rows; _row4++) {
              _loop5(_row4);
            }
            var premade = _this3.countPremade();
            var moves = _this3.countMoves();
            // A planted swap can incidentally clear a neighbouring row's planted
            // cells (vertical line through the swapped columns), so the shaft is
            // only guaranteed when some order of the planted moves clears every
            // run — verified by search, not assumed from construction.
            var shaft = holes === 0 && premade === 0 && _this3.plantedSolutionExists(runStart);
            var better = holes < bestHoles || holes === bestHoles && (premade < bestPremade || premade === bestPremade && (shaft !== bestShaft ? !bestShaft : moves > bestMoves));
            if (better) {
              bestHoles = holes;
              bestPremade = premade;
              bestShaft = shaft;
              bestMoves = moves;
              best = _this3.cells.map(function (row) {
                return row.slice();
              });
            }
            if (shaft && moves >= wanted) return 1; // break
          };

          for (var attempt = 0; attempt < 200; attempt++) {
            if (_loop3()) break;
          }
          if (best) {
            for (var row = 0; row < this.rows; row++) {
              for (var col = 0; col < this.columns; col++) this.put({
                row: row,
                col: col
              }, best[row][col]);
            }
          }
        };
        _proto.countPremade = function countPremade() {
          var triples = 0;
          for (var row = 0; row < this.rows; row++) {
            for (var col = 0; col < this.columns; col++) {
              var value = this.value({
                row: row,
                col: col
              });
              if (value < 0) continue;
              if (col + 2 < this.columns && value === this.value({
                row: row,
                col: col + 1
              }) && value === this.value({
                row: row,
                col: col + 2
              })) triples++;
              if (row + 2 < this.rows && value === this.value({
                row: row + 1,
                col: col
              }) && value === this.value({
                row: row + 2,
                col: col
              })) triples++;
            }
          }
          return triples;
        };
        _proto.countMoves = function countMoves() {
          var moves = 0;
          for (var row = 0; row < this.rows; row++) {
            for (var col = 0; col < this.columns; col++) {
              if (this.value({
                row: row,
                col: col
              }) < 0) continue;
              for (var _i2 = 0, _arr = [[0, 1], [1, 0]]; _i2 < _arr.length; _i2++) {
                var _arr$_i = _arr[_i2],
                  dr = _arr$_i[0],
                  dc = _arr$_i[1];
                var from = {
                  row: row,
                  col: col
                };
                var to = {
                  row: row + dr,
                  col: col + dc
                };
                if (to.row >= this.rows || to.col >= this.columns) continue;
                if (this.value(to) < 0 || this.value(to) === this.value(from)) continue;
                this.swap(from, to);
                if (this.neighbors(to).length > 0 || this.neighbors(from).length > 0) moves++;
                this.swap(from, to);
              }
            }
          }
          return moves;
        };
        _proto.neighborsIn = function neighborsIn(cells, match) {
          var at = function at(row, col) {
            var _cells$row$col, _cells$row;
            return (_cells$row$col = (_cells$row = cells[row]) == null ? void 0 : _cells$row[col]) != null ? _cells$row$col : 0;
          };
          var color = at(match.row, match.col);
          var matches = [];
          for (var _i3 = 0, _arr2 = [[0, 1], [1, 0]]; _i3 < _arr2.length; _i3++) {
            var _arr2$_i = _arr2[_i3],
              dr = _arr2$_i[0],
              dc = _arr2$_i[1];
            var line = [];
            for (var _i4 = 0, _OFFSETS = OFFSETS; _i4 < _OFFSETS.length; _i4++) {
              var direction = _OFFSETS[_i4];
              for (var distance = 1; distance <= 2; distance++) {
                var row = match.row + direction * distance * dr;
                var col = match.col + direction * distance * dc;
                if (at(row, col) !== color) break;
                line.push({
                  row: row,
                  col: col
                });
              }
            }
            if (line.length >= 2) matches.push.apply(matches, line);
          }
          if (matches.length > 0) matches.push(match);
          return matches;
        }

        // Apply one planted swap on a copy; succeeds only if the row's run clears.
        ;

        _proto.tryPlantedMove = function tryPlantedMove(cells, row, runStart) {
          var _cells$from$row$from$, _cells$from$row, _cells$to$row$to$col, _cells$to$row;
          var from = {
            row: row,
            col: runStart
          };
          var to = {
            row: row,
            col: runStart - 1
          };
          var first = (_cells$from$row$from$ = (_cells$from$row = cells[from.row]) == null ? void 0 : _cells$from$row[from.col]) != null ? _cells$from$row$from$ : 0;
          var second = (_cells$to$row$to$col = (_cells$to$row = cells[to.row]) == null ? void 0 : _cells$to$row[to.col]) != null ? _cells$to$row$to$col : 0;
          if (!first || !second || first === second) return null;
          var grid = cells.map(function (r) {
            return r.slice();
          });
          grid[from.row][from.col] = second;
          grid[to.row][to.col] = first;
          var cleared = this.neighborsIn(grid, to);
          for (var _iterator3 = _createForOfIteratorHelperLoose(cleared), _step3; !(_step3 = _iterator3()).done;) {
            var cell = _step3.value;
            grid[cell.row][cell.col] = 0;
          }
          var secondMatch = this.neighborsIn(grid, from);
          for (var _iterator4 = _createForOfIteratorHelperLoose(secondMatch), _step4; !(_step4 = _iterator4()).done;) {
            var _cell = _step4.value;
            grid[_cell.row][_cell.col] = 0;
          }
          if (cleared.length === 0 && secondMatch.length === 0) return null;
          if (grid[row][runStart] || grid[row][runStart + 1] || grid[row][runStart + 2]) return null;
          return grid;
        }

        // Exists an order of planted moves that clears every planted run?
        ;

        _proto.plantedSolutionExists = function plantedSolutionExists(runStart) {
          var _this4 = this;
          var full = (1 << this.rows) - 1;
          var seen = new Set();
          var budget = {
            left: 4000
          };
          var search = function search(cells, done) {
            if (done === full) return true;
            if (budget.left-- <= 0) return false;
            var key = done + ':' + cells.map(function (row) {
              return row.join(',');
            }).join('/');
            if (seen.has(key)) return false;
            seen.add(key);
            for (var row = 0; row < _this4.rows; row++) {
              if (done & 1 << row) continue;
              var next = _this4.tryPlantedMove(cells, row, runStart);
              if (next && search(next, done | 1 << row)) return true;
            }
            return false;
          };
          return search(this.cells.map(function (row) {
            return row.slice();
          }), 0);
        }

        /** Best available exchange (most cells cleared), or null when stuck. */;
        _proto.hintMove = function hintMove() {
          var best = null;
          var bestCleared = 0;
          for (var row = 0; row < this.rows; row++) {
            for (var col = 0; col < this.columns; col++) {
              var from = {
                row: row,
                col: col
              };
              if (!this.value(from)) continue;
              for (var _i5 = 0, _arr3 = [[0, 1], [1, 0]]; _i5 < _arr3.length; _i5++) {
                var _arr3$_i = _arr3[_i5],
                  dr = _arr3$_i[0],
                  dc = _arr3$_i[1];
                var to = {
                  row: row + dr,
                  col: col + dc
                };
                if (to.row >= this.rows || to.col >= this.columns) continue;
                if (!this.value(to) || this.value(to) === this.value(from)) continue;
                this.swap(from, to);
                var cleared = this.neighbors(to).length + this.neighbors(from).length;
                this.swap(from, to);
                if (cleared > bestCleared) {
                  bestCleared = cleared;
                  best = {
                    from: from,
                    to: to
                  };
                }
              }
            }
          }
          return best;
        };
        _proto.hasMoves = function hasMoves() {
          return this.hintMove() !== null;
        };
        _proto.neighbors = function neighbors(match) {
          var color = this.value(match);
          var matches = [];
          for (var _i6 = 0, _arr4 = [[0, 1], [1, 0]]; _i6 < _arr4.length; _i6++) {
            var _arr4$_i = _arr4[_i6],
              dr = _arr4$_i[0],
              dc = _arr4$_i[1];
            var line = [];
            for (var _i7 = 0, _OFFSETS2 = OFFSETS; _i7 < _OFFSETS2.length; _i7++) {
              var direction = _OFFSETS2[_i7];
              for (var distance = 1; distance <= 2; distance++) {
                var row = match.row + direction * distance * dr;
                var col = match.col + direction * distance * dc;
                if (this.value({
                  row: row,
                  col: col
                }) !== color) break;
                line.push({
                  row: row,
                  col: col
                });
              }
            }
            if (line.length >= 2) matches.push.apply(matches, line);
          }
          if (matches.length > 0) matches.push(match);
          return matches;
        };
        _proto.exchange = function exchange(_ref5) {
          var from = _ref5.from,
            to = _ref5.to;
          var first = this.value(from);
          var second = this.value(to);
          var distance = Math.abs(from.row - to.row) + Math.abs(from.col - to.col);
          if (distance !== 1 || !first || !second || first === second) return [];
          this.swap(from, to);
          // The original evaluates the piece dragged by the player first.
          var cleared = this.neighbors(to);
          for (var _iterator5 = _createForOfIteratorHelperLoose(cleared), _step5; !(_step5 = _iterator5()).done;) {
            var cell = _step5.value;
            this.put(cell, 0);
          }
          var secondMatch = this.neighbors(from);
          for (var _iterator6 = _createForOfIteratorHelperLoose(secondMatch), _step6; !(_step6 = _iterator6()).done;) {
            var _cell2 = _step6.value;
            this.put(_cell2, 0);
          }
          cleared.push.apply(cleared, secondMatch);
          if (cleared.length === 0) this.swap(from, to);
          return cleared;
        };
        return RescueBoard;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ScrewCell.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Node, SpriteFrame, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Node = module.Node;
      SpriteFrame = module.SpriteFrame;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "4283fy2TFhOCajCpB900+5w", "ScrewCell", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SOUND_AT = 1 / 14;
      var COLLIDER_RELEASE_AT = exports('COLLIDER_RELEASE_AT', 9 / 14);
      var SCREW_OFF_AT = 6 / 14;
      var FINISH_AT = 15 / 14;
      var ScrewCell = exports('ScrewCell', (_dec = ccclass('ScrewCell'), _dec2 = property(Sprite), _dec3 = property(Sprite), _dec4 = property(Node), _dec5 = property([SpriteFrame]), _dec6 = property([SpriteFrame]), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ScrewCell, _Component);
        function ScrewCell() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "jewel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "stick", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "box", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "jewels", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sticks", _descriptor5, _assertThisInitialized(_this));
          _this.elapsed = 0;
          _this.onRelease = null;
          _this.onSound = null;
          return _this;
        }
        var _proto = ScrewCell.prototype;
        _proto.setColor = function setColor(color) {
          if (!color) {
            this.jewel.node.active = this.stick.node.active = false;
            return;
          }
          var index = color === 4 ? 2 : color - 1;
          this.jewel.spriteFrame = this.jewels[index];
          this.stick.spriteFrame = this.sticks[index];
        };
        _proto.unscrew = function unscrew(onRelease, onSound) {
          this.onRelease = onRelease;
          this.onSound = onSound;
        };
        _proto.tick = function tick(dt) {
          var _this$onSound, _this$onRelease;
          var previous = this.elapsed;
          this.elapsed += dt;
          var screw = Math.min(1, this.elapsed / SCREW_OFF_AT);
          this.jewel.node.setPosition(0, 40 * screw);
          this.jewel.node.angle = 360 * screw;
          this.jewel.node.active = this.stick.node.active = screw < 1;
          var drop = Math.max(0, (this.elapsed - SCREW_OFF_AT) / (FINISH_AT - SCREW_OFF_AT));
          this.box.setPosition(0, -400 * Math.pow(drop, 3));
          if (previous < SOUND_AT && this.elapsed >= SOUND_AT) (_this$onSound = this.onSound) == null || _this$onSound.call(this);
          if (previous < COLLIDER_RELEASE_AT && this.elapsed >= COLLIDER_RELEASE_AT) (_this$onRelease = this.onRelease) == null || _this$onRelease.call(this);
          if (this.elapsed >= FINISH_AT) this.node.destroy();
        };
        return ScrewCell;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "jewel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "stick", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "box", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "jewels", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "sticks", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});