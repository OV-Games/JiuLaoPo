cc.Class({
  extends: cc.Component,
  unlockedOptionList: null,
  currOptions: null,
  properties: {},
  init() {
    this.unlockedOptionList = this.getUnlockedOptionList();
  },
  getUnlockedOptionList() {
    var t = [];
    var e = ConfigMgr.getAllTcoOptions();
    for (var i in e) {
      if (e.hasOwnProperty(i)) {
        var r = e[i];
        this.isTcoCanUse(r) && t.push(i);
      }
    }
    return t;
  },
  isTcoCanUse(t) {
    return this.isTcoUnlock(t);
  },
  isTcoUnlock(t) {
    if (Utils.isStringNull(t.unlockCondition)) {
      return true;
    }
    var e = t.unlockCondition.split(":");
    var i = e[0];
    var r = Utils.parseIntParams(e[1], 1);
    return this.checkUnlockCondition(i, r);
  },
  checkUnlockCondition() {
    return true;
  },
  checkTcoPreCondition(t) {
    var e = ConfigMgr.getTcoConditionList(t);
    if (!e || 0 == e.length) {
      return true;
    }
    for (var i = 0; i < e.length; i++) {
      var r = e[i];
      if (this.checkPreCondition(r)) {
        return true;
      }
    }
    return false;
  },
  checkPreCondition(t) {
    if (Utils.isNull(t)) {
      return true;
    }
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      var r = i[0];
      var o = i[1] || 1;
      if (!BattleTcoMgr.tcoChosenList[r] || BattleTcoMgr.tcoChosenList[r] < o) {
        return false;
      }
    }
    return true;
  },
  getAllNormalOptions(t) {
    var e = [];
    for (var i = 0; i < t.length; i++) {
      var r = t[i];
      r.isRare || e.push(r);
    }
    return e;
  },
  getAllRareOptions(t) {
    var e = [];
    for (var i = 0; i < t.length; i++) {
      var r = t[i];
      r.isRare && e.push(r);
    }
    return e;
  },
  getCanChooseOptions(t) {
    var e = [];
    for (var i = 0; i < t.length; i++) {
      var r = t[i];
      var o = ConfigMgr.getTcoConfig(r);
      if (!(o.weight <= 0 || BattleTcoMgr.tcoChosenList[r] && BattleTcoMgr.tcoChosenList[r] >= o.maxTimes)) {
        var n = BattleMgr.currRoomIndex;
        o.roomLimit && n < o.roomLimit || this.checkTcoPreCondition(r) && e.push({
          id: r,
          weight: o.weight || 100,
          isRare: o.isRare
        });
      }
    }
    return e;
  },
  checkStartTco() {
    var t = this.getCanChooseOptions(this.unlockedOptionList);
    return !(t.length < 3 || (this.currOptions = t, 0));
  },
  getRandomChoices() {
    return this._getRandomChoices(this.currOptions, 3);
  },
  _getRandomChoices(t, e) {
    var i = Utils.getRandomListWithWeight(Utils.getCloneArray(t), e);
    var r = [];
    var o = 0;
    for (var n = 0; n < i.length; n++) {
      var a = i[n].id;
      var s = ConfigMgr.getTcoConfig(a);
      var c = s.quality;
      if (this.isTcoValid(s)) {
        r.push(n);
        "green" != c && o++;
      }
    }
    var h = r.length;
    for (var l = 0; l < h; l++) {
      var d = r[l];
      var u = i[d].id;
      switch (ConfigMgr.getTcoConfig(u).quality) {
        case "green":
          0 == o && h < e && (i[d].isRecommend = true);
          break;
        case "blue":
        case "purple":
          i[d].isRecommend = true;
      }
    }
    return i;
  },
  isTcoValid() {
    return false;
  }
});