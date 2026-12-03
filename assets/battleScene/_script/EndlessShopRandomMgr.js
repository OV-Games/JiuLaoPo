var $z1BattleShopRandomMgr = require("BattleShopRandomMgr");
cc.Class({
  extends: $z1BattleShopRandomMgr,
  properties: {},
  refreshByCoin() {
    this.common_fresh_count++;
    BattleMgr.stageIndex;
    var t = BattleMgr.currRoomIndex;
    this.last_pick_count = this.current_pick_count;
    var e = this.getRandomCount();
    var i = false;
    var r = [];
    var o = this._getBattleViewADCount();
    if (t > 5 && o < 10 && this._getTotalViewADCount() < 100) {
      var n = this._getAllSpecLeveCards(3);
      if (n.length > 0) {
        if (this.spec_card_wait_count <= 0 && Utils.random(100) <= 20 - 5 * this.spec_card_wait_count) {
          var a = n[Utils.random(0, n.length - 1)];
          r.push({
            cardId: a,
            level: 3,
            video: 1
          });
          e--;
          this.spec_card_wait_count = 4;
        }
        i = true;
      }
    }
    if (t > 5 && o < 10 && this._getTotalViewADCount() < 100) {
      var s = this._getAllSpecLeveCards(2);
      if (s.length > 0) {
        if (this.spec_card_wait_count <= 0 && Utils.random(100) <= 10 - 3 * this.spec_card_wait_count) {
          var c = s[Utils.random(0, s.length - 1)];
          r.push({
            cardId: c,
            level: 2
          });
          e--;
          r.push({
            cardId: c,
            level: 3,
            video: 1
          });
          e--;
          this.spec_card_wait_count = 4;
        }
        i = true;
      }
    }
    if (2 == this.common_fresh_count && Utils.random(100) <= 10) {
      r.push(this._randomCardByType("GRID_3"));
      e--;
    }
    for (var h = 0; h < e; h++) {
      r.push(this._normalRefresh());
    }
    i && this.spec_card_wait_count--;
    return r;
  },
  firstRefresh() {
    var t = this.getRandomCount();
    var e = [];
    e.push(this._randomCardByType("GRID_2"));
    t--;
    if (Utils.random(100) <= 30) {
      e.push(this._randomCardByType("HERO_3"));
      t--;
    } else {
      e.push(this._randomCardByType("TAG_weapon"));
      t--;
    }
    e.push(this._randomCardByType("TAG_weapon"));
    t--;
    for (var i = 0; i < t; i++) {
      e.push(this._normalRefresh());
    }
    return e;
  }
});