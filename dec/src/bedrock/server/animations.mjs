/** 服务端动画时间轴及状态转换，保留触发条件和动作顺序。 */
export default {
  "animations/abyssal_controller.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.abyssal_controller.summon": {
        timeline: {
          "5": [
            "/summon dec:abyssal_shadow",
            "/summon dec:abyssal_shadow",
            "/summon dec:abyssal_shadow",
            "/spreadplayers ~~ 8 16 @e[r=2,type=dec:abyssal_shadow]"
          ]
        },
        animation_length: 10,
        loop: true
      },
      "animation.abyssal_controller.teleport": {
        timeline: {
          "5": ["/particle dec:abyssal_controller_spawn_particle ~~~","/execute at @p[tag=gaming] run spreadplayers ~~ 8 16 @s"]
        },
        animation_length: 30,
        loop: true
      }
    }
  },
  "animations/ash_horse.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_horse.sprint": {
        timeline: {
          "1": ["/summon dec:blackstone_thorn ~~~"],
          "2": ["/summon dec:blackstone_thorn ~~~"],
          "0.5": ["/effect @s speed 2 3 true","/summon dec:blackstone_thorn ~~~"],
          "0.75": ["/summon dec:blackstone_thorn ~~~"],
          "1.25": ["/summon dec:blackstone_thorn ~~~"],
          "1.5": ["/summon dec:blackstone_thorn ~~~"],
          "1.75": ["/summon dec:blackstone_thorn ~~~"],
          "2.25": ["/summon dec:blackstone_thorn ~~~"],
          "2.5": ["/summon dec:blackstone_thorn ~~~"]
        },
        animation_length: 10,
        loop: true
      },
      "animation.ash_horse.protect_knight": {"timeline":{"0":["/effect @e[type=dec:ash_knight] resistance 2 7"]},"animation_length":5,"loop":true}
    }
  },
  "animations/ash_horse_head.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_horse_head.drop_thorn": {"timeline":{"2":["/summon dec:blackstone_thorn ~~-1~"]},"animation_length":2,"loop":true},
      "animation.ash_horse_head.teleport": {
        timeline: {
          "13": [
            "/execute as @r[r=70,tag=gaming] at @s positioned ~~1~ run summon dec:ash_horse_head_tp_anchor ~~~",
            "/particle dec:ash_horse_head_teleport_particle ~~~"
          ]
        },
        animation_length: 16,
        loop: true
      }
    }
  },
  "animations/ash_horse_head_tp_anchor.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_horse_head_tp_anchor.particle": {"timeline":{"0.02":["/particle dec:ash_horse_head_teleport_particle ~~3~"]},"animation_length":0.02,"loop":true}
    }
  },
  "animations/ash_knight.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_knight.teleport_prepare": {
        timeline: {
          "0": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "1": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "2": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "3": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "4": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "5": [
            "/execute unless @e[r=5,type=dec:ash_horse] run camera @a[r=32] fade time 0 0.5 1.5 color 15 0 0",
            "/execute unless @e[r=5,type=dec:ash_horse] run tp @a[r=64,c=1,tag=gaming]",
            "/execute unless @e[r=5,type=dec:ash_horse] run particle dec:ash_knight_head_teleport_particle ~~~",
            "/execute if @e[r=5,type=dec:ash_horse] run playanimation @s animation.ash_knight.summon",
            "/execute if @e[r=5,type=dec:ash_horse] run summon dec:ash_sword_phantom ~~3~"
          ],
          "2.5": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "3.5": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "4.25": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "4.5": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ],
          "4.75": [
            "/execute unless @e[r=5,type=dec:ash_horse] at @a[r=64,tag=gaming] run particle dec:ash_knight_head_teleport_particle ~~1~"
          ]
        },
        animation_length: 5,
        loop: true
      }
    }
  },
  "animations/ash_knight_head.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_knight_head.teleport": {
        timeline: {
          "7": [
            "/execute as @r[r=70,tag=gaming] at @s positioned ~~1~ run summon dec:ash_knight_head_tp_anchor ~~~",
            "/particle dec:ash_knight_head_teleport_particle ~~~"
          ]
        },
        animation_length: 9,
        loop: true
      }
    }
  },
  "animations/ash_knight_head_tp_anchor.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.ash_knight_head_tp_anchor.particle": {"timeline":{"0.1":["/particle dec:ash_knight_head_teleport_particle ~~~"]},"animation_length":0.2,"loop":true}
    }
  },
  "animations/disappear.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.disappear.8s": {"timeline":{"8":["@s minecraft:disappear"]},"animation_length":8,"loop":false},
      "animation.disappear.10s": {"timeline":{"10":["@s minecraft:disappear"]},"animation_length":10,"loop":false},
      "animation.disappear.20s": {"timeline":{"20":["@s minecraft:disappear"]},"animation_length":20,"loop":false}
    }
  },
  "animations/escaped_soul_entity.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.escaped_soul_entity": {
        timeline: {
          "0": [],
          "5": [
            "/tag @r[r=64,type=dec:soul_soldier,family=soul_soilder_by_boss_last] add escaped_soul_entity_teleport",
            "/tp @e[tag=escaped_soul_entity_teleport,c=1]",
            "/execute at @e[tag=escaped_soul_entity_teleport,c=1] run particle dec:ghost_spurt_big_particle ~~1~",
            "/tp @e[tag=escaped_soul_entity_teleport] ~ -400 ~",
            "/kill @e[tag=escaped_soul_entity_teleport]",
            "/tag @e[tag=escaped_soul_entity_teleport] remove escaped_soul_entity_teleport"
          ]
        },
        animation_length: 5,
        loop: true
      }
    }
  },
  "animations/everlasting_winter_crystal.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.everlasting_winter_crystal.thorn_surround": {
        timeline: {
          "2": ["/summon dec:ice_thorn ~-2~~2"],
          "0.2": ["/summon dec:ice_thorn ~3~~"],
          "0.5": ["/summon dec:ice_thorn ~3~~1"],
          "0.8": ["/summon dec:ice_thorn ~2~~2"],
          "1.1": ["/summon dec:ice_thorn ~1~~3"],
          "1.4": ["/summon dec:ice_thorn ~~~3"],
          "1.7": ["/summon dec:ice_thorn ~-1~~3"],
          "2.3": ["/summon dec:ice_thorn ~-3~~1"],
          "2.6": ["/summon dec:ice_thorn ~-3~~"],
          "2.9": ["/summon dec:ice_thorn ~-3~~-1"],
          "3.2": ["/summon dec:ice_thorn ~-2~~-2"],
          "3.5": ["/summon dec:ice_thorn ~-1~~-3"],
          "3.8": ["/summon dec:ice_thorn ~~~-3"],
          "4.1": ["/summon dec:ice_thorn ~1~~-3"],
          "4.4": ["/summon dec:ice_thorn ~2~~-2"],
          "4.7": ["/summon dec:ice_thorn ~3~~-1"]
        },
        animation_length: 4.8,
        loop: true
      }
    }
  },
  "animations/everlasting_winter_ghast.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.everlasting_winter_ghast.absorb_frozen_ghast": {
        timeline: {
          "0.5": ["/event entity @e[r=2,type=dec:frozen_ghast,c=1] minecraft:heal_boss"],
          "2.5": ["/event entity @e[r=2,type=dec:frozen_ghast,c=1] minecraft:heal_boss"]
        },
        animation_length: 4,
        loop: true
      },
      "animation.everlasting_winter_ghast.blizzard": {
        timeline: {
          "1": ["/camera @r[m=!1,m=!spectator] fade time 10 0 10 color 180 180 200"],
          "18": ["/camera @r[m=!1,m=!spectator] fade time 10 0 10 color 180 180 200"]
        },
        animation_length: 20,
        loop: true
      },
      "animation.everlasting_winter_ghast.sprint": {
        timeline: {
          "1": [
            "/playsound game.player.attack.strong @a ~~~ 10",
            "/scriptevent dec:sprint 5",
            "/scriptevent dec:sustain_damage freezing;12;10;2;everlasting_winter_ghast_sprint"
          ],
          "2": [
            "/playsound game.player.attack.strong @a ~~~ 10",
            "/scriptevent dec:sprint 5",
            "/scriptevent dec:sustain_damage freezing;12;10;2;everlasting_winter_ghast_sprint"
          ],
          "0.75": [
            "/playanimation @s animation.everlasting_winter_ghast.sprint",
            "/scriptevent dec:sustain_particle dec:everlasting_winter_big_wake_particle;10;2",
            "/scriptevent dec:sustain_particle dec:blizzard_big_wake_particle;20;2"
          ],
          "0.9": ["/tp ~~~ facing @p[m=!spectator,m=!1,r=64]","/summon dec:everlasting_winter_shadow ~~~"],
          "1.75": [
            "/playanimation @s animation.everlasting_winter_ghast.sprint",
            "/scriptevent dec:sustain_particle dec:everlasting_winter_big_wake_particle;10;2",
            "/scriptevent dec:sustain_particle dec:blizzard_big_wake_particle;20;1"
          ],
          "1.9": ["/tp ~~~ facing @p[m=!spectator,m=!1,r=64]","/summon dec:everlasting_winter_shadow ~~~"]
        },
        animation_length: 3,
        loop: true
      }
    }
  },
  "animations/everlasting_winter_ghast_1.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.everlasting_winter_ghast_1.teleport": {
        timeline: {
          "3": [
            "/particle dec:everlasting_winter_box_particle ~~3~",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:teleport_to_1",
            "/event entity @e[type=dec:everlasting_winter_ghast_anchor,c=1] minecraft:summon_ice_thorn"
          ],
          "8": [
            "/particle dec:everlasting_winter_box_particle ~~3~",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:summon",
            "/event entity @s minecraft:teleport_to_2",
            "/event entity @e[type=dec:everlasting_winter_ghast_anchor,c=1] minecraft:summon_laser"
          ]
        },
        animation_length: 10,
        loop: true
      }
    }
  },
  "animations/frozen_ball.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.frozen_ball": {"timeline":{"0.1":["/particle dec:everlasting_winter_wake_particle ~~~"]},"animation_length":0.2,"loop":true}
    }
  },
  "animations/frozen_ghast.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.frozen_ghast.from_boss": {
        timeline: {
          "0.02": [
            "/tp ~~~ facing @e[r=64,type=dec:everlasting_winter_ghast,c=1]",
            "/execute if entity @e[r=64,type=dec:everlasting_winter_ghast] if block ^^^0.1 air run tp ^^^0.1"
          ],
          "0.06": [
            "/tp ~~~ facing @e[r=64,type=dec:everlasting_winter_ghast,c=1]",
            "/execute if entity @e[r=64,type=dec:everlasting_winter_ghast] if block ^^^0.1 air run tp ^^^0.1"
          ]
        },
        animation_length: 0.08,
        loop: true
      }
    }
  },
  "animations/frozen_heart.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.frozen_heart.go_forward": {
        timeline: {"0.05":["/tp ~~~ facing @p[tag=gaming]","/execute if block ^^^1 air run tp ^^^1"]},
        animation_length: 0.1,
        loop: true
      }
    }
  },
  "animations/host_of_deep.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.host_of_deep_track_attack": {
        timeline: {
          "5": ["/execute at @a[tag=gaming,c=3,r=128] run summon evocation_fang ~~~"],
          "10": ["/execute at @a[tag=gaming,c=3,r=128] run summon evocation_fang ~~~"]
        },
        animation_length: 10,
        loop: true
      },
      "animation.host_of_deep_teleport_1": {
        timeline: {
          "15": [
            "/tag @r[type=dec:shadow_of_deep,r=32,c=1] add host_of_deep_teleport",
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "16": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "17": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "18": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "19": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "20": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_spawn_particle ~~~",
            "/tp @s @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1]",
            "/tp @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1] ~ -100 ~",
            "/execute at ~ -100 ~ run kill @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1]"
          ]
        },
        animation_length: 20,
        loop: true
      },
      "animation.host_of_deep_teleport_2": {
        timeline: {
          "10": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "11": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "12": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "13": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "14": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_tip_particle ~~~"
          ],
          "15": [
            "/execute at @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport] run particle dec:host_of_deep_spawn_particle ~~~",
            "/tp @s @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1]",
            "/tp @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1] ~ -100 ~",
            "/execute at ~ -100 ~ run kill @e[type=dec:shadow_of_deep,tag=host_of_deep_teleport,c=1]"
          ]
        },
        animation_length: 15,
        loop: true
      }
    }
  },
  "animations/pirate.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.pirate.run_away": {
        timeline: {"1":["@s minecraft:run_away"],"2":["/effect @s regeneration 3 1"]},
        animation_length: 2.5,
        loop: true
      },
      "animation.pirate.join_fight": {"timeline":{"1":["@s minecraft:join_fight"]},"animation_length":2,"loop":true}
    }
  },
  "animations/playsounds.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.playsound_random_explode": {"timeline":{"0":["/playsound random.explode @a ~~~"]},"animation_length":0.02,"loop":false}
    }
  },
  "animations/portal.json": {
    version: "1.8.0",
    kind: "animations",
    data: {"animation.portal":{"timeline":{"0.5":["/tp ~~~ 0 ~"]},"animation_length":2,"loop":true}}
  },
  "animations/predators.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.predators.summon": {
        timeline: {
          "2": ["/summon dec:vampire_bat_by_boss ~~~"],
          "3.5": ["/summon dec:vampire_bat_by_boss ~~~"],
          "4.3": ["/summon dec:vampire_bat_by_boss ~~~"],
          "4.9": ["/summon dec:vampire_bat_by_boss ~~~"]
        },
        animation_length: 5,
        loop: true
      },
      "animation.predators.attack": {"timeline":{"1":["/summon dec:bat_charger ~~~"]},"animation_length":5,"loop":true}
    }
  },
  "animations/shadow_crystal.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.shadow_crystal": {
        timeline: {
          "10": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~"
          ],
          "20": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~"
          ],
          "30": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~"
          ],
          "40": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/damage @s 20000 magic"
          ],
          "60": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~"
          ],
          "70": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~"
          ],
          "80": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/damage @s 20000 magic"
          ],
          "90": ["/particle dec:ender_fuse_particle ~~~","/summon dec:shadow_fuse ~~~ 0 0 minecraft:spawn_dragon"],
          "120": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/damage @s 20000 magic"
          ],
          "150": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~ 0 0 minecraft:spawn_dragon"
          ],
          "160": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=0] run summon dec:shadow_fuse ~~~",
            "/execute at @a[r=64,m=2] run summon dec:shadow_fuse ~~~",
            "/damage @s 20000 magic"
          ],
          "190": [
            "/particle dec:ender_fuse_particle ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~",
            "/summon dec:shadow_fuse ~~~ 0 0 minecraft:spawn_dragon",
            "/tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:shadow_crystal_defeated.name\" } ] }"
          ],
          "193": ["/event entity @s minecraft:despawn"]
        },
        animation_length: 194,
        loop: true
      }
    }
  },
  "animations/shadow_fuse.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.shadow_fuse": {
        timeline: {
          "3": ["/particle dec:ender_fuse_particle ~~~"],
          "4": [
            "/particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run summon dec:shadow_portal ~~~",
            "/execute as @s[scores={random=-1}] run summon dec:baby_ender_dragon ~~~",
            "/scoreboard players reset @s random"
          ],
          "0.0": ["/spreadplayers ~~ 1 16 @s","/scoreboard players random @s random 0 5"],
          "0.5": ["/particle dec:ender_fuse_particle ~~~"],
          "1.5": ["/particle dec:ender_fuse_particle ~~~"],
          "2.5": ["/particle dec:ender_fuse_particle ~~~"],
          "3.3": ["/particle dec:ender_fuse_particle ~~~"],
          "3.6": ["/particle dec:ender_fuse_particle ~~~"],
          "3.8": ["/particle dec:ender_fuse_particle ~~~"],
          "3.9": ["/particle dec:ender_fuse_particle ~~~"],
          "4.3": ["/kill @s"]
        },
        animation_length: 6,
        loop: true
      }
    }
  },
  "animations/shadow_portal.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.shadow_portal": {
        timeline: {
          "2": ["/particle dec:ender_fuse_particle ~~~"],
          "4": ["/particle dec:ender_fuse_particle ~~~"],
          "6": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute as @s[scores={random=!5}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~"
          ],
          "8": ["/particle dec:ender_fuse_particle ~~~","/scoreboard players random @s random 0 6"],
          "10": ["/particle dec:ender_fuse_particle ~~~"],
          "12": [
            "/particle dec:ender_fuse_particle ~~~",
            "/execute as @s[scores={random=!5}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=7}] minecraft:despawn"
          ],
          "14": ["/particle dec:ender_fuse_particle ~~~","/scoreboard players random @s random 0 6"],
          "16": ["/particle dec:ender_fuse_particle ~~~"],
          "18": [
            "/execute as @s[scores={random=!5}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=6}] minecraft:despawn"
          ],
          "20": ["/particle dec:ender_fuse_particle ~~~","/scoreboard players random @s random 0 6"],
          "22": [
            "/execute as @s[scores={random=!5}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=6}] minecraft:despawn"
          ],
          "24": ["/particle dec:ender_fuse_particle ~~~","/scoreboard players random @s random 0 6"],
          "26": [
            "/execute as @s[scores={random=!6}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=6}] minecraft:despawn",
            "/scoreboard players random @s random 0 6"
          ],
          "28": [
            "/execute as @s[scores={random=!6}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=6}] minecraft:despawn",
            "/scoreboard players random @s random 0 6"
          ],
          "30": [
            "/execute as @s[scores={random=!6}] run particle dec:ender_spot_particle ~~~",
            "/execute as @s[scores={random=0}] run summon dec:shadow_archer ~~~",
            "/execute as @s[scores={random=1}] run summon dec:shadow_creeper ~~~",
            "/execute as @s[scores={random=2}] run summon dec:shadow_zombie ~~~",
            "/execute as @s[scores={random=3}] run summon dec:shadow_skeleton ~~~",
            "/execute as @s[scores={random=4}] run summon dec:end_stone_golem ~~~",
            "/execute as @s[scores={random=5}] run particle dec:ender_spot_particle ~~3.5~",
            "/execute as @s[scores={random=5}] run summon dec:dragon_head ~~4~",
            "/event entity @s[scores={random=6}] minecraft:despawn"
          ],
          "36": ["/particle dec:ender_spot_particle ~~~","/scoreboard players reset @s random"],
          "0.0": ["/scoreboard players random @s random 0 5"],
          "36.2": ["/event entity @s minecraft:despawn"]
        },
        animation_length: 37,
        loop: true
      }
    }
  },
  "animations/shadow_soul_1.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.shadow_soul_1": {
        timeline: {
          "1": ["/effect @e[type=dec:entity_soul_1,c=1] strength 2 2","/effect @e[type=dec:entity_soul_1,c=1] resistance 5 2"],
          "2": ["/effect @e[type=dec:entity_soul_1,c=1] strength 2 2","/effect @e[type=dec:entity_soul_1,c=1] resistance 5 2"]
        },
        animation_length: 2,
        loop: true
      }
    }
  },
  "animations/shadow_soul_2.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.shadow_soul_2": {
        timeline: {
          "1": ["/effect @e[type=dec:entity_soul_1,c=1] speed 2 2","/effect @e[type=dec:entity_soul_1,c=1] resistance 5 2"],
          "2": ["/effect @e[type=dec:entity_soul_1,c=1] speed 2 2","/effect @e[type=dec:entity_soul_1,c=1] resistance 5 2"]
        },
        animation_length: 2,
        loop: true
      }
    }
  },
  "animations/village_portal.json": {
    version: "1.8.0",
    kind: "animations",
    data: {
      "animation.village_portal": {
        timeline: {
          "3": ["/particle dec:village_portal_spurt_particle ~~~"],
          "9": ["/particle dec:village_portal_spurt_particle ~~~"],
          "12": [
            "/particle dec:village_portal_spurt_particle ~~~",
            "/execute if entity @s[scores={random=0..4}] run summon dec:soldier ~~~",
            "/execute if entity @s[scores={random=5..9}] run summon dec:archer ~~~",
            "/execute if entity @s[scores={random=10}] run summon iron_golem ~~~"
          ],
          "15": ["/particle dec:village_portal_spurt_particle ~~~","/scoreboard players random @s random 0 16"],
          "18": ["/particle dec:village_portal_spurt_particle ~~~"],
          "21": [
            "/particle dec:village_portal_spurt_particle ~~~",
            "/execute if entity @s[scores={random=0..4}] run summon dec:soldier ~~~",
            "/execute if entity @s[scores={random=5..9}] run summon dec:archer ~~~",
            "/execute if entity @s[scores={random=10}] run summon iron_golem ~~~",
            "/execute if entity @s[scores={random=11..15}] run summon villager ~~~",
            "/event entity @s[scores={random=16}] minecraft:despawn"
          ],
          "24": ["/particle dec:village_portal_spurt_particle ~~~","/scoreboard players random @s random 0 16"],
          "27": ["/particle dec:village_portal_spurt_particle ~~~"],
          "30": [
            "/particle dec:village_portal_spurt_particle ~~~",
            "/execute if entity @s[scores={random=0..4}] run summon dec:soldier ~~~",
            "/execute if entity @s[scores={random=5..9}] run summon dec:archer ~~~",
            "/execute if entity @s[scores={random=10}] run summon iron_golem ~~~",
            "/execute if entity @s[scores={random=11..15}] run summon villager ~~~",
            "/event entity @s[scores={random=16}] minecraft:despawn"
          ],
          "33": [
            "/particle dec:village_portal_spurt_particle ~~~",
            "/scoreboard players reset @s random",
            "/event entity @s minecraft:despawn"
          ],
          "0.0": ["/scoreboard players random @s random 0 10"]
        },
        animation_length: 34,
        loop: true
      }
    }
  }
};
