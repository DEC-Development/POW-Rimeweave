/** 客户端 environment。资源标识、渲染参数与动画绑定。 */
export default {
  "biomes_client.json": {
    kind: "biomes",
    data: {
      mystical_forest: {
        water_surface_color: "#86B6CC7F",
        water_fog_color: "#86B6CC",
        water_surface_transparency: 1,
        water_fog_distance: 50
      },
      the_deep: {
        water_surface_color: "#4E68CE",
        water_fog_color: "#4E68CE",
        water_surface_transparency: 1,
        water_fog_distance: 50
      }
    }
  },
  "blocks.json": {
    version: [1,1,0],
    data: {
      "dec:ancient_ice": {"sound":"glass"},
      "dec:fuse": {"sound":"cloth"},
      "dec:lava_ore": {"sound":"stone"},
      "dec:ash": {"sound":"sand"},
      "dec:light_obsidian": {"sound":"glass"},
      "dec:end_altar": {"sound":"stone"},
      "dec:yellow_flower_block": {"sound":"grass"},
      "dec:white_flower_block": {"sound":"grass"},
      "dec:blue_flower_block": {"sound":"grass"},
      "dec:pink_flower_block": {"sound":"grass"},
      "dec:black_flower_block": {"sound":"grass"},
      "dec:compress_flower_block": {"sound":"grass"},
      "dec:red_flower_block": {"sound":"grass"},
      "dec:ice_brick_block": {"sound":"glass"},
      "dec:compressed_ice": {"sound":"glass"},
      "dec:snow_brick_block": {"sound":"snow"},
      "dec:uranium_ore": {"sound":"stone"},
      "dec:uranium_block": {"sound":"stone"},
      "dec:solidified_lava_block": {"sound":"stone"},
      "dec:nuke_block": {"sound":"grass"},
      "dec:end_ore": {"sound":"stone"},
      "dec:smooth_amethyst_block": {"sound":"glass"},
      "dec:amethyst_lantern": {"sound":"glass"},
      "dec:candy_block": {"sound":"stone"},
      "dec:scale_block": {"sound":"stone"},
      "dec:stream_ore": {"sound":"stone"},
      "dec:lightning_summoner": {"sound":"stone"},
      "dec:raining_summoner": {"sound":"stone"},
      "dec:sunny_summoner": {"sound":"stone"},
      "dec:item_picker": {"sound":"stone"},
      "dec:mining_machine": {"sound":"stone"},
      "dec:summoner": {"sound":"stone"},
      "dec:soul_soil_diamond_ore": {"sound":"soul_soil"},
      "dec:sweet_berries_block": {"sound":"grass"},
      "dec:steel_block": {"sound":"stone"},
      "dec:radiate_dirt": {"sound":"gravel"},
      "dec:radiate_stone": {"sound":"stone"},
      "dec:radiate_stonebrick": {"sound":"stone"},
      "dec:broken_dirt": {"sound":"gravel"},
      "dec:mine": {"sound":"stone"},
      "dec:christmas_gift_block": {"sound":"cloth"},
      "dec:soybean_crop": {"sound":"grass"},
      "dec:rice_crop": {"sound":"grass"},
      "dec:leek_crop": {"sound":"grass"},
      "dec:red_lantern": {"sound":"cloth"},
      "dec:lurk_block": {"sound":"wood"},
      "dec:lurk_end_stone": {"sound":"stone"},
      "dec:lurk_grass": {"sound":"grass"},
      "dec:lurk_log": {"sound":"wood"},
      "dec:lurk_mushroom": {"sound":"grass"},
      "dec:lurk_mushroom_lit": {"sound":"grass"},
      "dec:lurk_spring": {"sound":"grass"},
      "dec:monitor": {"sound":"wood"},
      "dec:monitor_activated": {"sound":"wood"},
      "dec:end_coal_ore": {"sound":"stone"},
      "dec:end_diamond_ore": {"sound":"stone"},
      "dec:end_emerald_ore": {"sound":"stone"},
      "dec:end_gold_ore": {"sound":"stone"},
      "dec:end_iron_ore": {"sound":"stone"},
      "dec:end_lapis_ore": {"sound":"stone"},
      "dec:end_redstone_ore": {"sound":"stone"},
      "dec:nether_coal_ore": {"sound":"stone"},
      "dec:nether_diamond_ore": {"sound":"stone"},
      "dec:nether_emerald_ore": {"sound":"stone"},
      "dec:nether_iron_ore": {"sound":"stone"},
      "dec:nether_lapis_ore": {"sound":"stone"},
      "dec:nether_redstone_ore": {"sound":"stone"},
      "dec:experience_flower_crop": {"sound":"grass"},
      "dec:snow_lotus_crop": {"sound":"grass"},
      "dec:blue_gem_ore": {"sound":"stone"},
      "dec:red_gem_ore": {"sound":"stone"},
      "dec:flower_ghost_block": {"sound":"grass"},
      "dec:nightmare_block": {"sound":"stone"},
      "dec:eye_of_nature_log": {"sound":"wood"},
      "dec:bracken_crop": {"sound":"grass"},
      "dec:blue_ice_brick_block": {"sound":"glass"},
      "dec:ice_bookshelf": {"sound":"glass"},
      "dec:purpur_summoner": {"sound":"stone"},
      "dec:dirt_ghost_block": {"sound":"gravel"},
      "dec:houttuynia_crop": {"sound":"grass"},
      "dec:fritillary_crop": {"sound":"grass"},
      "dec:bizarre_chilli_crop": {"sound":"grass"},
      "dec:rotten_flesh_block": {"sound":"gravel"},
      "dec:ghost_ice": {"sound":"glass"},
      "dec:ice_mixed_brick": {"sound":"glass"},
      "dec:chiseled_ice_brick": {"sound":"glass"},
      "dec:frozen_cage": {"sound":"glass"},
      "dec:ice_lantern": {"sound":"glass"},
      "dec:ash_cage": {"sound":"stone"},
      "dec:patterned_vase_red_block": {"sound":"decorated_pot"},
      "dec:lace_block_black": {"sound":"cloth"},
      "dec:lace_block_light_red": {"sound":"cloth"},
      "dec:red_patterned_stonebrick": {"sound":"stone"},
      "dec:red_stonebrick": {"sound":"stone"},
      "dec:lava_flower_crop": {"sound":"grass"},
      "dec:mooli_crop": {"sound":"grass"},
      "dec:red_spider_lily_crop": {"sound":"grass"},
      "dec:corn_crop": {"sound":"grass"},
      "dec:golden_chain": {"sound":"chain"},
      "dec:golden_lamp": {"sound":"stone"},
      "dec:golden_bookshelf_frame": {"sound":"wood"},
      "dec:golden_bookshelf": {"sound":"wood"},
      "dec:crimson_lamp": {"sound":"stone"},
      "dec:lampshade": {"sound":"stone"},
      "dec:baby_blue_eyes_flower_crop": {"sound":"grass"},
      "dec:balloon_flower_crop": {"sound":"grass"},
      "dec:breeze_flower_crop": {"sound":"grass"},
      "dec:butter_flower_crop": {"sound":"grass"},
      "dec:butterfly_pea_crop": {"sound":"grass"},
      "dec:cloud_flower_crop": {"sound":"grass"},
      "dec:crinum_crop": {"sound":"grass"},
      "dec:dandelion_crop": {"sound":"grass"},
      "dec:deep_dandelion_crop": {"sound":"grass"},
      "dec:depart_grass_crop": {"sound":"grass"},
      "dec:desert_fan_flower_crop": {"sound":"grass"},
      "dec:fan_flower_crop": {"sound":"grass"},
      "dec:frozen_mirror_flower_crop": {"sound":"grass"},
      "dec:gold_flower_crop": {"sound":"grass"},
      "dec:hammer_flower_crop": {"sound":"grass"},
      "dec:lamp_flower_crop": {"sound":"grass"},
      "dec:leaves_flower_crop": {"sound":"grass"},
      "dec:lurk_bud_crop": {"sound":"grass"},
      "dec:lurk_fruit_crop": {"sound":"grass"},
      "dec:lurk_orchid_crop": {"sound":"grass"},
      "dec:maple_flower_crop": {"sound":"grass"},
      "dec:mock_strawberry_crop": {"sound":"grass"},
      "dec:mouth_flower_crop": {"sound":"grass"},
      "dec:nether_dandelion_crop": {"sound":"grass"},
      "dec:nether_stick_flower_crop": {"sound":"grass"},
      "dec:pink_dandelion_crop": {"sound":"grass"},
      "dec:pink_fan_flower_crop": {"sound":"grass"},
      "dec:rosemary_crop": {"sound":"grass"},
      "dec:russet_grass_crop": {"sound":"grass"},
      "dec:snow_flower_crop": {"sound":"grass"},
      "dec:spark_flower_crop": {"sound":"grass"},
      "dec:spell_flower_crop": {"sound":"grass"},
      "dec:star_flower_crop": {"sound":"grass"},
      "dec:stick_flower_crop": {"sound":"grass"},
      "dec:thyme_crop": {"sound":"grass"},
      "dec:wither_cone_crop": {"sound":"grass"},
      "dec:yellow_butterfly_flower_crop": {"sound":"grass"},
      "dec:flesh_block": {"sound":"slime"},
      "dec:thin_rope_block": {"sound":"cloth"},
      "dec:ice_rope_block": {"sound":"glass"}
    }
  },
  "sounds.json": {
    kind: "entity_sounds",
    data: {
      entities: {
        "dec:scarecrow": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"use.cloth","death":"use.cloth"}},
        "dec:frozen_man": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:ash_bomb": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:blackstone_thorn": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:ash_sword_phantom": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:ash_sword": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ash_horse": {
          events: {
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ash_horse_head": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ash_knight_head": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ice_monster": {"volume":1,"pitch":[0.6,1],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:ice_thorn": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:ice_spirit": {"volume":1,"pitch":[1.2,1.6],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:ice_wizard": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:height_judge": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:shadow_fuse": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:jigsaw_soul_room_already": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:jigsaw_soul_room": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:group": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:frozen_laser_small": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_zombie_wave": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_skeleton_wave": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_silent_night": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_shadow_night": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_halloween": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:event_cold_wave": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:empty": {"volume":0,"pitch":[0,0],"events":{"hurt":"/","death":"/"}},
        "dec:ice_creeper": {
          volume: 1,
          pitch: [1.2,1.6],
          events: {"hurt":"random.glass","death":"random.glass","fuse":{"sound":"random.fuse","volume":1,"pitch":0.5}}
        },
        "dec:ice_bat": {
          volume: 0.1,
          pitch: [0.76,1.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "random.glass",
            death: "random.glass",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:bat_charger": {
          volume: 0.1,
          pitch: [0.76,1.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "mob.bat.hurt",
            death: "mob.bat.death",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:escaped_soul_3": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:escaped_soul_entity": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:escaped_soul_2": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:escaped_soul_1": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:escaped_soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:friendly_little_soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:little_soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:soul_soldier": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:lurk_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            step: {"sound":"mob.warden.step","volume":1,"pitch":1},
            ambient: "mob.warden.idle",
            nearby_close: {"sound":"mob.warden.nearby_close","volume":1,"pitch":[0.8,1.2]},
            nearby_closer: {"sound":"mob.warden.nearby_closer","volume":1,"pitch":[0.8,1.2]},
            nearby_closest: {"sound":"mob.warden.nearby_closest","volume":1,"pitch":[0.8,1.2]},
            agitated: {"sound":"mob.warden.agitated","volume":1,"pitch":[0.8,1.2]},
            angry: {"sound":"mob.warden.angry","volume":1,"pitch":[0.8,1.2]},
            listening: {"sound":"mob.warden.listening","volume":1,"pitch":[0.8,1.2]},
            listening_angry: {"sound":"mob.warden.listening_angry","volume":1,"pitch":[0.8,1.2]},
            roar: {"sound":"mob.warden.roar","volume":1,"pitch":1},
            attack: {"sound":"mob.warden.attack","volume":1,"pitch":1},
            hurt: {"sound":"mob.warden.hurt","volume":1,"pitch":[0.8,1]},
            death: {"sound":"mob.warden.death","volume":1,"pitch":[0.8,1]}
          }
        },
        "dec:lurk_zombie": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            step: {"sound":"mob.warden.step","volume":1,"pitch":1},
            ambient: "mob.warden.idle",
            nearby_close: {"sound":"mob.warden.nearby_close","volume":1,"pitch":[0.8,1.2]},
            nearby_closer: {"sound":"mob.warden.nearby_closer","volume":1,"pitch":[0.8,1.2]},
            nearby_closest: {"sound":"mob.warden.nearby_closest","volume":1,"pitch":[0.8,1.2]},
            agitated: {"sound":"mob.warden.agitated","volume":1,"pitch":[0.8,1.2]},
            angry: {"sound":"mob.warden.angry","volume":1,"pitch":[0.8,1.2]},
            listening: {"sound":"mob.warden.listening","volume":1,"pitch":[0.8,1.2]},
            listening_angry: {"sound":"mob.warden.listening_angry","volume":1,"pitch":[0.8,1.2]},
            roar: {"sound":"mob.warden.roar","volume":1,"pitch":1},
            attack: {"sound":"mob.warden.attack","volume":1,"pitch":1},
            hurt: {"sound":"mob.warden.hurt","volume":1,"pitch":[0.8,1]},
            death: {"sound":"mob.warden.death","volume":1,"pitch":[0.8,1]}
          }
        },
        "dec:frozen_heart": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass","shoot":"mob.blaze.shoot"}},
        "dec:frozen_heart_sleeping": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass"}},
        "dec:blood_zombie": {
          volume: 1,
          pitch: [0.6,1],
          events: {
            ambient: "mob.drowned.say",
            hurt: "mob.drowned.hurt",
            death: "mob.drowned.death",
            "ambient.in.water": "mob.drowned.say_water",
            "hurt.in.water": "mob.drowned.hurt_water",
            "death.in.water": "mob.drowned.death_water",
            step: "mob.drowned.step"
          }
        },
        "dec:dragon_head": {"volume":5,"pitch":[1,1.4],"events":{"hurt":"mob.enderdragon.hit","flap":"mob.enderdragon.flap"}},
        "dec:ender_snake": {
          volume: 0.4,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.squid.ambient","hurt":"mob.enderdragon.hit","death":"mob.squid.death"}
        },
        "dec:gargoyle": {"volume":1,"pitch":[0.5,1.2],"events":{"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone"}},
        "dec:shadow_creeper": {
          volume: 1,
          pitch: [1.2,1.6],
          events: {"hurt":"mob.creeper.say","death":"mob.creeper.death","fuse":{"sound":"random.fuse","volume":1,"pitch":0.5}}
        },
        "dec:shadow_skeleton_puppet": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":{"sound":"mob.skeleton.hurt","volume":0.7},"death":"mob.skeleton.death"}
        },
        "dec:ender_witch_puppet": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.witch.ambient",
            hurt: "mob.witch.hurt",
            death: "mob.witch.death",
            drink: {"sound":"mob.witch.drink","volume":1,"pitch":1},
            throw: {"sound":"mob.witch.throw","volume":1,"pitch":1},
            "ambient.in.raid": {"sound":"mob.witch.ambient","volume":3,"pitch":[0.8,1.2]}
          }
        },
        "dec:goblin_sniper": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:goblin_wizard": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:swamp_golem": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.drowned.say",
            hurt: "mob.drowned.hurt",
            death: "mob.drowned.death",
            "ambient.in.water": "mob.drowned.say_water",
            "hurt.in.water": "mob.drowned.hurt_water",
            "death.in.water": "mob.drowned.death_water",
            step: "mob.drowned.step"
          }
        },
        "dec:ghost_iron_axe": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:ghost_diamond_axe": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:pirate": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.pillager.idle",
            hurt: "mob.pillager.hurt",
            death: "mob.pillager.death",
            "ambient.in.raid": {"sound":"mob.pillager.idle","volume":3,"pitch":[0.8,1.2]},
            celebrate: "mob.pillager.celebrate"
          }
        },
        "dec:zombie_fish": {
          events: {
            flop: {"pitch":1,"sound":"mob.fish.flop","volume":1},
            hurt: "mob.fish.hurt",
            "hurt.in.water": "mob.fish.hurt",
            step: {"pitch":1,"sound":"mob.fish.step","volume":0.15}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:skeleton_assassin": {
          volume: 0.5,
          pitch: [0.5,0.8],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:watcher": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:baby_ender_dragon": {
          volume: 10,
          pitch: [1,1.4],
          events: {"hurt":"mob.enderdragon.hit","death":"mob.enderdragon.death","flap":"mob.enderdragon.flap"}
        },
        "dec:shadow_zombie": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"mob.zombie.hurt","death":"mob.zombie.death"}},
        "dec:shadow_zombie_puppet": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"mob.zombie.hurt","death":"mob.zombie.death"}},
        "dec:gravestone": {"volume":3,"pitch":[0.8,1.2],"events":{"hurt":"dig.stone","death":"dig.stone"}},
        "dec:shadow_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":{"sound":"mob.skeleton.hurt","volume":0.7},"death":"mob.skeleton.death"}
        },
        "dec:shadow_of_sea": {
          volume: 10,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.phantom.idle",
            hurt: "mob.phantom.hurt",
            death: "mob.phantom.death",
            attack: "mob.phantom.bite",
            swoop: {"sound":"mob.phantom.swoop","pitch":[0.95,1.05]}
          }
        },
        "dec:bomber": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "liquid.lava",
            hurt: "liquid.lavapop",
            death: "bucket.empty_lava",
            step: {"sound":"step.stone","volume":1,"pitch":1}
          }
        },
        "dec:lava_lizard": {
          events: {
            death: "bucket.empty_lava",
            flop: {"pitch":1,"sound":"liquid.lava","volume":1},
            hurt: "liquid.lavapop",
            "hurt.in.water": "liquid.lavapop",
            step: {"pitch":1,"sound":"mob.fish.step","volume":0.15},
            shoot: "mob.blaze.shoot"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ash_pufferfish": {
          events: {
            flop: {"pitch":1,"sound":"mob.fish.flop","volume":1},
            hurt: "mob.fish.hurt",
            "hurt.in.water": "mob.fish.hurt",
            step: {"pitch":1,"sound":"mob.fish.step","volume":0.15}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:sardine": {
          events: {
            flop: {"pitch":1,"sound":"mob.fish.flop","volume":1},
            hurt: "mob.fish.hurt",
            "hurt.in.water": "mob.fish.hurt",
            step: {"pitch":1,"sound":"mob.fish.step","volume":0.15}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:elf_of_deep": {
          events: {"ambient":"mob.vex.ambient","charge":"mob.vex.charge","death":"mob.vex.death","hurt":"mob.vex.hurt"},
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:shadow_of_deep": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:host_of_deep_2": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:host_of_deep_1": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:host_of_deep": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:gingerbread_man_by_totem": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:elf_of_leaves": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.grass","hurt":"dig.grass","death":"dig.grass","step":{"sound":"step.grass","volume":1,"pitch":1}}
        },
        "dec:goblin": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:murloc_wizard": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.drowned.say",
            hurt: "mob.drowned.hurt",
            death: "mob.drowned.death",
            "ambient.in.water": "mob.drowned.say_water",
            "hurt.in.water": "mob.drowned.hurt_water",
            "death.in.water": "mob.drowned.death_water",
            step: "mob.drowned.step"
          }
        },
        "dec:murloc": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.drowned.say",
            hurt: "mob.drowned.hurt",
            death: "mob.drowned.death",
            "ambient.in.water": "mob.drowned.say_water",
            "hurt.in.water": "mob.drowned.hurt_water",
            "death.in.water": "mob.drowned.death_water",
            step: "mob.drowned.step"
          }
        },
        "dec:mushroom_zombie": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:mushroom_monster": {"volume":3,"pitch":[0.3,0.6],"events":{"hurt":"dig.snow","death":"dig.snow"}},
        "dec:chest_monster": {
          volume: 3,
          pitch: [0.3,0.6],
          events: {"hurt":"dig.wood","death":"dig.wood","step":{"sound":"hit.wood","volume":1,"pitch":1}}
        },
        "dec:frozen_spider": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.spider.say",
            hurt: "mob.spider.say",
            death: "mob.spider.death",
            step: {"sound":"mob.spider.step","volume":1,"pitch":1}
          }
        },
        "dec:dark_werewolf": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.wolf.bark","hurt":"mob.wolf.hurt","death":"mob.wolf.death"}
        },
        "dec:werewolf": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.wolf.bark","hurt":"mob.wolf.hurt","death":"mob.wolf.death"}
        },
        "dec:radiate_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:radiate_spider": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.spider.say",
            hurt: "mob.spider.say",
            death: "mob.spider.death",
            step: {"sound":"mob.spider.step","volume":1,"pitch":1}
          }
        },
        "dec:simple_glider": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            hurt: "random.anvil_break",
            death: "random.anvil_break",
            step: {"sound":"tile.piston.out","volume":0.2,"pitch":0.7}
          }
        },
        "dec:simple_car": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            hurt: "random.anvil_break",
            death: "random.anvil_break",
            step: {"sound":"tile.piston.out","volume":0.2,"pitch":0.7}
          }
        },
        "dec:vengeful_ghost": {
          volume: 10,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:player_ghost": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:chester": {
          volume: 3,
          pitch: [0.3,0.6],
          events: {"hurt":"dig.wood","death":"dig.wood","step":{"sound":"hit.wood","volume":1,"pitch":1}}
        },
        "dec:illusioner_puppet": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:illusioner": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:mystical_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:crimson_slime": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "",
            hurt: "mob.slime.small",
            death: "mob.slime.small",
            attack: {"sound":"mob.attack","pitch":[0.8,1.2]}
          }
        },
        "dec:soul_blaze": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.blaze.breathe","hurt":"mob.blaze.hit","death":"mob.blaze.death","shoot":"mob.blaze.shoot"}
        },
        "dec:end_stone_golem": {
          volume: 3,
          pitch: [0.5,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:ender_snail": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:ghost_diamond_staff": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:ghost_diamond_sword": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:enchant_diamond_armor": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:enchant_armor_by_boss": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:enchant_armor": {"volume":0.7,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:enchant_illager_1": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:enchant_illager_2": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:enchant_illager": {
          events: {
            ambient: "mob.evocation_illager.ambient",
            "cast.spell": "mob.evocation_illager.cast_spell",
            celebrate: "mob.evocation_illager.celebrate",
            death: "mob.evocation_illager.death",
            hurt: "mob.evocation_illager.hurt",
            "prepare.attack": "mob.evocation_illager.prepare_attack",
            "prepare.summon": "mob.evocation_illager.prepare_summon",
            "prepare.wololo": "mob.evocation_illager.prepare_wololo"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:ghost_wooden_sword": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"dig.wood","death":"dig.wood"}},
        "dec:ghost_wooden_staff": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"dig.wood","death":"dig.wood"}},
        "dec:everlasting_winter_ghast": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:everlasting_winter_crystal": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:everlasting_winter_shadow": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass"}},
        "dec:frozen_shadow": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.glass","death":"random.glass","shoot":"random.glass"}},
        "dec:everlasting_winter_ghast_1": {
          events: {
            ambient: "mob.ghast.moan",
            death: "mob.ghast.death",
            hurt: "mob.ghast.scream",
            shoot: {"sound":"random.glass","volume":0.7},
            warn: "mob.ghast.charge"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:frozen_ghast": {
          events: {
            ambient: "mob.ghast.moan",
            death: "mob.ghast.death",
            hurt: "mob.ghast.scream",
            shoot: {"sound":"random.glass","volume":0.7},
            warn: "mob.ghast.charge"
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:soul_zombie": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:soul_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:warped_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:carnager": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.vindicator.idle",
            hurt: "mob.vindicator.hurt",
            death: "mob.vindicator.death",
            "ambient.in.raid": {"sound":"mob.vindicator.idle","volume":3,"pitch":[0.8,1.2]},
            celebrate: "mob.vindicator.celebrate"
          }
        },
        "dec:ash_knight": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:elf_of_dust": {
          events: {"ambient":"mob.vex.ambient","charge":"mob.vex.charge","death":"mob.vex.death","hurt":"mob.vex.hurt"},
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:son_of_chaos": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:rumorer": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:elf_of_ash": {
          events: {"ambient":"mob.vex.ambient","charge":"mob.vex.charge","death":"mob.vex.death","hurt":"mob.vex.hurt"},
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:elf_of_chaos": {
          events: {
            ambient: "mob.wither.ambient",
            death: "mob.wither.death",
            hurt: "mob.wither.hurt",
            step: {"pitch":1,"sound":"mob.irongolem.walk","volume":1},
            shoot: {"pitch":1,"sound":"mob.wither.shoot","volume":1}
          },
          pitch: [0.8,1.2],
          volume: 1
        },
        "dec:nether_skeleton_wizard": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:nether_phantom": {
          volume: 10,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.phantom.idle",
            hurt: "mob.phantom.hurt",
            death: "mob.phantom.death",
            attack: "mob.phantom.bite",
            swoop: {"sound":"mob.phantom.swoop","pitch":[0.95,1.05]}
          }
        },
        "dec:skeleton_warrior": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:zombie_summoner": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:illusion_zombie": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:skeleton_wizard": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:pumpkin_slime": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "",
            hurt: "mob.slime.small",
            death: "mob.slime.small",
            attack: {"sound":"mob.attack","pitch":[0.8,1.2]}
          }
        },
        "dec:dark_snow_man": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"mob.snowgolem.hurt","death":"mob.snowgolem.death"}},
        "dec:tnt_snow_man": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":"mob.snowgolem.hurt","death":"mob.snowgolem.death","fuse":{"sound":"random.fuse","volume":1,"pitch":0.5}}
        },
        "dec:evil_snow_man": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":"mob.snowgolem.hurt","death":"mob.snowgolem.death","shoot":"mob.snowgolem.shoot"}
        },
        "dec:saucer": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:crab": {"volume":0.1,"pitch":[0.8,1.2],"events":{"hurt":"mob.shulker.hurt","death":"mob.shulker.death"}},
        "dec:little_bat": {
          volume: 0.1,
          pitch: [0.76,1.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "mob.bat.hurt",
            death: "mob.bat.death",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:zombie_warrior": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:soldier": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.villager.idle","hurt":"mob.villager.hit","death":"mob.villager.death"}
        },
        "dec:archer": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.villager.idle","hurt":"mob.villager.hit","death":"mob.villager.death"}
        },
        "dec:doctor": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.villager.idle","hurt":"mob.villager.hit","death":"mob.villager.death"}
        },
        "dec:brown_bear": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.polarbear.idle",
            "ambient.baby": "mob.polarbear_baby.idle",
            hurt: {"sound":"mob.polarbear.hurt","volume":0.7},
            death: "mob.polarbear.death",
            step: {"sound":"mob.polarbear.step","volume":0.15,"pitch":1},
            "mob.warning": {"sound":"mob.polarbear.warning","volume":1.2,"pitch":1}
          }
        },
        "dec:skeleton_knight": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:caterpillar": {
          volume: 0.1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.silverfish.say",
            hurt: "mob.silverfish.hit",
            death: "mob.silverfish.kill",
            step: {"sound":"mob.silverfish.step","volume":0.15,"pitch":1}
          }
        },
        "dec:mummy": {
          volume: 0.3,
          pitch: [0.5,1],
          events: {
            ambient: "mob.husk.ambient",
            hurt: "mob.husk.hurt",
            death: "mob.husk.death",
            step: {"sound":"mob.husk.step","volume":0.1,"pitch":1}
          }
        },
        "dec:mummy_skeleton": {
          volume: 0.3,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":0.3,"pitch":1}
          }
        },
        "dec:leaves_golem": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"dig.grass","hurt":"dig.grass","death":"dig.grass","step":{"sound":"step.grass","volume":1,"pitch":1}}
        },
        "dec:radiate_enderman": {
          volume: 1,
          pitch: [0.5,0.7],
          events: {
            ambient: "mob.endermen.idle",
            hurt: "mob.endermen.hit",
            death: "mob.endermen.death",
            mad: "mob.endermen.scream",
            stare: {"sound":"mob.endermen.stare","volume":1,"pitch":1}
          }
        },
        "dec:soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:real_soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:entity_soul": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:entity_soul_1": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:shadow_soul_1": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:shadow_soul_2": {
          volume: 0.5,
          pitch: [0.1,0.09],
          events: {"ambient":"item.trident.return","hurt":"item.trident.throw","death":"item.trident.throw"}
        },
        "dec:abyssal_shadow": {
          volume: 2,
          pitch: [0.8,1.2],
          events: {
            ambient: "item.trident.return",
            hurt: {"sound":"item.trident.return","volume":0.7},
            death: "item.trident.thunder",
            step: {"sound":"item.trident.hit","volume":1,"pitch":1}
          }
        },
        "dec:abyssal_controller": {
          volume: 3,
          pitch: [0.8,1.2],
          events: {
            ambient: "item.trident.return",
            hurt: {"sound":"item.trident.return","volume":0.7},
            death: "item.trident.thunder",
            step: {"sound":"item.trident.hit","volume":1,"pitch":1}
          }
        },
        "dec:pillager_by_boss": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.pillager.idle",
            hurt: "mob.pillager.hurt",
            death: "mob.pillager.death",
            "ambient.in.raid": {"sound":"mob.pillager.idle","volume":3,"pitch":[0.8,1.2]},
            celebrate: "mob.pillager.celebrate"
          }
        },
        "dec:vindicator_by_boss": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.vindicator.idle",
            hurt: "mob.vindicator.hurt",
            death: "mob.vindicator.death",
            "ambient.in.raid": {"sound":"mob.vindicator.idle","volume":3,"pitch":[0.8,1.2]},
            celebrate: "mob.vindicator.celebrate"
          }
        },
        "dec:king_of_pillager": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.vindicator.idle",
            hurt: "mob.vindicator.hurt",
            death: "mob.vindicator.death",
            "ambient.in.raid": {"sound":"mob.vindicator.idle","volume":3,"pitch":[0.8,1.2]},
            celebrate: "mob.vindicator.celebrate"
          }
        },
        "dec:nether_golem": {
          volume: 3,
          pitch: [0.1,0.8],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:stone_golem": {
          volume: 3,
          pitch: [0.5,1.2],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:obsidian_golem": {
          volume: 3,
          pitch: [0.3,0.6],
          events: {"ambient":"dig.stone","hurt":"dig.stone","death":"dig.stone","step":{"sound":"step.stone","volume":1,"pitch":1}}
        },
        "dec:fire_storm": {
          volume: 1,
          pitch: [1.1,1.4],
          events: {"ambient":"mob.blaze.breathe","hurt":"mob.blaze.hit","death":"mob.blaze.death","shoot":"mob.blaze.shoot"}
        },
        "dec:son_of_nature": {
          volume: 1,
          pitch: [0.9,1.3],
          events: {"ambient":"dig.grass","hurt":"dig.grass","death":"dig.grass","step":{"sound":"step.grass","volume":1,"pitch":1}}
        },
        "dec:friendly_spider": {
          volume: 1,
          pitch: [0.6,1.4],
          events: {
            ambient: "mob.spider.say",
            hurt: "mob.spider.say",
            death: "mob.spider.death",
            step: {"sound":"mob.spider.step","volume":1,"pitch":1}
          }
        },
        "dec:swamp_drowned": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.drowned.say",
            hurt: "mob.drowned.hurt",
            death: "mob.drowned.death",
            "ambient.in.water": "mob.drowned.say_water",
            "hurt.in.water": "mob.drowned.hurt_water",
            "death.in.water": "mob.drowned.death_water",
            step: "mob.drowned.step"
          }
        },
        "dec:polar_wolf": {
          volume: 2,
          pitch: [1,1.5],
          events: {
            ambient: "mob.wolf.bark",
            hurt: "mob.wolf.hurt",
            death: "mob.wolf.death",
            step: {"sound":"mob.wolf.step","volume":0.15,"pitch":1},
            shake: {"sound":"mob.wolf.shake","pitch":[0.8,1.2]},
            growl: "mob.wolf.growl",
            whine: "mob.wolf.whine",
            pant: "mob.wolf.panting"
          }
        },
        "dec:ender_witch": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.witch.ambient",
            hurt: "mob.witch.hurt",
            death: "mob.witch.death",
            drink: {"sound":"mob.witch.drink","volume":1,"pitch":1},
            throw: {"sound":"mob.witch.throw","volume":1,"pitch":1},
            "ambient.in.raid": {"sound":"mob.witch.ambient","volume":3,"pitch":[0.8,1.2]}
          }
        },
        "dec:small_stone": {"volume":0.2,"pitch":[0.9,1.1],"events":{"hurt":"block.stonecutter.use","death":"block.stonecutter.use"}},
        "dec:ash_blaze": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.blaze.breathe","hurt":"mob.blaze.hit","death":"mob.blaze.death","shoot":"mob.blaze.shoot"}
        },
        "dec:vampire_bat": {
          volume: 0.1,
          pitch: [0.76,1.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "mob.bat.hurt",
            death: "mob.bat.death",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:vampire_bat_by_boss": {
          volume: 0.1,
          pitch: [0.76,1.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "mob.bat.hurt",
            death: "mob.bat.death",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:predators": {
          volume: 1,
          pitch: [0.1,0.4],
          events: {
            ambient: "mob.bat.idle",
            hurt: "mob.bat.hurt",
            death: "mob.bat.death",
            takeoff: {"sound":"mob.bat.takeoff","volume":0.05,"pitch":[0.8,1.5]}
          }
        },
        "dec:ice_blaze": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"ambient":"mob.blaze.breathe","hurt":"random.glass","death":"random.glass","shoot":"mob.blaze.shoot"}
        },
        "dec:star": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":"random.anvil_break","death":"random.anvil_break","shoot":"mob.blaze.shoot"}
        },
        "dec:ghost_iron_sword": {"volume":1,"pitch":[0.8,1.2],"events":{"hurt":"random.anvil_break","death":"random.anvil_break"}},
        "dec:ice_zombie": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.zombie.say",
            hurt: "mob.zombie.hurt",
            death: "mob.zombie.death",
            step: {"sound":"mob.zombie.step","volume":0.15,"pitch":1}
          }
        },
        "dec:life_insect": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.endermite.say",
            hurt: "mob.endermite.hit",
            death: "mob.endermite.kill",
            step: {"sound":"mob.endermite.step","volume":0.15,"pitch":1}
          }
        },
        "dec:soul_insect": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.endermite.say",
            hurt: "mob.endermite.hit",
            death: "mob.endermite.kill",
            step: {"sound":"mob.endermite.step","volume":0.15,"pitch":1}
          }
        },
        "dec:jungle_spider": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.spider.say",
            hurt: "mob.spider.say",
            death: "mob.spider.death",
            step: {"sound":"mob.spider.step","volume":1,"pitch":1}
          }
        },
        "dec:nether_skeleton": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {
            ambient: "mob.skeleton.say",
            hurt: {"sound":"mob.skeleton.hurt","volume":0.7},
            death: "mob.skeleton.death",
            step: {"sound":"mob.skeleton.step","volume":1,"pitch":1}
          }
        },
        "dec:angry_chicken": {
          volume: 1,
          pitch: [0.9,1.4],
          events: {
            ambient: "mob.chicken.say",
            hurt: "mob.chicken.hurt",
            death: "mob.chicken.hurt",
            step: {"sound":"mob.chicken.step","volume":0.15,"pitch":1},
            plop: "mob.chicken.plop"
          }
        },
        "dec:clam": {"volume":0.1,"pitch":[0.8,1.2],"events":{"hurt":"mob.shulker.hurt","death":"mob.shulker.death"}},
        "dec:tnt_creeper": {
          volume: 1,
          pitch: [1.2,1.6],
          events: {
            hurt: "mob.creeper.say",
            death: "mob.creeper.death",
            "prepare.summon": "random.fuse",
            fuse: {"sound":"random.fuse","volume":1,"pitch":0.5}
          }
        },
        "dec:radiate_creeper": {
          volume: 1,
          pitch: [0.7,0.9],
          events: {"hurt":"mob.creeper.say","death":"mob.creeper.death","fuse":{"sound":"random.fuse","volume":1,"pitch":0.5}}
        },
        "dec:nether_creeper": {
          volume: 1,
          pitch: [0.8,1.2],
          events: {"hurt":"mob.creeper.say","death":"mob.creeper.death","fuse":{"sound":"random.fuse","volume":1,"pitch":0.5}}
        }
      }
    }
  }
};
