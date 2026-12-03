cc.Class({
  extends: cc.Component,
  properties: {},
  playSound(t) {
    AudioMgr.playEffect(t);
  },
  showBattleFx(t) {
    BattleFxMgr.newBattleFx(t, {});
  },
  newMonster(t, e, i, r) {
    i = null == i || null == i ? Define.MONSTER_START_MAX_X - 40 : this.parseFloatParams(i);
    MonsterMgr.newMonster(t, e, i, r);
  },
  newSpecialMonster(t, e, i, r, o) {
    i = null == i || null == i ? Define.MONSTER_START_MAX_X - 40 : this.parseFloatParams(i);
    MonsterMgr.newSpecialMonster(t, e, i, r, o);
  },
  newTcoBox(t, e, i) {
    i = this.parseFloatParams(i);
    MonsterMgr.newTcoBox(t, e, i);
  },
  newMonsterFormation(t, e, i, r) {
    i = this.parseFloatParams(i);
    r = null == r || null == r ? 360 : this.parseFloatParams(r);
    MonsterMgr.newMonsterFormation(t, e, i, r);
  },
  newBarrier(t, e, i) {
    e && i && BarrierMgr.newBarrier(t, e, i);
  },
  newPropertyBoardById(t, e, i) {
    PropertyBoardMgr.newPropertyBoardById(t, e, i);
  },
  newPropertyBoard(t, e) {
    PropertyBoardMgr.newPropertyBoard(t, e);
  },
  newPropertyBoard1(t, e) {
    PropertyBoardMgr.newPropertyBoard1(t, e);
  },
  newPropertyBoard2(t, e) {
    PropertyBoardMgr.newPropertyBoard2(t, e);
  },
  newPropertyBoard3a(t, e) {
    PropertyBoardMgr.newPropertyBoard3a(t, e);
  },
  newPropertyBoard3b(t, e) {
    PropertyBoardMgr.newPropertyBoard3b(t, e);
  },
  newMultiPropertyBoard(t, e, i) {
    PropertyBoardMgr.newMultiPropertyBoard(t, e, i);
  },
  moveCameraX(t, e) {
    t = this.parseFloatParams(t);
    e = this.parseFloatParams(e);
    this.moveCamera({
      x: t,
      y: 0
    }, e);
  },
  moveCamera(t, e, i) {
    this.camera.moveBy(t, e, i);
  },
  parseFloatParams(t) {
    "string" == typeof t && (t = parseFloat(t));
    return t;
  },
  enablePlayerCtrl() {
    GlobalEvent.emit("ENABEL_PLAYER_CTRL");
  },
  disablePlayerCtrl() {
    GlobalEvent.emit("DISABEL_PLAYER_CTRL");
  },
  onMonsterWaveOver() {
    GlobalEvent.emit("MONSTER_WAVE_OVER");
  }
});