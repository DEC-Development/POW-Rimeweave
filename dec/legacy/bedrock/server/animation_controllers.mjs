/** 服务端动画时间轴及状态转换，保留触发条件和动作顺序。 */
export default {
  "animation_controllers/abyssal_controller.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.abyssal_controller": {
        states: {
          default: {
            transitions: [{"ticking":"(1.0)"}],
            on_entry: [
              "/execute positioned ~29 60 ~ run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-29 60 ~ run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~ 60 ~29 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~ 60 ~-29 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-21 60 ~-21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~21 60 ~-21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-21 60 ~21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~21 60 ~21 run particle dec:bubble_line_particle ~~~"
            ]
          },
          ticking: {
            transitions: [{"default":"(1.0)"}],
            on_entry: [
              "/execute positioned ~29 60 ~ run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-29 60 ~ run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~ 60 ~29 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~ 60 ~-29 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-21 60 ~-21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~21 60 ~-21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~-21 60 ~21 run particle dec:bubble_line_particle ~~~",
              "/execute positioned ~21 60 ~21 run particle dec:bubble_line_particle ~~~"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/ash_sword_phantom.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ash_sword_phantom": {
        states: {
          default: {"transitions":[{"werewolf1":"query.has_target"}]},
          werewolf1: {"transitions":[{"werewolf":"query.has_target"}]},
          werewolf: {
            transitions: [{"werewolf1":"query.has_target"}],
            on_entry: [
              "/tp ~~~ facing @p[tag=gaming]",
              "/execute if block ^^^0.05 air run tp ^^^0.27",
              "/execute if entity @a[tag=gaming,r=2] run tag @s add ash_sword_phantom_attack",
              "/execute if entity @s[tag=ash_sword_phantom_attack] run damage @a[r=2,tag=gaming] 11 entity_attack entity @s",
              "/execute if entity @s[tag=ash_sword_phantom_attack] run particle dec:ash_sword_phantom_particle ~~~",
              "/execute if entity @s[tag=ash_sword_phantom_attack] run playsound game.player.attack.strong @a ~~~ 10 1 1",
              "/execute if entity @s[tag=ash_sword_phantom_attack] run event particle dec:ash_sword_phantom_particle ~~~",
              "/execute if entity @s[tag=ash_sword_phantom_attack] run event entity @s minecraft:despawn"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/bat_charger.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.bat_charger": {
        states: {
          default: {"transitions":[{"werewolf1":"query.has_target"}]},
          werewolf1: {"transitions":[{"werewolf":"query.has_target"}]},
          werewolf: {
            transitions: [{"werewolf1":"query.has_target"}],
            on_entry: [
              "/tp ~~~ facing @p[tag=gaming]",
              "/execute if block ^^^0.05 air run tp ^^^0.1",
              "/execute if entity @a[tag=gaming,r=2] run tag @s add bat_charger_explode",
              "/execute if entity @s[tag=bat_charger_explode] run damage @a[r=5,tag=gaming] 30 entity_explosion entity @s",
              "/execute if entity @s[tag=bat_charger_explode] run particle dec:bat_dust_spurt_particle ~~1~",
              "/execute if entity @s[tag=bat_charger_explode] run event entity @s minecraft:despawn"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/dark_werewolf.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.dark_werewolf": {
        states: {
          default: {"transitions":[{"werewolf1":"query.has_target"}]},
          werewolf1: {"transitions":[{"werewolf":"query.has_target"}]},
          werewolf: {
            transitions: [{"werewolf1":"query.has_target"}],
            on_entry: [
              "/execute if entity @a[r=3] run effect @e[family=werewolf,family=monster,r=20] regeneration 5 0",
              "/execute if entity @a[r=3] run effect @e[family=radiate,family=monster,r=20] resistance 5 2",
              "/execute if entity @a[r=3] run effect @e[family=radiate,family=monster,r=5] resistance 5 3"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/frozen_shadow.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.frozen_shadow": {
        states: {
          default: {"transitions":[{"werewolf1":"query.has_target"}]},
          werewolf1: {"transitions":[{"werewolf":"query.has_target"}]},
          werewolf: {
            transitions: [{"werewolf1":"query.has_target"}],
            on_entry: [
              "/tp ~~~ facing @p[tag=gaming]",
              "/execute if block ^^^0.05 air run tp ^^^0.1",
              "/execute if entity @a[tag=gaming,r=0.5] run tag @s add frozen_shadow_explode",
              "/execute if entity @s[tag=frozen_shadow_explode] run damage @a[r=4,tag=gaming] 42 entity_explosion entity @s",
              "/execute if entity @s[tag=frozen_shadow_explode] run particle dec:everlasting_winter_explode_particle ~~1~",
              "/execute if entity @s[tag=frozen_shadow_explode] run event entity @s minecraft:despawn"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/host_of_deep.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.host_of_deep_around": {
        states: {
          default: {
            transitions: [{"ticking":"(1.0)"}],
            on_entry: ["/effect @e[r=4,rm=1.5,family=!deep] wither 6 0","/particle dec:wither_wake_ball_particle ~~~"]
          },
          ticking: {
            transitions: [{"default":"(1.0)"}],
            on_entry: ["/effect @e[r=4,rm=1.5,family=!deep] wither 6 0","/particle dec:wither_wake_ball_particle ~~~"]
          }
        }
      }
    }
  },
  "animation_controllers/illusioner_blindness.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.illusioner_blindness": {
        states: {
          default: {"transitions":[{"walking":"(1.0)"}],"on_entry":["/effect @e[r=2] blindness 20 1"]},
          walking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/effect @e[r=2] blindness 20 1"]}
        }
      }
    }
  },
  "animation_controllers/nuke.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.nuke": {
        states: {
          default: {
            transitions: [{"ticking":"(1.0)"}],
            on_entry: [
              "/effect @e[r=30] nausea 7 0",
              "/effect @e[r=10] poison 5 1",
              "/effect @e[r=5] wither 3 1",
              "/tag @e[type=creeper,r=100] add radiate",
              "/tag @e[type=enderman,r=100] add radiate",
              "/tag @e[type=spider,r=100] add radiate",
              "/tag @e[type=cave_spider,r=100] add radiate",
              "/tag @e[type=skeleton,r=100] add radiate",
              "/effect @e[r=40,type=dec:radiate_creeper] resistance 5 5",
              "/particle minecraft:knockback_roar_particle ~~~",
              "/execute positioned as @e[type=creeper,tag=radiate] run summon dec:radiate_creeper",
              "/execute positioned as @e[type=enderman,tag=radiate] run summon dec:radiate_enderman",
              "/execute positioned as @e[type=spider,tag=radiate] run summon dec:radiate_spider",
              "/execute positioned as @e[type=cave_spider,tag=radiate] run summon dec:radiate_spider",
              "/execute positioned as @e[type=skeleton,tag=radiate] run summon dec:radiate_skeleton",
              "/execute as @e[type=!player,tag=radiate] at @s run tp ~ -100 ~"
            ]
          },
          ticking: {
            transitions: [{"default":"(1.0)"}],
            on_entry: [
              "/effect @e[r=30] nausea 7 0",
              "/effect @e[r=10] poison 5 1",
              "/effect @e[r=5] wither 3 1",
              "/tag @e[type=creeper,r=100] add radiate",
              "/tag @e[type=enderman,r=100] add radiate",
              "/tag @e[type=spider,r=100] add radiate",
              "/tag @e[type=cave_spider,r=100] add radiate",
              "/tag @e[type=skeleton,r=100] add radiate",
              "/effect @e[r=40,type=dec:radiate_creeper] resistance 5 5",
              "/particle minecraft:knockback_roar_particle ~~~",
              "/execute positioned as @e[type=creeper,tag=radiate] run summon dec:radiate_creeper",
              "/execute positioned as @e[type=enderman,tag=radiate] run summon dec:radiate_enderman",
              "/execute positioned as @e[type=spider,tag=radiate] run summon dec:radiate_spider",
              "/execute positioned as @e[type=cave_spider,tag=radiate] run summon dec:radiate_spider",
              "/execute positioned as @e[type=skeleton,tag=radiate] run summon dec:radiate_skeleton",
              "/execute as @e[type=!player,tag=radiate] at @s run tp ~ -100 ~"
            ]
          }
        }
      }
    }
  },
  "animation_controllers/particle_ender_wake.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_ender_wake": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:ender_wake_particle ~~~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:ender_wake_particle ~~~"]}
        }
      }
    }
  },
  "animation_controllers/particle_everlasting_winter_wake.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_everlasting_winter_wake": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:everlasting_winter_wake_particle ~~~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:everlasting_winter_wake_particle ~~~"]}
        }
      }
    }
  },
  "animation_controllers/particle_fire_wake.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_fire_wake": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:fire_wake_particle ~~~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:fire_wake_particle ~~~"]}
        }
      }
    }
  },
  "animation_controllers/particle_ghost_purt.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_ghost_purt": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:ghost_spurt_particle ~~1~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:ghost_spurt_particle ~~1~"]}
        }
      }
    }
  },
  "animation_controllers/particle_ghost_purt_slow.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_ghost_purt_slow": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:ghost_spurt_slow_particle ~~1~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:ghost_spurt_slow_particle ~~1~"]}
        }
      }
    }
  },
  "animation_controllers/particle_leaves_essence.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.particle_leaves_essence": {
        states: {
          default: {"transitions":[{"ticking":"(1.0)"}],"on_entry":["/particle dec:leaves_essence_particle ~~~"]},
          ticking: {"transitions":[{"default":"(1.0)"}],"on_entry":["/particle dec:leaves_essence_particle ~~~"]}
        }
      }
    }
  },
  "animation_controllers/rushing.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.carnager_rushing": {
        states: {
          default: {
            transitions: [{"ticking":"(1.0)"}],
            on_entry: ["/execute if entity @e[r=3,type=!dec:carnager] run effect @e[r=3,type=dec:carnager] speed 1 2 true"]
          },
          ticking: {
            transitions: [{"default":"(1.0)"}],
            on_entry: ["/execute if entity @e[r=3,type=!dec:carnager] run effect @e[r=3,type=dec:carnager] speed 1 2 true"]
          }
        }
      }
    }
  },
  "animation_controllers/werewolf.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.werewolf": {
        states: {
          default: {"transitions":[{"werewolf1":"query.has_target"}]},
          werewolf1: {"transitions":[{"werewolf":"query.has_target"}]},
          werewolf: {"transitions":[{"werewolf1":"query.has_target"}],"on_entry":["/effect @s speed 3 2 true"]}
        }
      }
    }
  }
};
