var t;
module.exports = {
  config: (t = {
    groupdemb_1: {
      leftPool: "attack_add_100",
      rightPool: "attackSpeed_multi_2",
      checkSum: 1
    },
    groupdemb_2: {
      leftPool: "attack_add_200",
      rightPool: "attack_multi_2",
      checkSum: 1
    },
    groupdemb_3: {
      leftPool: "attack_add_300",
      rightPool: "bulletCount_add_2",
      checkSum: 1
    },
    groupdemb_4: {
      leftPool: "attack_add_500",
      rightPool: "attack_multi_2",
      checkSum: 1
    },
    group_a1: {
      leftPool: "attackSpeed_multi_n7",
      rightPool: "bulletCount_add_n7",
      checkSum: 1
    },
    group_a2: {
      leftPool: "bulletCount_add_n7|attackSpeed_multi_n30",
      rightPool: "attack_add_100",
      isRandom: 1,
      checkSum: 2
    },
    group_a3: {
      leftPool: "attack_add_200",
      rightPool: "attack_multi_n40|bulletCount_add_n15",
      isRandom: 1,
      checkSum: 2
    },
    group_a4: {
      leftPool: "attackSpeed_multi_n30|attack_multi_n30",
      rightPool: "attack_add_200",
      isRandom: 1,
      checkSum: 2
    },
    group_a5: {
      leftPool: "attack_multi_n50",
      rightPool: "attackSpeed_multi_n50|bulletCount_add_n30",
      isRandom: 1,
      checkSum: 2
    },
    group_a6: {
      leftPool: "attack_multi_n50|attackSpeed_multi_n80|attackSpeed_multi_n50",
      rightPool: "attack_add_200",
      isRandom: 1,
      checkSum: 2
    },
    group_a7: {
      leftPool: "attack_add_300",
      rightPool: "attack_multi_n80|attackSpeed_multi_n80|bulletCount_add_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_a8: {
      leftPool: "attack_add_500",
      rightPool: "attack_multi_n80|attackSpeed_multi_n80|bulletCount_add_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_a9: {
      leftPool: "attack_multi_n80|attack_add_n9999|attack_multi_n9999",
      rightPool: "attack_add_9900|attack_add_500",
      isRandom: 1,
      checkSum: 2
    },
    group_a10: {
      leftPool: "attack_add_500|attack_add_9900",
      rightPool: "attack_multi_n90|attack_add_n9999|attack_multi_n9999",
      isRandom: 1,
      checkSum: 2
    },
    group_b1: {
      leftPool: "attackSpeed_multi_n10",
      rightPool: "bulletCount_add_n7",
      checkSum: 1
    },
    group_b2: {
      leftPool: "attack_add_40|attack_multi_n40|attack_multi_n60",
      rightPool: "bulletCount_add_n40",
      isRandom: 1,
      checkSum: 2
    },
    group_b3: {
      leftPool: "attackSpeed_multi_n40|bulletCount_add_n40|attack_multi_n80|attackSpeed_multi_n80",
      rightPool: "attack_add_100",
      isRandom: 1,
      checkSum: 2
    },
    group_b4: {
      leftPool: "attackSpeed_multi_n50|attack_add_200|attackSpeed_multi_n80",
      rightPool: "attack_multi_n50|attack_add_n50",
      isRandom: 1,
      checkSum: 2
    },
    group_b5: {
      leftPool: "attack_multi_n60|attack_add_300|attack_add_n60|attack_multi_n80",
      rightPool: "attackSpeed_multi_n60|bulletCount_add_n60|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_b6: {
      leftPool: "attack_multi_n70|bulletCount_add_n70|bulletCount_add_n70|attack_add_n70|attack_multi_n80",
      rightPool: "attackSpeed_multi_n70|attack_add_500|attack_add_500|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_b7: {
      leftPool: "attack_add_500|attack_add_500|attackSpeed_multi_n80",
      rightPool: "attack_multi_n80|bulletCount_add_n80|bulletCount_add_n80|attack_add_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_b8: {
      leftPool: "attack_add_900|attack_add_900|attack_multi_n85",
      rightPool: "attackSpeed_multi_n85|bulletCount_add_n85|bulletCount_add_n85",
      isRandom: 1,
      checkSum: 2
    },
    group_b9: {
      leftPool: "attack_multi_n85|bulletCount_add_n85|attack_multi_n100|attack_add_n100",
      rightPool: "attack_add_1500|attack_add_1500|attackSpeed_multi_n85",
      isRandom: 1,
      checkSum: 2
    },
    group_b10: {
      leftPool: "attackSpeed_multi_n90|attack_add_9900|attack_add_9900",
      rightPool: "attack_multi_n90|attack_add_n100|attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_c1: {
      leftPool: "bulletCount_add_n7",
      rightPool: "attackSpeed_multi_n10",
      isRandom: 1,
      checkSum: 2
    },
    group_c2: {
      leftPool: "attackSpeed_multi_n10",
      rightPool: "bulletCount_add_n7|attack_add_30",
      isRandom: 1,
      checkSum: 2
    },
    group_c3: {
      leftPool: "attackSpeed_multi_n10",
      rightPool: "bulletCount_add_n7|attack_add_30",
      isRandom: 1,
      checkSum: 2
    },
    group_c4: {
      leftPool: "attack_add_40",
      rightPool: "bulletCount_add_n30|attackSpeed_multi_n50|attack_multi_n50",
      isRandom: 1,
      checkSum: 2
    },
    group_c5: {
      leftPool: "attack_add_100",
      rightPool: "bulletCount_add_n30|attackSpeed_multi_n70",
      isRandom: 1,
      checkSum: 2
    },
    group_c6: {
      leftPool: "attack_add_200",
      rightPool: "bulletCount_add_n40|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_c7: {
      leftPool: "attack_add_1950",
      rightPool: "bulletCount_add_n40|attackSpeed_multi_n80|attack_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_c8: {
      leftPool: "attack_add_4950",
      rightPool: "bulletCount_add_n50|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_c9: {
      leftPool: "attack_add_19950",
      rightPool: "bulletCount_add_n50|attackSpeed_multi_n80|attack_multi_n90",
      isRandom: 1,
      checkSum: 2
    },
    group_c10: {
      leftPool: "attack_add_29950",
      rightPool: "bulletCount_add_n50|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_c11: {
      leftPool: "attack_add_49950",
      rightPool: "bulletCount_add_n60|attackSpeed_multi_n80|attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_c12: {
      leftPool: "attack_add_99950",
      rightPool: "bulletCount_add_n60|attackSpeed_multi_n80|attack_add_n9999|attack_add_n9999",
      isRandom: 1,
      checkSum: 2
    },
    group_c13: {
      leftPool: "attack_add_199950",
      rightPool: "bulletCount_add_n60|attackSpeed_multi_n80|attack_multi_n100|attack_add_n9999|attack_add_n9999",
      isRandom: 1,
      checkSum: 2
    },
    group_c14: {
      leftPool: "attack_add_999950",
      rightPool: "bulletCount_add_n60|attackSpeed_multi_n80|attack_add_n9999|attack_add_n9999",
      isRandom: 1,
      checkSum: 2
    },
    group_c15: {
      leftPool: "attack_add_1999950",
      rightPool: "bulletCount_add_n60|attackSpeed_multi_n80|attack_multi_n100|attack_add_n9999|attack_add_n9999",
      isRandom: 1,
      checkSum: 2
    },
    group_d1: {
      leftPool: "attackSpeed_multi_n20",
      rightPool: "attack_multi_n90",
      checkSum: 1
    },
    group_d2: {
      leftPool: "attack_add_100",
      rightPool: "attackSpeed_multi_n70",
      isRandom: 1,
      checkSum: 2
    },
    group_d3: {
      leftPool: "bulletCount_add_n15",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_d4: {
      leftPool: "attack_multi_n70",
      rightPool: "bulletCount_add_n7",
      isRandom: 1,
      checkSum: 2
    },
    group_d5: {
      leftPool: "attack_multi_n60|attack_add_300|attack_add_n600|attack_multi_n80",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_d6: {
      leftPool: "attack_multi_n70|bulletCount_add_n70|bulletCount_add_n70|attack_add_n70|attack_multi_n80",
      rightPool: "bulletCount_add_n7",
      isRandom: 1,
      checkSum: 2
    },
    group_d7: {
      leftPool: "attack_add_500|attack_add_500|attackSpeed_multi_n80",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_d8: {
      leftPool: "attack_add_900|attack_add_900|attack_multi_n85",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_d9: {
      leftPool: "attack_multi_n90|bulletCount_add_n90|attack_multi_n100|attack_add_n100",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    group_d10: {
      leftPool: "attackSpeed_multi_n90|attack_add_9900|attack_add_9900",
      rightPool: "attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    boss_a0: {
      leftPool: "attackSpeed_multi_n15",
      rightPool: "attackSpeed_multi_n15",
      checkSum: 1
    },
    boss_a1: {
      leftPool: "bulletCount_add_n15",
      rightPool: "attackSpeed_multi_n10|bulletCount_add_n7",
      checkSum: 1
    },
    boss_a2: {
      leftPool: "attackSpeed_multi_n10|attack_add_100",
      rightPool: "bulletCount_add_n7|attackSpeed_multi_n30|attack_add_100",
      checkSum: 1
    },
    boss_a3: {
      leftPool: "attack_add_100|attack_multi_n50",
      rightPool: "attack_add_200|attack_multi_n30|bulletCount_add_n15",
      checkSum: 1
    },
    boss_a4: {
      leftPool: "attackSpeed_multi_n50|attack_add_200|attack_add_100",
      rightPool: "attackSpeed_multi_n30|attack_multi_n30|attack_add_200",
      checkSum: 1
    },
    boss_a5: {
      leftPool: "attack_multi_n80|attackSpeed_multi_n50|bulletCount_add_n60",
      rightPool: "attack_multi_n30|attackSpeed_multi_n30|bulletCount_add_n30",
      checkSum: 1
    },
    boss_a6: {
      leftPool: "attack_multi_n80|attackSpeed_multi_n50|attackSpeed_multi_n50|attack_add_200",
      rightPool: "attack_multi_n30|attackSpeed_multi_n30|attackSpeed_multi_n30|attack_add_200",
      checkSum: 1
    },
    boss_a7: {
      leftPool: "attack_add_300|attack_multi_n80|attackSpeed_multi_n50",
      rightPool: "attack_add_300|attack_multi_n30|attackSpeed_multi_n30|bulletCount_add_n30",
      checkSum: 1
    },
    boss_a8: {
      leftPool: "attack_add_500|attack_multi_n80|attackSpeed_multi_n50|bulletCount_add_n80",
      rightPool: "attack_add_500|attack_multi_n30|attackSpeed_multi_n30|bulletCount_add_n30",
      checkSum: 1
    },
    boss_a9: {
      leftPool: "attack_multi_n50|attack_add_300|attack_add_100|attack_add_900|attack_add_500",
      rightPool: "attack_multi_n30|attack_add_n9999|attack_multi_n9999|attack_add_9900|attack_add_500",
      checkSum: 1
    },
    boss_a10: {
      leftPool: "attack_add_500|attack_add_900|attack_multi_n80|attack_add_300|attack_add_300|attack_add_100",
      rightPool: "attack_add_500|attack_add_9900|attack_multi_n30|attack_add_n9999|attack_multi_n9999",
      checkSum: 1
    },
    loong_a1: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_speed_5|tco_loong_basic_bullet_2",
      isRare: 0,
      checkSum: 2
    },
    loong_a2: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_50|tco_loong_basic_speed_5",
      isRare: 0,
      checkSum: 2
    },
    loong_a3: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_200|tco_loong_basic_speed_10|tco_loong_basic_cross_1|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_400|tco_loong_saw_atk_add_150",
      isRare: 1,
      checkSum: 3
    },
    teammate: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_laser|tco_loong_plane|tco_loong_saw",
      isRare: 1,
      checkSum: 3
    },
    loong_a4: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_50|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_50|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a5: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_100|tco_loong_basic_speed_5|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a6: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_multi_3|tco_loong_basic_atk_add_500|tco_loong_basic_cross_1|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_add_1000|tco_loong_plane_extra|tco_loong_plane_atk_add_1000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_a7: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_100|tco_loong_basic_speed_5|tco_loong_basic_bullet_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a8: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a9: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_bullet_1|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_1000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_a10: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a11: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a12: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_cross_1|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_bullet_1|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_2000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_a13: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_bullet_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a14: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a15: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_multi_3|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_2000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_a16: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a17: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_a18: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_multi_3|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_4000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_a1z: {
      type: "loong",
      leftPool: "tco_loong_basic_speed_10|tco_loong_basic_bullet_6",
      isRare: 1,
      checkSum: 2
    },
    hun_a1: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2",
      isRare: 0,
      checkSum: 2
    },
    hun_a2: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_40|tco_hun_basic_speed_blue_5",
      isRare: 0,
      checkSum: 2
    },
    hun_a3: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_100|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1",
      isRare: 1,
      checkSum: 3
    },
    hun_a4: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_60|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a5: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_60|tco_hun_basic_atk_multi_blue_2|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a6: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_200|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1|tco_hun_basic_crit_orange_50",
      isRare: 1,
      checkSum: 3
    },
    hun_a7: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_120|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a8: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_120|tco_hun_basic_atk_multi_blue_2|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a9: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_500|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1|tco_hun_basic_crit_orange_50",
      isRare: 1,
      checkSum: 3
    },
    hun_a10: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_250|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a11: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_250|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a12: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_800|tco_hun_basic_atk_multi_orange_3|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1|tco_hun_basic_crit_orange_50",
      isRare: 1,
      checkSum: 3
    },
    hun_a13: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_400|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a14: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_400|tco_hun_basic_atk_multi_blue_2|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a15: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_800|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1|tco_hun_basic_crit_orange_50",
      isRare: 1,
      checkSum: 3
    },
    hun_a16: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_400|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a17: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_blue_400|tco_hun_basic_atk_multi_blue_2|tco_hun_basic_speed_blue_5|tco_hun_basic_bullet_blue_2|tco_hun_basic_crit_blue_25",
      isRare: 0,
      checkSum: 2
    },
    hun_a18: {
      type: "hun",
      groupType: 1,
      leftPool: "tco_hun_basic_atk_add_orange_1200|tco_hun_basic_atk_multi_orange_3|tco_hun_basic_speed_orange_10|tco_hun_basic_bullet_orange_4|tco_hun_basic|tco_hun_basic_cross_orange_1|tco_hun_basic_crit_orange_50",
      isRare: 1,
      checkSum: 3
    },
    group_e1: {
      leftPool: "attackSpeed_multi_n10",
      rightPool: "bulletCount_add_n7",
      checkSum: 1
    },
    group_e2: {
      leftPool: "attack_add_40|attack_multi_n40|attack_multi_n60",
      rightPool: "bulletCount_add_n40",
      isRandom: 1,
      checkSum: 2
    },
    group_e3: {
      leftPool: "attackSpeed_multi_n40|bulletCount_add_n40|attack_multi_n80|attackSpeed_multi_n80",
      rightPool: "attack_add_100",
      isRandom: 1,
      checkSum: 2
    },
    group_e4: {
      leftPool: "attackSpeed_multi_n50|attack_add_200|attackSpeed_multi_n80",
      rightPool: "attack_multi_n50|attack_add_n50",
      isRandom: 1,
      checkSum: 2
    },
    group_e5: {
      leftPool: "attack_multi_n60|attack_add_300|attack_add_n60|attack_multi_n80",
      rightPool: "attackSpeed_multi_n60|bulletCount_add_n60|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_e6: {
      leftPool: "attack_multi_n70|bulletCount_add_n70|bulletCount_add_n70|attack_add_n70|attack_multi_n80",
      rightPool: "attackSpeed_multi_n70|attack_add_500|attack_add_500|attackSpeed_multi_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_e7: {
      leftPool: "attack_add_500|attack_add_500|attackSpeed_multi_n80",
      rightPool: "attack_multi_n80|bulletCount_add_n80|bulletCount_add_n80|attack_add_n80",
      isRandom: 1,
      checkSum: 2
    },
    group_e8: {
      leftPool: "attack_add_900|attack_add_900|attack_multi_n85",
      rightPool: "attackSpeed_multi_n85|bulletCount_add_n85|bulletCount_add_n85",
      isRandom: 1,
      checkSum: 2
    },
    group_e9: {
      leftPool: "attack_multi_n85|bulletCount_add_n85|attack_multi_n100|attack_add_n100",
      rightPool: "attack_add_1500|attack_add_1500|attackSpeed_multi_n85",
      isRandom: 1,
      checkSum: 2
    },
    group_e10: {
      leftPool: "attackSpeed_multi_n90|attack_add_9900|attack_add_9900",
      rightPool: "attack_multi_n90|attack_add_n100|attack_multi_n100",
      isRandom: 1,
      checkSum: 2
    },
    loong_b1: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_speed_5|tco_loong_basic_bullet_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250",
      isRare: 0,
      checkSum: 2
    },
    loong_b2: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_50|tco_loong_basic_speed_5|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250",
      isRare: 0,
      checkSum: 2
    },
    loong_b3: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_200|tco_loong_basic_speed_10|tco_loong_laser_bullet_1|tco_loong_laser_atk_add_500|tco_loong_plane_atk_add_400|tco_loong_saw_atk_add_250",
      isRare: 1,
      checkSum: 3
    },
    teammate_b: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_laser|tco_loong_plane|tco_loong_saw",
      isRare: 1,
      checkSum: 3
    },
    loong_b4: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_100|tco_loong_basic_speed_5|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b5: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_100|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_250|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b6: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_multi_3|tco_loong_basic_atk_add_500|tco_loong_basic_cross_1|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_add_1000|tco_loong_plane_extra|tco_loong_plane_atk_add_1000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_b7: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_bullet_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_500|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b8: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b9: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_bullet_1|tco_loong_plane_extra|tco_loong_plane_atk_add_1000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_b10: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_plane_speed_5|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b11: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b12: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_cross_1|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_bullet_1|tco_loong_plane_extra|tco_loong_plane_atk_add_2000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_b13: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_bullet_2|tco_loong_laser_atk_add_600|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b14: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_laser_atk_add_600|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b15: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_multi_3|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_2000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_b16: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_800|tco_loong_laser_speed_5|tco_loong_laser_atk_multi_2|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b17: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_5|tco_loong_basic_atk_multi_2|tco_loong_laser_atk_add_800|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_plane_speed_5|tco_loong_plane_atk_multi_2|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_b18: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_basic_speed_10|tco_loong_basic_atk_multi_3|tco_loong_laser_extra|tco_loong_laser_speed_10|tco_loong_laser_atk_multi_3|tco_loong_plane_extra|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_4000|tco_loong_saw_extra|tco_loong_saw_atk_multi_3|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c1: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_50|tco_loong_gun_speed_5|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c2: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_50|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    teammate_1: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_laser|tco_loong_plane|tco_loong_saw",
      isRare: 2,
      checkSum: 4
    },
    loong_c4: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_100|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_200|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_speed_5",
      isRare: 0,
      checkSum: 2
    },
    loong_c5: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_100|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c6: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_add_2000|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_400|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c7: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_200|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_400|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c8: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_200|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_600|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_100|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c9: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_add_2000|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_1000|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c10: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_300|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_800|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c11: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_300|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_800|tco_loong_laser_speed_5|tco_loong_plane_atk_add_250|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c12: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_multi_3|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_2000|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c13: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_500|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_1500|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_plane_speed_5|tco_loong_saw_atk_add_200|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c14: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_500|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_1500|tco_loong_laser_speed_5|tco_loong_plane_atk_add_500|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c15: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_multi_3|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_4000|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c16: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_500|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_1500|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    teammate_2: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_basic|tco_loong_laser_extra|tco_loong_plane_extra|tco_loong_saw_extra",
      isRare: 2,
      checkSum: 4
    },
    loong_c18: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_1000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_3000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_800|tco_loong_saw_atk_add_500|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c19: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_1000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_3000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_1200|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c20: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_2000|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_3000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_1200|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c21: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_2000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_3000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_1800|tco_loong_saw_atk_add_1000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c22: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_2000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_3000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_1800|tco_loong_saw_atk_add_2000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c23: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_multi_3|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_10000|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    loong_c24: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_3000|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_5000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_2500|tco_loong_plane_speed_5|tco_loong_saw_atk_add_3000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c25: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_3000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_5000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_2500|tco_loong_saw_atk_add_3000|tco_loong_saw_speed_5|tco_loong_saw_time_1|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c26: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_5000|tco_loong_gun_speed_5|tco_loong_gun_bullet_2|tco_loong_laser_atk_add_8000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_5000|tco_loong_saw_atk_add_4000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c27: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_add_5000|tco_loong_gun_speed_5|tco_loong_gun_crit_30|tco_loong_laser_atk_add_8000|tco_loong_laser_speed_5|tco_loong_plane_atk_add_5000|tco_loong_saw_atk_add_4000|tco_loong_saw_speed_5|tco_loong_saw_range_50",
      isRare: 0,
      checkSum: 2
    },
    loong_c28: {
      type: "loong",
      groupType: 1,
      leftPool: "tco_loong_gun_atk_multi_3|tco_loong_gun_bullet_4|tco_loong_gun_cross_1|tco_loong_laser_atk_multi_3|tco_loong_laser_bullet_1|tco_loong_laser_speed_10|tco_loong_plane_atk_multi_3|tco_loong_plane_atk_add_20000|tco_loong_saw_atk_multi_3|tco_loong_saw_speed_10|tco_loong_saw_time_2",
      isRare: 1,
      checkSum: 3
    },
    sub_tco_1: {
      leftPool: "tco_sub_basic_speed_orange_10|tco_sub_basic_bullet_orange_8",
      rightPool: "tco_sub_basic_atk_add_orange_50",
      midPool: "tco_sub_basic",
      checkSum: 1
    },
    sub_tco_2: {
      leftPool: "tco_sub_basic_speed_orange_30|tco_sub_basic_bullet_orange_8",
      rightPool: "tco_sub_basic_atk_add_orange_50|tco_sub_basic_atk_add_orange_800",
      midPool: "tco_sub_basic",
      checkSum: 1
    },
    sub_tco_3: {
      leftPool: "tco_sub_basic_speed_orange_30|tco_sub_basic_bullet_orange_8",
      rightPool: "tco_sub_basic_atk_add_orange_50|tco_sub_basic_atk_add_orange_50000",
      midPool: "tco_sub_basic",
      checkSum: 1
    },
    sub_tco_4: {
      leftPool: "tco_sub_basic_speed_orange_30|tco_sub_basic_bullet_orange_8",
      rightPool: "tco_sub_basic_atk_add_orange_50|tco_sub_basic_atk_add_orange_4990000",
      midPool: "tco_sub_basic",
      checkSum: 1
    }
  }, t.group_d1 = {
    leftPool: "bulletCount_add_n7",
    rightPool: "attackSpeed_multi_n10",
    checkSum: 1
  }, t.group_d2 = {
    leftPool: "attackSpeed_multi_n10|bulletCount_add_n7",
    rightPool: "attack_add_30",
    checkSum: 1
  }, t.group_d3 = {
    leftPool: "attackSpeed_multi_n10|bulletCount_add_n7",
    rightPool: "attack_add_30",
    checkSum: 1
  }, t.group_d4 = {
    leftPool: "attack_add_40|bulletCount_add_n30",
    rightPool: "attackSpeed_multi_n50|attack_multi_n50",
    checkSum: 1
  }, t.group_d5 = {
    leftPool: "attack_add_100|bulletCount_add_n30",
    rightPool: "attackSpeed_multi_n70",
    checkSum: 1
  }, t.group_d6 = {
    leftPool: "attack_add_200|bulletCount_add_n40",
    rightPool: "attackSpeed_multi_n80",
    checkSum: 1
  }, t.group_d7 = {
    leftPool: "attack_add_1950|bulletCount_add_n40",
    rightPool: "attackSpeed_multi_n80|attack_multi_n80",
    checkSum: 1
  }, t.group_d8 = {
    leftPool: "attack_add_4950|bulletCount_add_n50",
    rightPool: "attackSpeed_multi_n80",
    checkSum: 1
  }, t.group_d9 = {
    leftPool: "attack_add_19950|bulletCount_add_n50",
    rightPool: "attackSpeed_multi_n80|attack_multi_n90",
    checkSum: 1
  }, t.group_d10 = {
    leftPool: "attack_add_29950|bulletCount_add_n50",
    rightPool: "attackSpeed_multi_n80",
    checkSum: 1
  }, t.group_d11 = {
    leftPool: "attack_add_49950|bulletCount_add_n60",
    rightPool: "attackSpeed_multi_n80|attack_multi_n100",
    checkSum: 1
  }, t.group_d12 = {
    leftPool: "attack_add_99950|bulletCount_add_n60",
    rightPool: "attackSpeed_multi_n80|attack_add_n9999|attack_add_n9999",
    checkSum: 1
  }, t.group_d13 = {
    leftPool: "attack_add_199950|bulletCount_add_n60",
    rightPool: "attackSpeed_multi_n80|attack_multi_n100|attack_add_n9999|attack_add_n9999",
    checkSum: 1
  }, t.group_d14 = {
    leftPool: "attack_add_999950|bulletCount_add_n60",
    rightPool: "attackSpeed_multi_n80|attack_add_n9999|attack_add_n9999",
    checkSum: 1
  }, t.group_d15 = {
    leftPool: "attack_add_1999950|bulletCount_add_n60",
    rightPool: "attackSpeed_multi_n80|attack_multi_n100|attack_add_n9999|attack_add_n9999",
    checkSum: 1
  }, t.group_e1 = {
    leftPool: "member_add_n10",
    checkSum: 1
  }, t.group_e2 = {
    leftPool: "attackSpeed_multi_n10",
    checkSum: 1
  }, t.group_e3 = {
    leftPool: "attack_add_n20",
    checkSum: 1
  }, t.group_e4 = {
    leftPool: "new_attackSpeed_multi_n40",
    checkSum: 1
  }, t.group_e5 = {
    leftPool: "new_attack_multi_n40",
    checkSum: 1
  }, t.group_e6 = {
    leftPool: "new_bullet_add_n50",
    checkSum: 1
  }, t.group_e7 = {
    leftPool: "new_attack_multi_n50",
    checkSum: 1
  }, t.group_e8 = {
    leftPool: "new_attackSpeed_multi_n40",
    checkSum: 1
  }, t.group_e9 = {
    leftPool: "new_attack_multi_n55",
    checkSum: 1
  }, t.group_e10 = {
    leftPool: "new_attackSpeed_multi_n40",
    checkSum: 1
  }, t.group_e11 = {
    leftPool: "new_bullet_add_n60",
    checkSum: 1
  }, t.group_e12 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e13 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e14 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e15 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e16 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e17 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e18 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e19 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.group_e20 = {
    leftPool: "new_attack_multi_n60",
    checkSum: 1
  }, t.bridge_tco_1 = {
    leftPool: "tco_bridge_basic_atk_multi_orange_3",
    rightPool: "tco_bridge_basic_bullet_orange_1|tco_bridge_basic_speed_blue_10",
    midPool: "tco_bridge_basic_5",
    checkSum: 1
  }, t.bridge_tco_2 = {
    leftPool: "tco_bridge_basic_atk_multi_orange_3|tco_bridge_basic_atk_add_orange_2000",
    rightPool: "tco_bridge_basic_bullet_orange_2|tco_bridge_basic_speed_blue_10",
    midPool: "tco_bridge_basic_5",
    checkSum: 1
  }, t.group_f1 = {
    leftPool: "laser_attackSpeed_multi_n8",
    rightPool: "laser_attack_add_n5",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f2 = {
    leftPool: "laser_attackSpeed_multi_n10",
    rightPool: "laser_attack_add_n20",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f3 = {
    leftPool: "laser_attackSpeed_multi_n10",
    rightPool: "laser_attack_add_n20",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f4 = {
    leftPool: "laser_attackSpeed_multi_n20",
    rightPool: "laser_attack_add_n50",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f5 = {
    leftPool: "laser_attackSpeed_multi_n20|laser_member_add_n20",
    rightPool: "laser_attack_add_n50",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f6 = {
    leftPool: "laser_attackSpeed_multi_n20|laser_member_add_n20",
    rightPool: "laser_attack_add_n50",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f7 = {
    leftPool: "laser_attackSpeed_multi_n60",
    rightPool: "laser_attack_add_n50",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f8 = {
    leftPool: "laser_attackSpeed_multi_n60|laser_member_add_n40",
    rightPool: "laser_attack_add_n100",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f9 = {
    leftPool: "laser_attackSpeed_multi_n60|laser_member_add_n40",
    rightPool: "laser_attack_add_n100",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f10 = {
    leftPool: "laser_attackSpeed_multi_n80",
    rightPool: "laser_attack_add_n200|w_laser_attack_add_n200|w_laser_attack_add_n200",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f11 = {
    leftPool: "laser_attackSpeed_multi_n80|laser_member_add_n60",
    rightPool: "laser_attack_add_n200|w_laser_attack_add_n200|w_laser_attack_add_n200",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f12 = {
    leftPool: "laser_attackSpeed_multi_n80",
    rightPool: "laser_attack_add_n1000|w_laser_attack_add_n500|w_laser_attack_add_n500",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f13 = {
    leftPool: "laser_attackSpeed_multi_n80|laser_member_add_n60",
    rightPool: "laser_attack_add_n1000|w_laser_attack_add_n500|w_laser_attack_add_n500",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f14 = {
    leftPool: "laser_attackSpeed_multi_n80",
    rightPool: "laser_attack_add_n2000|w_laser_attack_add_n1000|w_laser_attack_add_n1000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f15 = {
    leftPool: "laser_attackSpeed_multi_n80|laser_member_add_n90",
    rightPool: "laser_attack_add_n2000|w_laser_attack_add_n1000|w_laser_attack_add_n1000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f16 = {
    leftPool: "laser_attackSpeed_multi_n80|laser_member_add_n90",
    rightPool: "laser_attack_add_n2000|w_laser_attack_add_n2000|w_laser_attack_add_n2000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f17 = {
    leftPool: "laser_attackSpeed_multi_n80",
    rightPool: "laser_attack_add_n2000|w_laser_attack_add_n2000|w_laser_attack_add_n2000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f18 = {
    leftPool: "laser_attackSpeed_multi_n100|laser_member_add_n110",
    rightPool: "laser_attack_add_n5000|w_laser_attack_add_n5000|w_laser_attack_add_n5000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f19 = {
    leftPool: "laser_attackSpeed_multi_n100",
    rightPool: "laser_attack_add_n5000|w_laser_attack_add_n5000|w_laser_attack_add_n5000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_f20 = {
    leftPool: "laser_attackSpeed_multi_n100|laser_member_add_n110",
    rightPool: "laser_attack_add_n10000|w_laser_attack_add_n10000|w_laser_attack_add_n10000",
    isRandom: 1,
    isRare: 1,
    checkSum: 3
  }, t.group_g1 = {
    leftPool: "attack_add_30",
    rightPool: "member_add_n15",
    isRandom: 1,
    checkSum: 2
  }, t.group_g2 = {
    leftPool: "laser_attack_add_n20",
    rightPool: "attackSpeed_multi_n15",
    checkSum: 1
  }, t.group_g3 = {
    leftPool: "w_laser_attack_add_n40|attack_multi_n60",
    rightPool: "new_bullet_add_n50",
    isRandom: 1,
    checkSum: 2
  }, t.group_g4 = {
    leftPool: "n30_attack_add_n60|attack_multi_n70",
    rightPool: "attackSpeed_multi_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g5 = {
    leftPool: "n40_attack_add_n80|attack_multi_n80",
    rightPool: "member_add_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g6 = {
    leftPool: "n40_attack_add_n80|attack_multi_n80",
    rightPool: "attackSpeed_multi_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g7 = {
    leftPool: "n40_attack_add_n120|attack_multi_n80",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80|member_add_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g8 = {
    leftPool: "attack_multi_n80",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g9 = {
    leftPool: "n40_attack_add_n200|attack_multi_n80",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80|member_add_n80",
    isRandom: 1,
    checkSum: 2
  }, t.group_g10 = {
    leftPool: "n40_attack_add_n400|attack_multi_n80",
    rightPool: "attackSpeed_multi_n60",
    isRandom: 1,
    checkSum: 2
  }, t.group_g11 = {
    leftPool: "n40_attack_add_n800|attack_multi_n90",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80",
    isRandom: 1,
    checkSum: 2
  }, t.group_g12 = {
    leftPool: "n40_attack_add_n2000|attack_multi_n90",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80",
    isRandom: 1,
    checkSum: 2
  }, t.group_g13 = {
    leftPool: "n40_attack_add_n4000|attack_multi_n90",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80",
    isRandom: 1,
    checkSum: 2
  }, t.group_g14 = {
    leftPool: "n40_attack_add_n8000|attack_multi_n90",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80",
    isRandom: 1,
    checkSum: 2
  }, t.group_g15 = {
    leftPool: "n40_attack_add_n20000|attack_multi_n90",
    rightPool: "new_bullet_add_n60|attackSpeed_multi_n80",
    isRandom: 1,
    checkSum: 2
  }, t.loongdoor_a1 = {
    leftPool: "tco_member_add_hero_2|tco_member_bullet_2|tco_member_speed_5|tco_member_atk_multi_2|tco_member_speed_10|tco_member_atk_multi_2|tco_member_atk_multi_2|tco_member_atk_multi_2|tco_member_atk_multi_2",
    isRandom: 1,
    params: "10;30;200;500;800;1500;2000;3000;4000",
    checkSum: 2
  }, t.loongdoor_a2 = {
    leftPool: "tco_member_atk_multi_10",
    isRandom: 1,
    params: "14888",
    checkSum: 2
  }, t.group_h1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_atk_add_30",
    checkSum: 2
  }, t.group_h2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_bullet_1|tco_member_atk_add_30",
    checkSum: 2
  }, t.group_h3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_bullet_1|tco_member_atk_add_30",
    checkSum: 2
  }, t.group_h4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_atk_add_30",
    checkSum: 2
  }, t.group_h5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_bullet_1|tco_member_atk_add_50",
    checkSum: 2
  }, t.group_h6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_atk_add_50",
    checkSum: 2
  }, t.group_h7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_50",
    checkSum: 2
  }, t.group_h8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_50",
    checkSum: 2
  }, t.group_h9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_100",
    checkSum: 2
  }, t.group_h10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_100",
    checkSum: 2
  }, t.group_h11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_100",
    checkSum: 2
  }, t.group_h12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_100",
    checkSum: 2
  }, t.group_h13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_200",
    checkSum: 2
  }, t.group_h14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_200",
    checkSum: 2
  }, t.group_h15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_200",
    checkSum: 2
  }, t.group_h16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_200",
    checkSum: 2
  }, t.group_h17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_500",
    checkSum: 2
  }, t.group_h18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_500",
    checkSum: 2
  }, t.group_h19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_500",
    checkSum: 2
  }, t.group_h20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_member_speed_2|tco_member_bullet_1|tco_member_atk_add_500",
    checkSum: 2
  }, t.group_i1 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_atk_add_30",
    rightPool: "tco_member_add_hero_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i2 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_add_hero_1|tco_member_add_hero_1",
    rightPool: "tco_member_atk_add_30|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i3 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_30",
    isRandom: 1,
    checkSum: 4
  }, t.group_i4 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_add_hero_1|tco_member_add_hero_1",
    rightPool: "tco_member_atk_add_30",
    isRandom: 1,
    checkSum: 4
  }, t.group_i5 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_50",
    isRandom: 1,
    checkSum: 4
  }, t.group_i6 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_50|tco_member_atk_add_50|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i7 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_100",
    isRandom: 1,
    checkSum: 4
  }, t.group_i8 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_100|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i9 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_100|tco_member_add_hero_1|tco_member_bullet_1|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i10 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2",
    rightPool: "tco_member_atk_add_250|tco_member_add_hero_1|tco_member_bullet_1|tco_member_bullet_1|tco_member_add_hero_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i11 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_250|tco_member_add_hero_1|tco_member_bullet_1|tco_member_bullet_1|tco_member_add_hero_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i12 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_bullet_1",
    rightPool: "tco_member_atk_add_250",
    isRandom: 1,
    checkSum: 4
  }, t.group_i13 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_bullet_1",
    rightPool: "tco_member_atk_add_250|tco_member_add_hero_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i14 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_add_hero_1|tco_member_add_hero_1",
    rightPool: "tco_member_atk_add_500|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i15 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_add_hero_1",
    rightPool: "tco_member_atk_add_500",
    isRandom: 1,
    checkSum: 4
  }, t.group_i16 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_500|tco_member_add_hero_1|tco_member_bullet_1|tco_member_atk_add_500|tco_member_atk_add_500",
    isRandom: 1,
    checkSum: 4
  }, t.group_i17 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_900|tco_member_add_hero_1|tco_member_atk_add_900|tco_member_atk_add_900",
    isRandom: 1,
    checkSum: 4
  }, t.group_i18 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_atk_multi_2",
    rightPool: "tco_member_atk_add_900|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i19 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_speed_2|tco_member_atk_multi_2",
    rightPool: "tco_member_atk_add_900|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_i20 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_member_speed_2",
    rightPool: "tco_member_atk_add_900|tco_member_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.loongdoor_b1 = {
    leftPool: "tco_member_bullet_2|tco_member_speed_5|tco_member_add_hero_2|tco_member_atk_multi_2|tco_member_atk_multi_2|tco_member_speed_5|tco_member_atk_multi_2|tco_member_atk_multi_2|tco_member_atk_multi_2",
    isRandom: 1,
    params: "10;40;180;400;800;1200;1500;2000;3000",
    checkSum: 2
  }, t.loongdoor_b2 = {
    leftPool: "tco_member_atk_multi_10",
    isRandom: 1,
    params: "10086",
    checkSum: 2
  }, t.loong_d1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_bullet_2|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_d2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_50|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_d3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_200|tco_loong_basic_bullet_2_g|tco_loong_basic_speed_5_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_d5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_d6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_200_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_d7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_500|tco_loong_basic_cross_1|tco_loong_basic_bullet_2_g|tco_loong_basic_speed_5_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_250",
    isRare: 0,
    checkSum: 2
  }, t.loong_d9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_250|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_d10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_multi_3|tco_loong_basic_cross_1|tco_loong_basic_bullet_2_g|tco_loong_basic_speed_5_g|tco_loong_basic_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_500_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_d12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_500_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_d13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_g|tco_loong_basic_atk_add_5000|tco_loong_basic_atk_multi_2_g|tco_loong_basic_speed_5_g|tco_loong_basic_cross_1",
    isRare: 1,
    checkSum: 3
  }, t.loong_d14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_d15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_d16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_g|tco_loong_basic_atk_add_5000|tco_loong_basic_atk_multi_2_g|tco_loong_basic_speed_5_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_d18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_d19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_d21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g|tco_loong_basic_cross_1",
    isRare: 1,
    checkSum: 3
  }, t.loong_d22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loongdoor_c1 = {
    leftPool: "tco_allhero_speed_2|tco_allhero_bullet_2|tco_allhero_speed_5|tco_allhero_atk_multi_2|tco_allhero_atk_multi_2|tco_allhero_speed_5|tco_allhero_atk_multi_2|tco_allhero_atk_multi_2|tco_allhero_atk_multi_2",
    isRandom: 1,
    params: "10;40;180;400;800;1200;2000;2500;3500",
    checkSum: 2
  }, t.loongdoor_c2 = {
    leftPool: "tco_allhero_atk_multi_10",
    isRandom: 1,
    params: "16666",
    checkSum: 2
  }, t.loongdoor_d1 = {
    leftPool: "tco_allhero_speed_5|tco_allhero_atk_add_100|tco_allhero_atk_add_200|tco_allhero_atk_add_300|tco_allhero_atk_add_500|tco_allhero_atk_add_1000|tco_allhero_atk_add_2000|tco_allhero_atk_add_3000|tco_allhero_atk_add_9999|",
    isRandom: 1,
    params: "40;50;200;400;800;1500;2000;2500;3500",
    checkSum: 2
  }, t.loongdoor_d2 = {
    leftPool: "tco_allhero_atk_multi_2p|tco_allhero_atk_multi_2p|tco_allhero_atk_multi_2p|tco_allhero_atk_multi_2p|tco_allhero_atk_multi_2p",
    isRandom: 1,
    params: "200;600;1000;3000;9999",
    checkSum: 2
  }, t.loong_e1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_3|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_e2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_3|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_e3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_200|tco_loong_basic_bullet_2_g|tco_loong_basic_speed_5_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_50|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_e5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_50|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_e6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_50|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_e7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_bullet_2_g|tco_loong_basic_g|tco_loong_basic_atk_add_500|tco_loong_basic_cross_1",
    isRare: 1,
    checkSum: 3
  }, t.loong_e8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_e9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_e10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_10|tco_loong_basic_atk_multi_2_g|tco_loong_basic_g|tco_loong_basic_atk_add_5000|tco_loong_basic_cross_1",
    isRare: 1,
    checkSum: 3
  }, t.loong_e11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_e12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_e13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_9999|tco_loong_basic_atk_multi_2_g|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_e15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_e16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_e18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_e19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_e22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loongdoor_e01 = {
    leftPool: "tco_allhero_wall_1",
    isRandom: 1,
    params: "1999",
    checkSum: 2
  }, t.loongdoor_e02 = {
    leftPool: "tco_allhero_wall_1",
    isRandom: 1,
    params: "15999",
    checkSum: 2
  }, t.loongdoor_e03 = {
    leftPool: "tco_allhero_wall_1",
    isRandom: 1,
    params: "19999",
    checkSum: 2
  }, t.loongdoor_e04 = {
    leftPool: "tco_allhero_wall_basic_cross_1",
    isRandom: 1,
    params: "3000",
    checkSum: 2
  }, t.loongdoor_e05 = {
    leftPool: "tco_allhero_wall_atk_multi_10",
    isRandom: 1,
    params: "6666",
    checkSum: 2
  }, t.loongdoor_e1 = {
    leftPool: "tco_allhero_wall_atk_add_30|tco_allhero_wall_atk_add_300|tco_allhero_wall_atk_add_500|tco_allhero_wall_atk_add_2000|tco_allhero_wall_atk_add_3000|tco_allhero_wall_atk_add_9999",
    isRandom: 1,
    params: "30;300;500;800;3000;5000",
    checkSum: 2
  }, t.loongdoor_e2 = {
    leftPool: "tco_allhero_wall_speed_5|tco_allhero_wall_bullet_1|tco_allhero_wall_speed_5|tco_allhero_wall_bullet_1|tco_allhero_wall_speed_2|tco_allhero_wall_bullet_1",
    isRandom: 1,
    params: "50;300;500;800;3000;5000",
    checkSum: 2
  }, t.loongdoor_e3 = {
    leftPool: "tco_allhero_wall_atk_multi_2|tco_allhero_wall_atk_multi_2|tco_allhero_wall_atk_multi_2|tco_allhero_wall_atk_multi_2|tco_allhero_wall_atk_multi_2",
    isRandom: 1,
    params: "500;2000;4000;6000;19999",
    checkSum: 2
  }, t.loong_f1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_f2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_f3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_5_g|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_100|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_f5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_100|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_f6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_100|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_f7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_bullet_2_g|tco_loong_basic_g|tco_loong_basic_atk_multi_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_f9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_f10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_10|tco_loong_basic_g|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_f12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_f13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_5_g|tco_loong_basic_bullet_2_g|tco_loong_basic_atk_add_9999",
    isRare: 1,
    checkSum: 3
  }, t.loong_f14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_f15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_1000_b|tco_loong_basic_speed_2",
    isRare: 0,
    checkSum: 2
  }, t.loong_f16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_f18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_f19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_f22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loongdoor_f1 = {
    leftPool: "tco_allhero_wall2_bullet_4",
    isRandom: 1,
    params: "18",
    checkSum: 2
  }, t.loongdoor_f2 = {
    leftPool: "tco_allhero_wall2_atk_add_500|tco_allhero_wall2_crit_25|tco_allhero_wall2_atk_multi_2",
    isRandom: 1,
    params: "300;1500;3000",
    checkSum: 2
  }, t.loongdoor_f3 = {
    leftPool: "tco_allhero_wall2_atk_multi_2|tco_allhero_wall2_atk_multi_2|tco_allhero_wall2_atk_multi_2|tco_allhero_wall2_atk_multi_2|tco_allhero_wall2_atk_multi_2|tco_allhero_wall2_atk_multi_2",
    isRandom: 1,
    params: "500;800;1500;2000;6000;19999",
    checkSum: 2
  }, t.loongdoor_f4 = {
    leftPool: "tco_allhero_wall2_speed_10",
    isRandom: 1,
    params: "18",
    checkSum: 2
  }, t.loongdoor_f5 = {
    leftPool: "tco_allhero_wall2_basic_cross_1|tco_allhero_wall2_basic|tco_allhero_wall2_atk_multi_10_p|tco_allhero_wall_2|tco_allhero_wall_1",
    isRandom: 1,
    params: "3333;6666;8888;2000;999999",
    checkSum: 2
  }, t.loongdoor_f6 = {
    leftPool: "tco_allhero_wall2_atk_add_666666",
    isRandom: 1,
    params: "16666",
    checkSum: 2
  }, t.loong_g1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_g2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_g3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_5_g|tco_loong_basic_bullet_2_g|tco_loong_basic_atk_multi_2_g|tco_loong_basic_atk_add_100_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_g5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_g6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_g7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_bullet_2_g|tco_loong_basic_g|tco_loong_basic_atk_multi_2_g|tco_loong_basic_cross_1|tco_loong_basic_atk_add_500",
    isRare: 1,
    checkSum: 3
  }, t.loong_g8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_200_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_g9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_200_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_g10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_10|tco_loong_basic_atk_multi_2_g|tco_loong_basic_atk_add_1000|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_g12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_g13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_9999|tco_loong_basic_g|tco_loong_basic_atk_multi_3|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_1000_b|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_g15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_1000_b|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_g16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_g18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_g19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_g22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loongdoor_g1 = {
    leftPool: "tco_allhero_wall3_speed_5",
    isRandom: 1,
    params: "15",
    checkSum: 2
  }, t.loongdoor_g2 = {
    leftPool: "tco_allhero_wall3_atk_add_60|tco_allhero_wall3_atk_add_300|tco_allhero_wall3_speed_10|tco_allhero_wall3_basic_cross_1",
    isRandom: 1,
    params: "100;600;3500;5500",
    checkSum: 2
  }, t.loongdoor_g3 = {
    leftPool: "tco_allhero_wall3_atk_add_1000|tco_allhero_wall3_atk_add_3000|tco_allhero_wall3_atk_add_6000|tco_allhero_wall3_atk_add_10000",
    isRandom: 1,
    params: "1000;3000;8000;15000",
    checkSum: 2
  }, t.loongdoor_g4 = {
    leftPool: "tco_allhero_wall3_atk_add_88888",
    isRandom: 1,
    params: "10000",
    checkSum: 2
  }, t.loongdoor_g5 = {
    leftPool: "tco_allhero_wall3_bullet_2",
    isRandom: 1,
    params: "15",
    checkSum: 2
  }, t.loongdoor_g6 = {
    leftPool: "tco_allhero_wall3_basic_cross_1|tco_allhero_wall3_bullet_1|tco_allhero_wall2_speed_2",
    isRandom: 1,
    params: "500;2000;5000",
    checkSum: 2
  }, t.loongdoor_g7 = {
    leftPool: "tco_allhero_wall3_atk_multi_2|tco_allhero_wall3_atk_multi_2|tco_allhero_wall3_atk_multi_2|tco_allhero_wall3_atk_multi_2",
    isRandom: 1,
    params: "2000;6000;10000;15000",
    checkSum: 2
  }, t.loongdoor_g8 = {
    leftPool: "tco_allhero_wall3_atk_add_666666",
    isRandom: 1,
    params: "16666",
    checkSum: 2
  }, t.loongdoor_g9 = {
    leftPool: "tco_allhero_wall3_1|tco_allhero_wall3_basic",
    isRandom: 1,
    params: "1999;3400",
    checkSum: 2
  }, t.loongdoor_g10 = {
    leftPool: "tco_allhero_wall3_atk_multi_10",
    isRandom: 1,
    params: "29999",
    checkSum: 2
  }, t.loong_h1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_h2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_50",
    isRare: 0,
    checkSum: 2
  }, t.loong_h3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_5_g|tco_loong_basic_bullet_2_g|tco_loong_basic_atk_add_100_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_h5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_h6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_100",
    isRare: 0,
    checkSum: 2
  }, t.loong_h7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_bullet_2_g|tco_loong_basic_cross_1|tco_loong_basic_atk_add_1000|tco_loong_basic_speed_5_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_200_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_h9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_200_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_h10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_10|tco_loong_basic_atk_add_1000|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_h12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_bullet_1|tco_loong_basic_atk_add_500_b",
    isRare: 0,
    checkSum: 2
  }, t.loong_h13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_9999|tco_loong_basic_g|tco_loong_basic_atk_multi_3|tco_loong_basic_bullet_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_1000_b|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_h15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_speed_2|tco_loong_basic_atk_add_1000_b|tco_loong_basic_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.loong_h16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_h18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g|tco_loong_basic_bullet_1_g",
    isRare: 0,
    checkSum: 2
  }, t.loong_h19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.loong_h22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_loong_basic_atk_add_3000|tco_loong_basic_speed_2_g",
    isRare: 1,
    checkSum: 3
  }, t.group_j1 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2",
    rightPool: "tco_hopper_basic_atk_add_10|tco_hopper_laser_atk_add_100|tco_hopper_saw_atk_add_10|tco_hopper_plane_atk_add_300|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_j2 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2",
    rightPool: "tco_hopper_basic_atk_add_10|tco_hopper_laser_atk_add_100|tco_hopper_saw_atk_add_10|tco_hopper_plane_atk_add_300|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    isRandom: 1,
    checkSum: 4
  }, t.group_j3 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_10|tco_hopper_laser_atk_add_100|tco_hopper_saw_atk_add_10|tco_hopper_plane_atk_add_300|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j4 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_50|tco_hopper_laser_atk_add_500|tco_hopper_saw_atk_add_25|tco_hopper_plane_atk_add_300|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j5 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_50|tco_hopper_laser_atk_add_500|tco_hopper_saw_atk_add_25|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j6 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_50|tco_hopper_laser_atk_add_500|tco_hopper_saw_atk_add_25|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j7 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_50|tco_hopper_laser_atk_add_500|tco_hopper_saw_atk_add_25|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j8 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_500|tco_hopper_laser_atk_add_2000|tco_hopper_saw_atk_add_250|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j9 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_500|tco_hopper_laser_atk_add_2000|tco_hopper_saw_atk_add_250|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j10 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_500|tco_hopper_laser_atk_add_2000|tco_hopper_saw_atk_add_250|tco_hopper_plane_atk_add_1000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j11 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_500|tco_hopper_laser_atk_add_2000|tco_hopper_saw_atk_add_250|tco_hopper_plane_atk_add_5000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j12 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_500|tco_hopper_laser_atk_add_2000|tco_hopper_saw_atk_add_250|tco_hopper_plane_atk_add_5000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j13 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_5000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j14 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_5000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j15 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_10000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j16 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_10000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j17 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_10000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_j18 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_basic_speed_2s|tco_hopper_laser_speed_2|tco_hopper_saw_speed_2|tco_hopper_basic_bullet_1|tco_hopper_laser_bullet_1",
    rightPool: "tco_hopper_basic_atk_add_2500|tco_hopper_laser_atk_add_5000|tco_hopper_saw_atk_add_1250|tco_hopper_plane_atk_add_10000|tco_hopper_plane_speed_2",
    isRandom: 1,
    checkSum: 4
  }, t.group_js1 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_speed_5|tco_hopper_laser_speed_5|tco_hopper_saw_speed_5",
    isRandom: 1,
    checkSum: 4
  }, t.group_js2 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_speed_5|tco_hopper_laser_speed_5|tco_hopper_saw_speed_5",
    isRandom: 1,
    checkSum: 4
  }, t.group_js3 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_atk_add_200_g|tco_hopper_laser_atk_add_2000_g|tco_hopper_saw_atk_add_200_g",
    isRandom: 1,
    checkSum: 4
  }, t.group_js4 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_atk_add_1000_g|tco_hopper_laser_atk_add_10000_g|tco_hopper_saw_atk_add_600_g",
    isRandom: 1,
    checkSum: 4
  }, t.group_js5 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_atk_add_5000_g|tco_hopper_laser_atk_add_10000_g|tco_hopper_saw_atk_add_2000_g",
    isRandom: 1,
    checkSum: 4
  }, t.group_js6 = {
    type: "loong",
    groupType: 2,
    leftPool: "tco_hopper_add_hero3_1|tco_hopper_add_hero2_1|tco_hopper_add_hero_1|tco_hopper_add_hero4_1|tco_hopper_laser_bullet_2|tco_hopper_basic_bullet_2|tco_hopper_saw_range_50|tco_hopper_plane_speed_5",
    rightPool: "tco_hopper_basic_cross_1|tco_hopper_saw_time_1|tco_hopper_basic_atk_add_5000_g|tco_hopper_laser_atk_add_10000_g|tco_hopper_saw_atk_add_2000_g",
    isRandom: 1,
    checkSum: 4
  }, t.loongdoor_h1 = {
    leftPool: "tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2",
    isRandom: 1,
    params: "1000;2500;5500;15500;19000",
    checkSum: 2
  }, t.loongdoor_h2 = {
    leftPool: "tco_hopper_wall_atk_multi_10",
    isRandom: 1,
    params: "49999",
    checkSum: 2
  }, t.loongdoor_h3 = {
    leftPool: "tco_hopper_wall_speed_5|tco_hopper_wall_atk_add_20|tco_hopper_wall_atk_add_50|tco_hopper_wall_atk_add_100|tco_hopper_wall_atk_add_500|tco_hopper_wall_atk_add_1000|tco_hopper_wall_atk_add_3000|tco_hopper_wall_atk_add_6000",
    isRandom: 1,
    params: "50;500;1500;2000;5500;8000;15500;19000",
    checkSum: 2
  }, t.loongdoor_h4 = {
    leftPool: "tco_hopper_wall_atk_add_500|tco_hopper_wall_atk_add_1000|tco_hopper_wall_atk_add_3000",
    isRandom: 1,
    params: "300;2500;4000",
    checkSum: 2
  }, t.loongdoor_h5 = {
    leftPool: "tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2|tco_hopper_wall_atk_multi_2",
    isRandom: 1,
    params: "300;2500;4000",
    checkSum: 2
  }, t.snake_a1 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv1|tco_snake_laser_atk_lv1|tco_snake_saw_atk_lv1|tco_snake_plane_atk_lv1|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a2 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv1|tco_snake_laser_atk_lv1|tco_snake_saw_atk_lv1|tco_snake_plane_atk_lv1|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a3 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_add_hero_1|tco_snake_add_hero2_1|tco_snake_add_hero3_1|tco_snake_add_hero4_1|tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv1|tco_snake_laser_atk_g_lv1|tco_snake_saw_atk_g_lv1|tco_snake_plane_atk_g_lv1",
    isRare: 1,
    checkSum: 3
  }, t.snake_a4 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv2|tco_snake_laser_atk_lv2|tco_snake_saw_atk_lv2|tco_snake_plane_atk_lv2|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a5 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv2|tco_snake_laser_atk_lv2|tco_snake_saw_atk_lv2|tco_snake_plane_atk_lv2|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a6 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv2|tco_snake_laser_atk_lv2|tco_snake_saw_atk_lv2|tco_snake_plane_atk_lv2|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a7 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_add_hero_1|tco_snake_add_hero2_1|tco_snake_add_hero3_1|tco_snake_add_hero4_1|tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv2|tco_snake_laser_atk_g_lv2|tco_snake_saw_atk_g_lv2|tco_snake_plane_atk_g_lv2",
    isRare: 1,
    checkSum: 3
  }, t.snake_a8 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv2|tco_snake_laser_atk_lv2|tco_snake_saw_atk_lv2|tco_snake_plane_atk_lv2|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a9 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv2|tco_snake_laser_atk_lv2|tco_snake_saw_atk_lv2|tco_snake_plane_atk_lv2|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a10 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_add_hero_1|tco_snake_add_hero2_1|tco_snake_add_hero3_1|tco_snake_add_hero4_1|tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv2|tco_snake_laser_atk_g_lv2|tco_snake_saw_atk_g_lv2|tco_snake_plane_atk_g_lv2",
    isRare: 1,
    checkSum: 3
  }, t.snake_a11 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv3|tco_snake_laser_atk_lv3|tco_snake_saw_atk_lv3|tco_snake_plane_atk_lv3|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a12 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv3|tco_snake_laser_atk_lv3|tco_snake_saw_atk_lv3|tco_snake_plane_atk_lv3|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a13 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_add_hero_1|tco_snake_add_hero2_1|tco_snake_add_hero3_1|tco_snake_add_hero4_1|tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv3|tco_snake_laser_atk_g_lv3|tco_snake_saw_atk_g_lv3|tco_snake_plane_atk_g_lv3",
    isRare: 1,
    checkSum: 3
  }, t.snake_a14 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv4|tco_snake_laser_atk_lv4|tco_snake_saw_atk_lv4|tco_snake_plane_atk_lv4|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a15 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_atk_lv4|tco_snake_laser_atk_lv4|tco_snake_saw_atk_lv4|tco_snake_plane_atk_lv4|tco_snake_basic_speed_2|tco_snake_laser_speed_2|tco_snake_saw_speed_2|tco_snake_plane_speed_2|tco_snake_basic_bullet_1|tco_snake_laser_bullet_1",
    isRare: 0,
    checkSum: 2
  }, t.snake_a16 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 1,
    checkSum: 3
  }, t.snake_a17 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 0,
    checkSum: 2
  }, t.snake_a18 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 0,
    checkSum: 2
  }, t.snake_a19 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 1,
    checkSum: 3
  }, t.snake_a20 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 1,
    checkSum: 3
  }, t.snake_a21 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 1,
    checkSum: 3
  }, t.snake_a22 = {
    type: "loong",
    groupType: 1,
    leftPool: "tco_snake_basic_bullet_2|tco_snake_laser_bullet_2|tco_snake_saw_range_50|tco_snake_basic_cross_1|tco_snake_saw_time_1|tco_snake_basic_speed_5|tco_snake_laser_speed_5|tco_snake_saw_speed_5|tco_snake_plane_speed_5|tco_snake_basic_atk_multi_2|tco_snake_laser_atk_multi_2|tco_snake_saw_atk_multi_2|tco_snake_basic_atk_g_lv4|tco_snake_laser_atk_g_lv4|tco_snake_saw_atk_g_lv4|tco_snake_plane_atk_g_lv4",
    isRare: 1,
    checkSum: 3
  }, t.snakedoor_a1 = {
    leftPool: "tco_snake_wall_add_hero_1",
    isRandom: 1,
    params: "15",
    checkSum: 2
  }, t.snakedoor_a2 = {
    leftPool: "tco_snake_wall_add_hero3_1",
    isRandom: 1,
    params: "15",
    checkSum: 2
  }, t.snakedoor_a3 = {
    leftPool: "tco_snake_wall_atk_add_100|tco_snake_wall_atk_add_600|tco_snake_wall_atk_add_1000|tco_snake_wall_atk_add_3000|tco_snake_wall_atk_add_5000|tco_snake_wall_atk_add_10000",
    isRandom: 1,
    params: "300;1000;2000;5000;8000;9000",
    checkSum: 2
  }, t.snakedoor_a4 = {
    leftPool: "tco_snake_wall_atk_multi_2|tco_snake_wall_atk_multi_2|tco_snake_wall_atk_multi_2|tco_snake_wall_atk_multi_2",
    isRandom: 1,
    params: "2000;6000;10000;15000",
    checkSum: 2
  }, t.snakedoor_a5 = {
    leftPool: "tco_snake_wall_atk_add_6666|tco_snake_wall_atk_add_88888",
    isRandom: 1,
    params: "16666;28888",
    checkSum: 2
  }, t.snakedoor_a6 = {
    leftPool: "tco_snake_wall_atk_multi_10",
    isRandom: 1,
    params: "9999",
    checkSum: 2
  }, t.snakedoor_a7 = {
    leftPool: "tco_snake_wall_speed_lv1|tco_snake_wall_speed_lv2|tco_snake_wall_speed_lv3|tco_snake_wall_speed_lv4",
    isRandom: 1,
    params: "66;888;2666;6888",
    checkSum: 2
  }, t.snakedoor_b1 = {
    leftPool: "tco_snake_wall1_a1|tco_snake_wall1_a2|tco_snake_wall1_a3|tco_snake_wall1_a4|tco_snake_wall1_a5|tco_snake_wall1_a6|tco_snake_wall1_a7|tco_snake_wall1_a8|tco_snake_wall1_a9|tco_snake_wall1_a10",
    isRandom: 1,
    params: "188;266;666;888;2888;3666;6666;8888;16666;18888",
    checkSum: 2
  }, t.snakedoor_b2 = {
    leftPool: "tco_snake_wall1_b1|tco_snake_wall1_b2|tco_snake_wall1_b3|tco_snake_wall1_b4|tco_snake_wall1_b5|tco_snake_wall1_b6|tco_snake_wall1_b7|tco_snake_wall1_b8|tco_snake_wall1_b9|tco_snake_wall1_b10",
    isRandom: 1,
    params: "8;66;88;666;2888;3666;6666;8888;16666;18888",
    checkSum: 2
  }, t.snakedoor_b3 = {
    leftPool: "tco_snake_wall1_c1|tco_snake_wall1_c2|tco_snake_wall1_c3|tco_snake_wall1_c4|tco_snake_wall1_c5|tco_snake_wall1_c6|tco_snake_wall1_c7|tco_snake_wall1_c8|tco_snake_wall1_c9|tco_snake_wall1_c10",
    isRandom: 1,
    params: "88;666;2888;4666;5888;6666;8666;8888;16666;18888",
    checkSum: 2
  }, t)
};