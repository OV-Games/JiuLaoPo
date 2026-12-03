var i = {
  CheckConditions(t) {
    for (var e = 0; e < t.length; e++) {
      var i = t[e];
      if (1 != this.CheckCondition(i)) {
        return 0;
      }
    }
    return 1;
  },
  CheckCondition(t) {
    if (!t) {
      return 1;
    }
    switch (t[0]) {
      case "sVip":
        if (!Utils.getRootModel("VipMgr").IsSVIP()) {
          return 0;
        }
        break;
      case "vip":
        if (!Utils.getRootModel("VipMgr").IsVIP()) {
          return 0;
        }
        break;
      default:
        return 0;
    }
    return 1;
  }
};
window.ConditionHelper = i;