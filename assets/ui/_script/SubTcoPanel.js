var $z1UiComponent = require("UiComponent");
var $z1SubTcoOption = require("SubTcoOption");
cc.Class({
  extends: $z1UiComponent,
  positions: null,
  isChosen: null,
  properties: {
    options: [$z1SubTcoOption]
  },
  onLoad() {
    this.positions = [];
    for (var t = 0; t < this.options.length; t++) {
      var e = this.options[t];
      e.node.zIndex = t;
      this.positions.push(e.node.position);
    }
  },
  onInit(t) {
    this.isChosen = false;
    this.initOptions(t.options);
  },
  initOptions(t) {
    for (var e = 0; e < this.options.length; e++) {
      this.options[e].init(t[e], this.onChooseItem.bind(this));
    }
    this.startRandom();
  },
  startRandom() {
    var t = this;
    cc.tween(this).delay(2).call(function () {
      t.switchOptionsSide(false);
    }).delay(1).call(function () {
      t.randomExchange(.5);
    }).delay(.5).call(function () {
      t.randomExchange(.45);
    }).delay(.45).call(function () {
      t.randomExchange(.4);
    }).delay(.4).call(function () {
      t.randomExchange(.35);
    }).delay(.35).call(function () {
      t.randomExchange(.3);
    }).delay(.3).call(function () {
      t.randomExchange(.25);
    }).delay(.25).call(function () {
      t.randomExchange(.2);
    }).delay(.2).call(function () {
      t.randomExchange(.2);
    }).delay(.2).call(function () {
      t.randomExchange(.2);
    }).delay(.2).call(function () {
      t.randomExchange(.2);
    }).delay(.2).call(function () {
      t.randomExchange(.15);
    }).delay(.15).call(function () {
      t.randomExchange(.1);
    }).delay(.15).call(function () {
      t.randomExchange(.1);
    }).delay(.15).call(function () {
      t.randomExchange(.15);
    }).delay(.15).call(function () {
      t.randomExchange(.2);
    }).delay(.2).call(function () {
      t.randomExchange(.3);
    }).delay(.3).call(function () {
      t.randomExchange(.4);
    }).delay(.4).call(function () {
      t.randomExchange(.5);
    }).delay(.4).call(function () {
      t.setCanChoose(true);
    }).start();
  },
  setCanChoose(t) {
    for (var e = 0; e < this.options.length; e++) {
      this.options[e].setCanChoose(t);
    }
  },
  switchOptionsSide(t) {
    for (var e = 0; e < this.options.length; e++) {
      this.options[e].switchSide(t);
    }
  },
  randomExchange(t) {
    switch (Utils.random(0, 2)) {
      case 0:
        this.exchangeOptions(1, 2, t);
        break;
      case 1:
        this.exchangeOptions(0, 2, t);
        break;
      case 2:
        this.exchangeOptions(0, 1, t);
    }
  },
  exchangeOptions(t, e, i) {
    var n = this.options[t];
    var o = this.options[e];
    n.moveTo(this.positions[e], i);
    n.node.zIndex = e;
    o.moveTo(this.positions[t], i);
    n.node.zIndex = t;
    this.options[t] = o;
    this.options[e] = n;
  },
  onChooseItem(t) {
    var e = this;
    if (!this.isChosen) {
      this.isChosen = true;
      this.setCanChoose(false);
      t.switchSide(true);
      cc.tween(this).delay(1).call(function () {
        e.switchOptionsSide(true);
      }).delay(2).call(function () {
        PropertyBoardMgr.AddTco(t.propertyBoardId);
        HeroMgr.applyProperty(t.config);
        e.closePanel();
      }).start();
    }
  }
});