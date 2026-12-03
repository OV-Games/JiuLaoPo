module.exports = {
  config: {
    idle: {
      idle: 0,
      walk: 1,
      hit: 1,
      attack: 1,
      jump: 1,
      reload: 1,
      down: 0,
      dead: 1,
      checkSum: 7
    },
    walk: {
      idle: 1,
      walk: 0,
      hit: 1,
      attack: 1,
      jump: 1,
      reload: 1,
      down: 0,
      dead: 1,
      checkSum: 7
    },
    hit: {
      idle: 1,
      walk: 0,
      hit: 1,
      attack: 0,
      jump: 0,
      reload: 0,
      down: 0,
      dead: 1,
      checkSum: 4
    },
    attack: {
      idle: 1,
      walk: 0,
      hit: 1,
      attack: 1,
      jump: 1,
      reload: 1,
      down: 1,
      dead: 1,
      checkSum: 8
    },
    jump: {
      idle: 1,
      walk: 1,
      hit: 1,
      attack: 1,
      jump: 0,
      reload: 1,
      down: 1,
      dead: 1,
      checkSum: 8
    },
    reload: {
      idle: 1,
      walk: 1,
      hit: 1,
      attack: 1,
      jump: 1,
      reload: 0,
      down: 1,
      dead: 1,
      checkSum: 8
    },
    down: {
      idle: 1,
      walk: 1,
      hit: 1,
      attack: 1,
      jump: 1,
      reload: 1,
      down: 0,
      dead: 1,
      checkSum: 8
    },
    dead: {
      idle: 0,
      walk: 0,
      hit: 0,
      attack: 0,
      jump: 0,
      reload: 0,
      down: 0,
      dead: 0,
      checkSum: 1
    }
  }
};