var $z1BattleRole = require("BattleRole");
cc.Class({
  extends: $z1BattleRole,
  data: null,
  config: null,
  entityType: null,
  templateId: null,
  _battleComponents: null,
  basePropertyList: null,
  buffPropertyList: null,
  realPropertyList: null,
  _hp: null,
  _armor: null,
  _speedX: null,
  _speedY: null,
  _spriteOriginX: null,
  abnormalStateList: null,
  isSelfKill: null,
  properties: {
    shootAimNode: cc.Node,
    hpBarNode: cc.Node,
    battleComponents: {
      visible: false,
      get() {
        this._battleComponents || (this._battleComponents = this.getComponents("BattleComponent"));
        return this._battleComponents;
      }
    },
    hp: {
      visible: false,
      get() {
        return this._hp;
      },
      set(t) {
        t = Math.max(t, 0);
        if ((t = Math.min(t, this.getProperty(Define.BATTLE_PROPERTY.maxHp))) !== this._hp) {
          var e = this._hp;
          this._hp = t;
          this.onHpChanged(e, t);
        }
      }
    },
    armor: {
      visible: false,
      get() {
        return this._armor;
      },
      set(t) {
        t = Math.max(t, 0);
        if ((t = Math.min(t, this.getProperty(Define.BATTLE_PROPERTY.maxHp))) !== this._armor) {
          var e = this._armor;
          this._armor = t;
          this.onArmorChanged(e, t);
        }
      }
    },
    worldPosition: {
      visible: false,
      get() {
        return this.getSpritePosition();
      }
    },
    speedX: {
      visible: false,
      get() {
        return this._speedX;
      },
      set(t) {
        t !== this._speedX && (this._speedX = t);
      }
    },
    speedY: {
      visible: false,
      get() {
        return this._speedY;
      },
      set(t) {
        t !== this._speedY && (this._speedY = t);
      }
    }
  },
  init(t, e) {
    this.data = t;
    this.config = e;
    this._super(t);
    this.entityType = t.entityType;
    this.templateId = t.templateId;
    this.basePropertyList = t.properties;

    // // 在这里添加怪物血量加成
    // if (this.entityType === Define.ENTITY_TYPE.MONSTER) {
    //   if (this.basePropertyList[Define.BATTLE_PROPERTY.maxHp]) {
    //       this.basePropertyList[Define.BATTLE_PROPERTY.maxHp] += 1;  // 怪物血量+1
    //   }
    // }

    this.buffPropertyList = {};
    this.realPropertyList = {};
    this.abnormalStateList = {};
    this._speedX = 0;
    this._speedY = 0;
    this._spriteOriginX = this.spriteNode.x;
    this.repelSpeed = 0;
    this.isSelfKill = false;
    this.setToOriginalColor();
    for (var i = 0; i < this.battleComponents.length; i++) {
      var n = this.battleComponents[i];
      n.setOwner(this);
      n.init(t);
    }
    this.onInit();
  },
  onInit() {
    for (var t = 0; t < this.battleComponents.length; t++) {
      this.battleComponents[t].onInit();
    }
  },
  onUse() {
    for (var t = 0; t < this.battleComponents.length; t++) {
      this.battleComponents[t].onUse();
    }
  },
  onUnuse() {
    for (var t = 0; t < this.battleComponents.length; t++) {
      this.battleComponents[t].onUnuse();
    }
    this.resetSpriteNodePosition();
  },
  setBaseProperty(t, e) {
    this.basePropertyList[t] = e;
    this.updateRealProperty(t);
  },
  getBaseProperty(t) {
    return this.basePropertyList[t];
  },
  addBaseProperty(t, e) {
    this.basePropertyList[t] = this.basePropertyList[t] || 0;
    this.basePropertyList[t] += e;
    this.updateRealProperty(t);
  },
  minusBaseProperty(t, e) {
    this.basePropertyList[t] = this.basePropertyList[t] || 0;
    this.basePropertyList[t] -= e;
    this.updateRealProperty(t);
  },
  devideBaseProperty(t, e) {
    if (0 != e) {
      this.basePropertyList[t] = this.basePropertyList[t] || 0;
      if (0 != this.basePropertyList[t]) {
        this.basePropertyList[t] /= e, this.updateRealProperty(t);
      }
    }
  },
  multiplyBaseProperty(t, e) {
    this.basePropertyList[t] = this.basePropertyList[t] || 0;
    this.basePropertyList[t] *= e;
    this.updateRealProperty(t);
  },
  setBuffProperty(t, e) {
    this.buffPropertyList[t] = e;
  },
  getBuffProperty(t) {
    return this.buffPropertyList[t];
  },
  addBuffProperty(t, e, i, n) {
    e = e || 0;
    i = i || 0;
    n = n || 1;
    var o = this.buffPropertyList[t];
    if (o) {
      o.percent = o.percent || 0;
      o.offset = o.offset || 0;
      o.percent += e * n;
      o.offset += i * n;
    } else {
      this.buffPropertyList[t] = {
        percent: e * n,
        offset: i * n
      };
    }
    this.updateRealProperty(t);
  },
  reduceBuffProperty(t, e, i, n) {
    e = e || 0;
    i = i || 0;
    n = n || 1;
    var o = this.buffPropertyList[t];
    if (o) {
      o.percent = o.percent || 0;
      o.offset = o.offset || 0;
      o.percent -= e * n;
      o.offset -= i * n;
      this.updateRealProperty(t);
    }
  },
  addBuff(t, e) {
    undefined === e && (e = 1);
    this.emitEvent("ADD_BUFF", t, e);
  },
  removeBuff(t, e) {
    this.emitEvent("REMOVE_BUFF", t, e);
  },
  getProperty(t, e) {
    undefined === e && (e = 0);
    if (!this.realPropertyList || Utils.isNull(this.realPropertyList[t])) {
      if (Utils.isNull(this.basePropertyList[t])) {
        return e;
      } else {
        return this.basePropertyList[t];
      }
    } else {
      if (Utils.isNull(this.realPropertyList[t])) {
        return e;
      } else {
        return this.realPropertyList[t];
      }
    }
  },
  updateRealProperty(t) {
    var e = this.getProperty(t);
    var i = 0;
    if (this.buffPropertyList[t]) {
      var n = this.buffPropertyList[t];
      var o = n.percent;
      var s = n.offset;
      o && (o /= 100);
      o++;
      var a = this.basePropertyList[t] || 0;
      i = Math.round(a * o + s);
      this.realPropertyList[t] = i;
    } else {
      delete this.realPropertyList[t];
    }
    switch (t) {
      case Define.BATTLE_PROPERTY.maxHp:
        this.onMaxHpChanged(e, i);
        break;
      default:
        this.emitEvent("ON_PROPERTY_CHANGED_" + t, e, i);
    }
  },
  replaceWeapon(t) {
    this.getProperty("bullet");
    this.realPropertyList.bullet = t;
  },
  onMaxHpChanged(t, e) {
    if (this.hp > 0 && e > t) {
      this.hp += e - t;
    } else {
      this.hp > e && (this.hp = e);
    }
    this.emitEvent("ON_MAX_HP_CHANGED", t, e);
  },
  showFx(t, e) {
    undefined === e && (e = {});
    e.templateId = t;
    e.launcher = this;
    BattleFxMgr.newBattleFx(t, e);
  },
  getShootAimPosition() {
    if (this.shootAimNode) {
      return this.shootAimNode.convertToWorldSpaceAR(cc.v2(0, 0));
    } else {
      return this.node.position;
    }
  },
  onCollisionEnter() {},
  killSelf() {
    this.hp = 0;
    this.isSelfKill = true;
    this.onDead();
  },
  isDead() {
    return this.hp <= 0;
  },
  onHitTarget(t) {
    this.emitEvent("ON_HIT_TARGET", t);
  },
  onBeHit(t, e, i, n, o) {
    this.playHitSound();
    var s = 0;
    if (this.armor >= e) {
      this.armor -= e;
    } else {
      s = e - this.armor;
      this.hp -= s;
      this.armor = 0;
    }
    this.showDamageNum(s, i, o);
    this.onRepel(n);
    this.setToHitColor();
    this.checkDead();
    return s;
  },
  playHitSound() {
    AudioMgr.playEffect(this.config.hitSound);
  },
  setToOriginalColor() {
    this.unschedule(this.setToOriginalColor);
    this.spriteNode.color = cc.Color.WHITE;
  },
  setToHitColor() {
    this.spriteNode.color = Define.CHARACTER_ON_HIT_COLOR;
    this.unschedule(this.setToOriginalColor);
    this.scheduleOnce(this.setToOriginalColor, .1);
  },
  resetSpriteNodePosition() {
    cc.Tween.stopAllByTag(101);
    this.spriteNode.x = this._spriteOriginX;
  },
  onHitShake() {
    var t = 8 * this.dir.x;
    cc.Tween.stopAllByTag(101);
    this.spriteNode.x = this._spriteOriginX;
    cc.tween(this.spriteNode).by(.05, {
      x: -t
    }).by(.05, {
      x: t
    }).tag(101).start();
  },
  showDamageNum(t, e) {
    if (!(t <= 0)) {
      t = Math.ceil(t);
      var i = this.getHpNodePosition();
      i.y -= 40;
      var n = {
        tip: t,
        position: i,
        zIndex: this.node.zIndex + 1
      };
      this.showDamageNumFx(e, n);
    }
  },
  showDamageNumFx(t, e) {
    if (t) {
      this.showFx("damageNumCrit", e);
    } else {
      this.showFx("damageNum", e);
    }
  },
  onRepel(t) {
    t > this.repelSpeed && (this.repelSpeed = t);
    this.emitEvent("ON_REPEL");
  },
  setTargetPosition(t, e) {
    var i = this.getProperty("speed");
    var n = this.worldPosition;
    if (e) {
      this.dir = this.dir || Utils.getRightDir();
    } else if (t.x >= n.x) {
      this.dir = Utils.getRightDir();
    } else {
      this.dir = Utils.getLeftDir();
    }
    var o = Utils.getSpeedByPosition(i, n, t);
    this._speedX = o.speedX;
    this._speedY = o.speedY;
  },
  setHpFull() {
    this.hp = this.getProperty(Define.BATTLE_PROPERTY.maxHp);
  },
  getHpPercent() {
    if (this.hp <= 0) {
      return 0;
    } else {
      return this.hp / this.getProperty(Define.BATTLE_PROPERTY.maxHp);
    }
  },
  isHpFull() {
    return this.hp >= this.getProperty(Define.BATTLE_PROPERTY.maxHp);
  },
  addHp(t) {
    this.hp += t;
    this.showFx("FxHeal");
  },
  recover() {
    var t = this.getProperty(Define.BATTLE_PROPERTY.maxHp);
    if (this.hp < t) {
      this.hp = t;
      this.showFx("FxHeal");
    }
    this.emitEvent("ON_RECOVER");
  },
  revive(t) {
    if (!this.isDead()) {
      return false;
    }
    var e = this.getProperty(Define.BATTLE_PROPERTY.maxHp);
    this.hp = e * t / 100;
    this.showFx("FxHeal");
    this.emitEvent("ON_REVIVE");
    return true;
  },
  isArmorFull() {
    return this.armor >= this.getProperty(Define.BATTLE_PROPERTY.maxHp);
  },
  addArmor(t) {
    this.armor += t;
    this.showFx("FxArmor");
  },
  addArmorByPermillage(t) {
    var e = this.getProperty(Define.BATTLE_PROPERTY.maxHp);
    var i = e - this.armor;
    var n = Math.floor(e * t / 1e3);
    this.addArmor(Math.min(i, n));
  },
  getHpNodePosition() {
    if (this.hpBarNode) {
      return this.hpBarNode.convertToWorldSpaceAR(cc.v2(0, 0));
    } else {
      return this.worldPosition;
    }
  },
  getAttackRangeModify() {
    var t = this.config.attackRangeModify || 0;
    if (t > 0) {
      return t * (610 - this.worldPosition.x);
    } else {
      return 0;
    }
  },
  addBattleComponent(t) {
    var e = this.addComponent(t);
    e && e.setOwner(this);
    return e;
  },
  onHpChanged(t, e) {
    this.emitEvent("ON_HP_CHANGED", t, e);
  },
  getArmorPercent() {
    if (this.armor <= 0) {
      return 0;
    } else {
      return this.armor / this.getProperty(Define.BATTLE_PROPERTY.maxHp);
    }
  },
  onArmorChanged(t, e) {
    this.emitEvent("ON_ARMOR_CHANGED", t, e);
  },
  checkDead() {
    this.isDead() && this.onDead();
  },
  onDead() {
    this.emitEvent("ON_DEAD", this);
  },
  onDeadEnd() {
    this.emitEvent("ON_DEAD_END", this);
  },
  getTag() {
    return this.config.tag;
  },
  setAbnormalState(t, e) {
    if (!(this.abnormalStateList[t] && this.abnormalStateList[t] > e)) {
      this.abnormalStateList[t] = e;
      this.emitEvent("ON_ABNORMAL_STATE_CHANGED", t, e);
    }
  },
  removeAbnormalState(t) {
    this.abnormalStateList[t] = 0;
    this.emitEvent("ON_ABNORMAL_STATE_CHANGED", t, 0);
  },
  isAbnormalState(t) {
    return this.abnormalStateList[t] && this.abnormalStateList[t] > 0;
  }
});