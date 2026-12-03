var $z1MonsterMgr$$1 = require("MonsterMgr");
cc.Class({
  extends: $z1MonsterMgr$$1,
  properties: {},
  onLoad() {
    this._super();
    this.loongCount = 0;
    this.loongRoot = this.monsterModelRoot.children;
    this.delayDic = {};
    this.prefabLoadTime = {};
  },
  newLoongNode(t, e, i, r, o, n) {
    var a = this;
    var s = t.split(":");
    s.length > 1 && (t = s[Utils.random(0, s.length - 1)]);
    var c = ConfigMgr.getCharacterConfig(t);
    if (c) {
      var h = {};
      h.entityType = Define.ENTITY_TYPE.MONSTER;
      h.templateId = t;
      if (BattleMgr.isSubBattle()) {
        h.dir = Utils.getRightDir();
      } else {
        h.dir = Utils.getLeftDir();
      }
      h.position = cc.v2(n, o);
      h.properties = this.getMonsterProperties(c);
      h.loongIndex = r;
      window.BattleTcoMgr && (h.buffList = BattleTcoMgr.getBuffList("monster"));
      var l = c.prefab;
      this.monsterCount += e.length;
      var d;
      var u = [];
      if (!this.delayDic[l]) {
        this.prefabLoadTime[l] = Utils.getTimestamp();
        d = true;
      }
      var f = function f(t) {
        var i = t;
        var r = JSON.parse(JSON.stringify(h));
        a.monsterSumCount++;
        r.index = a.monsterSumCount;
        var o = e[i].nodeCount;
        Utils.isStringNull(e[i].tcoGroup) || (r.tcoGroup = e[i].tcoGroup);
        var n = function n(t) {
          a.monsterPool.getObj(l, function (e) {
            if (!a.delayDic[l]) {
              var n = Utils.getTimestamp() - a.prefabLoadTime[l];
              a.prefabLoadTime[l] = n;
              a.delayDic[l] = n / 1e3 * BattleMgr.getLoongSpeed(r.loongIndex);
            }
            e.parent = a.loongRoot[r.loongIndex];
            e.setSiblingIndex(0);
            var s = cc.v2(r.position.x, r.position.y);
            d || a.calculateLoongPosition(s, a.delayDic[l], r.loongIndex);
            e.position = s;
            var h = e.getComponent("Monster");
            var f = e.getComponent("LoongNode");
            if (u[i]) {
              u[i].addNodes(f);
            } else {
              h.init(r, c);
              h.onUse();
              a.monsterList.push(h);
              u[i] = h;
            }
            t == Math.floor(o / 2) && f.setFoot(r.index % 2 == 1 && Math.random() > .5);
            f.Init(u[i], c.spine);
            a.calculateLoongPosition(r.position, Define.LOONG_NODE_INTERVAL_X, r.loongIndex);
          });
        };
        for (var s = 0; s < o; s++) {
          n(s);
        }
        a.calculateLoongPosition(h.position, o * Define.LOONG_NODE_INTERVAL_X, h.loongIndex);
      };
      for (var g = 0; g < e.length; g++) {
        f(g);
      }
    }
  },
  calculateLoongPosition(t, e, i) {
    switch (BattleMgr.stageType) {
      case Define.STAGE_TYPE.CHONG:
        this._calculatePositionForChoong(t, e, i);
        break;
      case Define.STAGE_TYPE.SNAKE:
        this._calculatePositionForSnake(t, e, i);
        break;
      case 0:
      case Define.STAGE_TYPE.LOONG:
      default:
        this._calculatePositionForLoong(t, e, i);
    }
  },
  _calculatePositionForLoong(t, e, i) {
    switch (BattleMgr.stageIndex) {
      case 2:
        if (0 == i) {
          t.y += e;
        } else {
          t.x += e;
        }
        break;
      case 1:
        t.y += e;
        break;
      case 0:
      default:
        t.x -= e;
    }
  },
  _calculatePositionForChoong(t, e) {
    switch (BattleMgr.stageIndex) {
      case 1:
        t.x += e;
        break;
      case 0:
      default:
        t.x -= e;
    }
  },
  _calculatePositionForSnake(t, e) {
    switch (BattleMgr.stageIndex) {
      case 0:
      default:
        t.x -= e;
    }
  },
  newLoongHead(t, e, i, r, o) {
    var n = this;
    var a = t.split(":");
    a.length > 1 && (t = a[Utils.random(0, a.length - 1)]);
    var s = ConfigMgr.getCharacterConfig(t);
    if (s) {
      var c = {};
      c.entityType = Define.ENTITY_TYPE.MONSTER;
      c.templateId = t;
      if (BattleMgr.isSubBattle()) {
        c.dir = Utils.getRightDir();
      } else {
        c.dir = Utils.getLeftDir();
      }
      c.position = cc.v2(r, i);
      c.properties = this.getMonsterProperties(s);
      c.buffList = [];
      window.BattleTcoMgr && (c.buffList = c.buffList.concat(BattleTcoMgr.getBuffList("monster")));
      Utils.isStringNull(s.defaultBuffs) || (c.buffList = c.buffList.concat(s.defaultBuffs.split("|")));
      var h = s.prefab;
      this.monsterCount++;
      this.monsterSumCount++;
      this.loongCount++;
      c.index = this.monsterSumCount;
      c.loongIndex = e;
      BattleMgr.setLoongSpeed(e, o);
      this.monsterPool.getObj(h, function (t) {
        t.parent = n.loongRoot[e];
        t.position = c.position;
        var i = t.getComponent("Monster");
        i.init(c, s);
        i.onUse();
        t.getComponent("LoongNode").Init(i);
        n.monsterList.push(i);
      });
    }
  },
  isMonsterClear() {
    return this.monsterCount <= 1;
  },
  isLoongDead(t) {
    var e = this.loongRoot[t].children;
    return RoomMgr.roomEventExecutor.isOver(t) && e.length <= 1;
  }
});