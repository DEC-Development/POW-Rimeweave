/** 网易 1.19 方块状态和原生交互。先应用基础组件，再按顺序叠加匹配的变体。 */
export default {
  abyssal_summoner: {
    states: {"dec:state":["locked","empty","activated"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      movable: {"movement_type":"immovable"},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#A2FFFF",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'locked'",
        set: {
          material_instances: {"*":{"texture":"abyssal_summoner_locked","render_method":"opaque"}},
          on_interact: {"event":"unlocked","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"abyssal_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'dark_stone'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {"*":{"texture":"abyssal_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_abyssal_controller.name\" } ] }",
            "summon dec:abyssal_controller ~~1~"
          ]
        },
        decrement_stack: {}
      },
      unlocked: {
        run_command: {
          command: [
            "execute unless block ~3 53 ~3 dec:scale_block unless block ~-3 53 ~3 dec:scale_block unless block ~3 53 ~-3 dec:scale_block unless block ~-3 53 ~-3 dec:scale_block unless block ~2 47 ~2 dec:scale_block unless block ~-2 47 ~2 dec:scale_block unless block ~2 47 ~-2 dec:scale_block unless block ~-2 47 ~-2 dec:scale_block unless block ~3 41 ~3 dec:scale_block unless block ~-3 41 ~3 dec:scale_block unless block ~3 41 ~-3 dec:scale_block unless block ~-3 41 ~-3 dec:scale_block run tag @p add abyssal_summoner_unlock",
            "execute if entity @p[tag=abyssal_summoner_unlock] run playsound conduit.activate @a ~~~",
            "execute if entity @p[tag=abyssal_summoner_unlock] run particle minecraft:critical_hit_emitter ~~~",
            "execute if entity @p[tag=abyssal_summoner_unlock] run setblock ~~~ dec:abyssal_summoner [\"dec:state\"= \"empty\"]",
            "execute unless entity @p[tag=abyssal_summoner_unlock] run tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:abyssal_summoner_unlock_fail.name\" } ] }",
            "execute unless entity @p[tag=abyssal_summoner_unlock] run playsound random.anvil_break @a ~~~",
            "tag @p remove abyssal_summoner_unlock"
          ]
        }
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  amethyst_lantern: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 0,
      light_emission: 15,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":10},
      loot: "loot_tables/blocks/amethyst_lantern.json",
      map_color: "#A36FD5",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"amethyst_lantern","render_method":"alpha_test"}}
    }
  },
  ancient_ice: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 10,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":5},
      destructible_by_explosion: {"explosion_resistance":15},
      friction: 0.57,
      map_color: "#547CC6",
      loot: "loot_tables/blocks/ancient_ice.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ancient_ice","render_method":"alpha_test"}}
    }
  },
  ash: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.5},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#383429",
      loot: "loot_tables/blocks/ash.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ash","render_method":"alpha_test"}}
    }
  },
  ash_cage: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.2},
      destructible_by_explosion: {"explosion_resistance":500},
      friction: 0.55,
      map_color: "#BBDBFF",
      ticking: {"looping":true,"range":[10,10],"on_tick":{"event":"minecraft:effect"}},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ash_cage","render_method":"alpha_test"}}
    },
    events: {
      "minecraft:effect": {
        run_command: {
          command: [
            "execute as @a[x=~,y=~10,z=~,r=40,tag=gaming] unless entity @s[hasitem={item=dec:dust_ring}] run tag @s add ash_cage",
            "effect @e[x=~,y=~10,z=~,r=40] fire_resistance 0 255",
            "scoreboard players set @a[tag=ash_cage,scores={i_inviolable=..300}] i_inviolable 300",
            "scoreboard players set @a[tag=ash_cage,scores={i_soft=..300}] i_soft 300",
            "scoreboard players set @a[tag=ash_cage,scores={i_heavy=..300}] i_heavy 300",
            "tag @a[x=~,y=~10,z=~,r=45] remove ash_cage",
            "scoreboard players set @e[x=~,y=~10,z=~,r=40,scores={i_damp=..300},family=!ash_explode] i_damp 300",
            "particle dec:ash_cage_huge_particle ~~~",
            "particle dec:ash_cage_small_particle ~~~"
          ]
        }
      }
    }
  },
  ash_summoner: {
    states: {"dec:state":["locked","empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#7D3E34",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'locked'",
        set: {
          material_instances: {"*":{"texture":"ash_summoner_locked","render_method":"opaque"}},
          on_interact: {"event":"unlocked","condition":"query.get_equipped_item_name('main_hand') == 'ash_key'"},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"ash_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'challenge_of_ash'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {"*":{"texture":"ash_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_ash_knight.name\" } ] }",
            "camera @a[r=32] fade time 0 1 2 color 10 0 0",
            "summon dec:ash_knight ~~1~",
            "execute as @e[type=dec:ash_knight,c=1] at @s run ride @s summon_ride dec:ash_horse",
            "particle dec:ash_spawn_particle ~~1~"
          ]
        },
        decrement_stack: {}
      },
      unlocked: {
        run_command: {
          command: [
            "playsound conduit.activate @a ~~~",
            "particle minecraft:critical_hit_emitter ~~~",
            "playsound random.anvil_break @a ~~~"
          ]
        },
        set_block_state: {"dec:state":"'empty'"}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  baby_blue_eyes_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"baby_blue_eyes_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,16,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#20D6C7",
      light_dampening: 0,
      loot: "loot_tables/blocks/baby_blue_eyes_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  balloon_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"balloon_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,15,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#65cddc",
      light_dampening: 0,
      loot: "loot_tables/blocks/balloon_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["stone","snow","minecraft:grass","dirt","gravel"]}]}
    }
  },
  bat_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#63513C",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"bat_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'bat_bait'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {"*":{"texture":"bat_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_predators.name\" } ] }",
            "particle dec:bat_dust_rising_particle ~~~",
            "particle dec:bat_dust_spurt_big_particle ~~15~",
            "summon dec:predators ~~15~"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  bizarre_chilli_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4,5,6]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse",
      movable: {"movement_type":"popped"},
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/bizarre_chilli_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]},
      breathability: "air",
      material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,3,6]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,6,6]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-4,0,-4],"size":[8,8,8]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,11,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 4",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,14,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 5",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_5","render_method":"alpha_test"}},
          selection_box: {"origin":[-7,0,-7],"size":[14,16,14]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 6",
        set: {
          material_instances: {"*":{"texture":"bizarre_chilli_crop_stage_6","render_method":"alpha_test"}},
          selection_box: {"origin":[-7,0,-7],"size":[14,16,14]},
          loot: "loot_tables/blocks/bizarre_chilli_crop.json",
          on_interact: {"event":"final_drop","target":"self"}
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":4},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<6) ? query.block_state('dec:growth_stage') + 1 : 6"}
          }
        ]
      },
      final_drop: {"spawn_loot":{"table":"loot_tables/blocks/bizarre_chilli_crop.json"},"set_block_state":{"dec:growth_stage":5}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  black_flower_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"black_flower_block","render_method":"alpha_test"}},
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#150F0F",
      geometry: "minecraft:geometry.full_block"
    }
  },
  blue_flower_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"blue_flower_block","render_method":"alpha_test"}},
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#1C92D6",
      geometry: "minecraft:geometry.full_block"
    }
  },
  blue_gem_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":8},
      map_color: "#747474",
      loot: "loot_tables/blocks/blue_gem_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"blue_gem_ore","render_method":"alpha_test"}}
    }
  },
  blue_ice_brick_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.5},
      destructible_by_explosion: {"explosion_resistance":20},
      friction: 0.52,
      map_color: "#BBDBFF",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"blue_ice_brick_block","render_method":"alpha_test"}}
    }
  },
  bracken_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      breathability: "air",
      geometry: "geometry.crop.hash.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,13,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#9DDF7B",
      light_dampening: 0,
      loot: "loot_tables/blocks/bracken_crop.json",
      material_instances: {"*":{"texture":"bracken_crop","render_method":"alpha_test"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass"]}]}
    }
  },
  breeze_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"breeze_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,16,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#DAE0EA",
      light_dampening: 0,
      loot: "loot_tables/blocks/breeze_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  broken_dirt: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.7},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#8E6045",
      on_step_on: {"event":"broke","target":"other"},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"broken_dirt","render_method":"alpha_test"}}
    },
    events: {"broke":{"run_command":{"command":["setblock ~~~ air [] destroy"]}}}
  },
  butter_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"butter_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,15,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#fcbc2d",
      light_dampening: 0,
      loot: "loot_tables/blocks/butter_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  butterfly_pea_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"butterfly_pea_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,14,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#a6fcdb",
      light_dampening: 0,
      loot: "loot_tables/blocks/butterfly_pea_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  candy_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":5},
      map_color: "#D6A0CF",
      loot: "loot_tables/blocks/candy_block.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"candy_block","render_method":"alpha_test"}}
    }
  },
  cave_crate: {
    states: {"dec:is_unlocked":[0,1]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2.2},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#6E6B66",
      unit_cube: {},
      tags: {"tags":["wood"]}
    },
    variants: [
      {
        if: "query.block_state('dec:is_unlocked') == 0",
        set: {
          on_interact: {"event":"unlock","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          material_instances: {"*":{"texture":"cave_crate_locked","render_method":"opaque"}},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:is_unlocked') == 1",
        set: {
          material_instances: {"*":{"texture":"cave_crate","render_method":"opaque"}},
          loot: "loot_tables/blocks/cave_crate.json"
        }
      }
    ],
    events: {
      unlock: {
        set_block_state: {"dec:is_unlocked":1},
        run_command: {"command":["playsound random.anvil_land @a ~~~","particle minecraft:critical_hit_emitter ~~~"]},
        decrement_stack: {}
      }
    }
  },
  chiseled_ice_brick: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.9},
      destructible_by_explosion: {"explosion_resistance":10},
      friction: 0.55,
      map_color: "#BBDBFF",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"chiseled_ice_brick","render_method":"alpha_test"}}
    }
  },
  christmas_gift_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"christmas_gift_block","render_method":"alpha_test"}},
      selection_box: {"origin":[-4,0,-4],"size":[8,8,8]},
      collision_box: {"origin":[-4,0,-4],"size":[8,8,8]},
      geometry: "geometry.christmas_gift_block",
      map_color: "#79180C",
      loot: "loot_tables/blocks/christmas_gift_block.json",
      light_emission: 0,
      light_dampening: 7,
      destructible_by_mining: {"seconds_to_destroy":0.3}
    }
  },
  cloud_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"cloud_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,16,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#cccdcf",
      light_dampening: 0,
      loot: "loot_tables/blocks/cloud_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["stone","snow","minecraft:grass","dirt","gravel"]}]}
    }
  },
  compress_flower_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"compress_flower_block","render_method":"alpha_test"}},
      light_dampening: 7,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.3},
      destructible_by_explosion: {"explosion_resistance":5},
      map_color: "#184123",
      geometry: "minecraft:geometry.full_block"
    }
  },
  compressed_ice: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 8,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      friction: 0.5,
      map_color: "#6A8ABD",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"compressed_ice","render_method":"alpha_test"}}
    }
  },
  corn_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4],"dec:crop_location":[0,1],"dec:harvestable":[false,true]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#365210",
      light_dampening: 0,
      loot: "loot_tables/blocks/corn_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      breathability: "air",
      material_instances: {"*":{"texture":"corn_crop_0_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:crop_location') == 0",
        set: {"placement_filter":{"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]}}
      },
      {
        if: "query.block_state('dec:crop_location') == 1",
        set: {"placement_filter":{"conditions":[{"allowed_faces":["up"],"block_filter":["dec:corn_crop"]}]}}
      },
      {
        if: "query.block_state('dec:crop_location') == 0 && query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_0_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,6,6]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 0 && query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_0_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 0 && query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_0_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-4,0,-4],"size":[8,14,8]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 0 && query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_0_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 0 && query.block_state('dec:growth_stage') == 4",
        set: {
          material_instances: {"*":{"texture":"corn_crop_0_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/blocks/corn_crop.json",
          on_interact: {"event":"final_drop_0","target":"self"}
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 1 && query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_1_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-4,0,-4],"size":[8,8,8]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 1 && query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_1_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,14,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 1 && query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"corn_crop_1_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-5.5,0,-5.5],"size":[11,13,11]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:crop_location') == 1 && query.block_state('dec:growth_stage') == 3",
        set: {
          material_instances: {"*":{"texture":"corn_crop_1_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/blocks/corn_crop.json",
          on_interact: {"event":"final_drop_1","target":"self"}
        }
      }
    ],
    events: {
      grow: {
        set_block_state: {
          "dec:growth_stage": "query.block_state('dec:crop_location') == 0 ? (query.block_state('dec:growth_stage')<4 ? query.block_state('dec:growth_stage') + 1 : 4) : (query.block_state('dec:growth_stage')<3 ? query.block_state('dec:growth_stage') + 1 : 3)"
        }
      },
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            sequence: [
              {
                condition: "(query.block_state('dec:crop_location') == 1 && query.block_state('dec:growth_stage') < 3) || (query.block_state('dec:crop_location') == 0 && query.block_state('dec:harvestable') && query.block_state('dec:growth_stage') == 3) || (query.block_state('dec:crop_location') == 0 &&query.block_state('dec:growth_stage') < 3)",
                sequence: [{"trigger":{"event":"grow"}}]
              },
              {
                condition: "query.block_state('dec:crop_location') == 0 && !query.block_state('dec:harvestable') && query.block_state('dec:growth_stage') == 3",
                sequence: [
                  {
                    run_command: {
                      command: [
                        "execute if block ~~1~ air run setblock ~~1~ dec:corn_crop [\"dec:crop_location\"=1,\"dec:growth_stage\"=0,\"dec:harvestable\"=true]",
                        "execute if block ~~1~ dec:corn_crop [\"dec:crop_location\"=1,\"dec:growth_stage\"=0,\"dec:harvestable\"=true] run setblock ~~~ dec:corn_crop [\"dec:crop_location\"=0,\"dec:growth_stage\"=3,\"dec:harvestable\"=true]"
                      ],
                      target: "self"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      final_drop_0: {"spawn_loot":{"table":"loot_tables/blocks/corn_crop.json"},"set_block_state":{"dec:growth_stage":3}},
      final_drop_1: {"spawn_loot":{"table":"loot_tables/blocks/corn_crop.json"},"set_block_state":{"dec:growth_stage":2}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  crate: {
    states: {"dec:is_unlocked":[0,1]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#C29D62",
      unit_cube: {},
      tags: {"tags":["wood"]}
    },
    variants: [
      {
        if: "query.block_state('dec:is_unlocked') == 0",
        set: {
          on_interact: {"event":"unlock","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          material_instances: {"*":{"texture":"crate_locked","render_method":"opaque"}},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:is_unlocked') == 1",
        set: {"material_instances":{"*":{"texture":"crate","render_method":"opaque"}},"loot":"loot_tables/blocks/crate.json"}
      }
    ],
    events: {
      unlock: {
        set_block_state: {"dec:is_unlocked":1},
        run_command: {"command":["playsound random.anvil_land @a ~~~","particle minecraft:critical_hit_emitter ~~~"]},
        decrement_stack: {}
      }
    }
  },
  crimson_lamp: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 15,
      destructible_by_mining: {"seconds_to_destroy":2.3},
      destructible_by_explosion: {"explosion_resistance":15},
      loot: "loot_tables/blocks/crimson_lamp.json",
      map_color: "#FFA271",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"crimson_lamp_side"},
        up: {"texture":"crimson_lamp_top"},
        down: {"texture":"crimson_lamp_bottom"}
      }
    }
  },
  crinum_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"crinum_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,15,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#dae0ea",
      light_dampening: 0,
      loot: "loot_tables/blocks/crinum_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  dandelion_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"dandelion_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#75c949",
      light_dampening: 0,
      loot: "loot_tables/blocks/dandelion_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  deep_dandelion_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"deep_dandelion_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,15,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#871b44",
      light_dampening: 0,
      loot: "loot_tables/blocks/deep_dandelion_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["dec:ash","soul_sand","soul_soil"]}]}
    }
  },
  deep_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#63513C",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"deep_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'book_of_deep'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          map_color: "#897053",
          material_instances: {"*":{"texture":"deep_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_host_of_deep.name\" } ] }",
            "summon dec:host_of_deep ~~1~",
            "particle dec:host_of_deep_spawn_particle ~~1~",
            "fill ~-4~-1~-4 ~-3~5~4 air [] destroy",
            "fill ~~-1~3 ~4~5~4 air [] destroy",
            "fill ~3~-1~ ~4~5~-4 air [] destroy",
            "fill ~~-1~-3 ~~5~-4 air [] destroy",
            "fill ~-2~~-2 ~-1~5~2 air [] destroy",
            "fill ~~~1 ~2~5~2 air [] destroy",
            "fill ~1~~ ~2~5~-2 air [] destroy",
            "fill ~~~-1 ~~5~-2 air [] destroy",
            "fill ~~1~ ~~5~ air [] destroy",
            "fill ~-1~-1~-1~1~-1~1 crimson_nylium [] keep"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  depart_grass_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"depart_grass_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,14,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#1F663C",
      light_dampening: 0,
      loot: "loot_tables/blocks/depart_grass_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  desert_fan_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"desert_fan_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,15,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#20D6C7",
      light_dampening: 0,
      loot: "loot_tables/blocks/desert_fan_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","sand","gravel"]}]}
    }
  },
  dirt_ghost_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"dirt_ghost_block","render_method":"blend"}},
      loot: "loot_tables/empty.json",
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#704527",
      ticking: {"looping":true,"range":[4,7],"on_tick":{"event":"minecraft:disappear"}},
      geometry: "minecraft:geometry.full_block"
    },
    events: {"minecraft:disappear":{"run_command":{"command":["playsound dig.gravel @a ~~~","setblock ~~~ air [] destroy"]}}}
  },
  enchanted_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#63513C",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"enchanted_summoner_side"},
            up: {"texture":"enchanted_summoner_up"},
            down: {"texture":"enchanted_summoner_up"}
          },
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'dark_pearl'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"enchanted_summoner_activated_side"},
            up: {"texture":"enchanted_summoner_up"},
            down: {"texture":"enchanted_summoner_up"}
          },
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          map_color: "#897053",
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_enchant_illager.name\" } ] }",
            "summon dec:enchant_illager ~~1~",
            "fill ~-2~~-2 ~-1~5~2 air [] destroy",
            "fill ~~~1 ~2~5~2 air [] destroy",
            "fill ~1~~ ~2~5~-2 air [] destroy",
            "fill ~~~-1 ~~5~-2 air [] destroy",
            "fill ~~1~ ~~5~ air [] destroy"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  end_altar: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#F6FABD",
      loot: "loot_tables/blocks/end_altar.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"end_altar_side"},
        up: {"texture":"end_altar_up"},
        down: {"texture":"end_altar_down"}
      }
    }
  },
  end_coal_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_coal_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_coal_ore","render_method":"alpha_test"}}
    }
  },
  end_diamond_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.8},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_diamond_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_diamond_ore","render_method":"alpha_test"}}
    }
  },
  end_emerald_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_emerald_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_emerald_ore","render_method":"alpha_test"}}
    }
  },
  end_gold_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_gold_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_gold_ore","render_method":"alpha_test"}}
    }
  },
  end_iron_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.6},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_iron_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_iron_ore","render_method":"alpha_test"}}
    }
  },
  end_lapis_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_lapis_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_lapis_ore","render_method":"alpha_test"}}
    }
  },
  end_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#F6FABD",
      loot: "loot_tables/blocks/end_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_ore","render_method":"alpha_test"}}
    }
  },
  end_redstone_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.4},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/end_redstone_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"end_redstone_ore","render_method":"alpha_test"}}
    }
  },
  everlasting_winter_summoner: {
    states: {"dec:state":["locked","empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#BBDBFF"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'locked'",
        set: {
          material_instances: {"*":{"texture":"everlasting_winter_summoner_locked","render_method":"opaque"}},
          on_interact: {"event":"unlocked","condition":"query.get_equipped_item_name('main_hand') == 'frozen_power'"},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"everlasting_winter_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'ice_ingot'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {"*":{"texture":"everlasting_winter_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_everlasting_winter_ghast.name\" } ] }",
            "summon dec:everlasting_winter_ghast ~~1~",
            "fill ~4~-1~4~-4~-1~-4 snow [] replace air []"
          ]
        },
        decrement_stack: {}
      },
      unlocked: {
        run_command: {
          command: [
            "playsound conduit.activate @a ~~~",
            "particle minecraft:critical_hit_emitter ~~~",
            "playsound random.anvil_break @a ~~~"
          ]
        },
        set_block_state: {"dec:state":"'empty'"}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  experience_flower_crop: {
    states: {"dec:growth_stage":[0,1,2]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      breathability: "air",
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3,0,-3],"size":[6,13,6]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#9DDF7B",
      light_dampening: 0,
      loot: "loot_tables/blocks/experience_flower_crop.json",
      on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass"]}]},
      material_instances: {"*":{"texture":"experience_flower_stage_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          material_instances: {"*":{"texture":"experience_flower_stage_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-1,0,-1],"size":[2,5,2]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          material_instances: {"*":{"texture":"experience_flower_stage_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-2,0,-2],"size":[4,8,4]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_player_destroyed: {"event":"drop_exp"},
          material_instances: {"*":{"texture":"experience_flower_stage_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,13,6]},
          loot: "loot_tables/blocks/experience_flower_crop.json"
        }
      }
    ],
    events: {
      drop_exp: {
        randomize: [
          {
            weight: 1,
            run_command: {
              command: [
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb"
              ]
            }
          },
          {
            weight: 1,
            run_command: {
              command: [
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb",
                "summon xp_orb"
              ]
            }
          }
        ]
      },
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<2) ? query.block_state('dec:growth_stage') + 1 : 2"}
          }
        ]
      },
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  eye_of_nature_log: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      loot: "loot_tables/blocks/eye_of_nature_log.json",
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#4C3D26",
      ticking: {"looping":true,"range":[10,10],"on_tick":{"event":"minecraft:effect"}},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"eye_of_nature_log","render_method":"alpha_test"}}
    },
    events: {
      "minecraft:effect": {
        run_command: {
          command: [
            "execute as @a[r=6,tag=gaming] unless entity @s[hasitem={location=slot.armor.head,item=dec:wood_helmet}] unless entity @s[hasitem={location=slot.armor.chest,item=dec:wood_chestplate}] unless entity @s[hasitem={location=slot.armor.legs,item=dec:wood_leggings}] unless entity @s[hasitem={location=slot.armor.feet,item=dec:wood_boots}] run effect @s mining_fatigue 11 1",
            "particle dec:eye_of_nature_watching_particle ~~~"
          ]
        }
      }
    }
  },
  fan_flower_crop: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"fan_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,16,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#78b651",
      light_dampening: 0,
      loot: "loot_tables/blocks/fan_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","clay","moss_block"]}]}
    }
  },
  flesh_block: {
    states: {"dec:age":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":0},
      random_ticking: {"on_tick":{"event":"aging"}},
      map_color: "#A2FFFF",
      loot: "loot_tables/empty.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"flesh_block","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:age') <= 15",
        set: {
          on_interact: {"event":"artificial_aging","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          loot: "loot_tables/empty.json"
        }
      }
    ],
    events: {
      aging: {
        randomize: [
          {"weight":1,"trigger":{"event":"spread"}},
          {
            weight: 4,
            set_block_state: {"dec:age":"(query.block_state('dec:age')<15) ? query.block_state('dec:age') + 1 : 15"}
          }
        ]
      },
      spread: {"post_message":{"sign":"dec:flesh_block_spread","message":["sapi.block"]}},
      artificial_aging: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"aging"}}
        ]
      }
    }
  },
  flower_ghost_block: {
    base: {
      material_instances: {"*":{"texture":"flower_ghost_block","render_method":"blend"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      loot: "loot_tables/empty.json",
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#1C92D6",
      ticking: {"looping":true,"range":[1,2],"on_tick":{"event":"minecraft:disappear"}},
      geometry: "minecraft:geometry.full_block"
    },
    events: {
      "minecraft:disappear": {
        set_block: {"block_type":"minecraft:air"},
        run_command: {"command":["particle dec:flower_ghost_block_particle ~~~"]}
      }
    }
  },
  flowing_block: {
    states: {"dec:energy":[0,1,2,3,4]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      loot: "loot_tables/blocks/flowing_block.json",
      map_color: "#130672",
      unit_cube: {},
      tags: {"tags":["stone"]}
    },
    variants: [
      {
        if: "query.block_state('dec:energy') == 0",
        set: {
          on_interact: {"event":"power_up","condition":"query.get_equipped_item_name('main_hand') == 'magic_article'"},
          light_emission: 0,
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"flowing_block_side_0"},
            up: {"texture":"flowing_block_up"},
            down: {"texture":"flowing_block_down"}
          }
        }
      },
      {
        if: "query.block_state('dec:energy') == 1",
        set: {
          on_interact: {"event":"power_up","condition":"query.get_equipped_item_name('main_hand') == 'magic_article'"},
          light_emission: 2,
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"flowing_block_side_1"},
            up: {"texture":"flowing_block_up"},
            down: {"texture":"flowing_block_down"}
          }
        }
      },
      {
        if: "query.block_state('dec:energy') == 2",
        set: {
          on_interact: {"event":"power_up","condition":"query.get_equipped_item_name('main_hand') == 'magic_article'"},
          light_emission: 4,
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"flowing_block_side_2"},
            up: {"texture":"flowing_block_up"},
            down: {"texture":"flowing_block_down"}
          }
        }
      },
      {
        if: "query.block_state('dec:energy') == 3",
        set: {
          on_interact: {"event":"power_up","condition":"query.get_equipped_item_name('main_hand') == 'magic_article'"},
          light_emission: 6,
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"flowing_block_side_3"},
            up: {"texture":"flowing_block_up"},
            down: {"texture":"flowing_block_down"}
          }
        }
      },
      {
        if: "query.block_state('dec:energy') == 4",
        set: {
          light_emission: 8,
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"flowing_block_side_4"},
            up: {"texture":"flowing_block_up"},
            down: {"texture":"flowing_block_down"}
          }
        }
      }
    ],
    events: {
      power_up: {
        set_block_state: {"dec:energy":"(query.block_state('dec:energy')<4) ? query.block_state('dec:energy') + 1 : 4"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      }
    }
  },
  forest_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#081908",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          map_color: "#081908",
          material_instances: {"*":{"texture":"forest_summoner","render_method":"opaque"}},
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'nature_essence'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          map_color: "#153F15",
          material_instances: {"*":{"texture":"forest_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_leaves_golem.name\" } ] }",
            "summon dec:leaves_golem ~~1~",
            "fill ~-2~~-2 ~-1~~2 air [] destroy",
            "fill ~~~1 ~2~~2 air [] destroy",
            "fill ~1~~ ~2~~-2 air [] destroy",
            "fill ~~~-1 ~~~-2 air [] destroy",
            "fill ~-3~1~-3 ~3~1~3 air [] destroy",
            "fill ~-5~2~-5 ~5~6~5 air [] destroy"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  fritillary_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/fritillary_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]},
      breathability: "air",
      material_instances: {"*":{"texture":"fritillary_crop_stage_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"fritillary_crop_stage_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"fritillary_crop_stage_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-3.5,0,-3.5],"size":[7,14,7]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"fritillary_crop_stage_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"fritillary_crop_stage_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 4",
        set: {
          material_instances: {"*":{"texture":"fritillary_crop_stage_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          loot: "loot_tables/blocks/fritillary_crop.json",
          on_interact: {"event":"final_drop","target":"self"}
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<4) ? query.block_state('dec:growth_stage') + 1 : 4"}
          }
        ]
      },
      final_drop: {"spawn_loot":{"table":"loot_tables/blocks/fritillary_crop.json"},"set_block_state":{"dec:growth_stage":2}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  frozen_cage: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.2},
      destructible_by_explosion: {"explosion_resistance":500},
      friction: 0.55,
      map_color: "#BBDBFF",
      ticking: {"looping":true,"range":[1,1],"on_tick":{"event":"minecraft:effect"}},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"frozen_cage","render_method":"alpha_test"}}
    },
    events: {
      "minecraft:effect": {
        run_command: {
          command: [
            "scoreboard players add @e[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,type=!item] i_soft 0",
            "scoreboard players add @e[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,type=!item] i_inviolable 0",
            "execute as @a[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,m=0] unless entity @s[hasitem={location=slot.armor.head,item=dec:everlasting_winter_helmet}] unless entity @s[hasitem={location=slot.armor.chest,item=dec:everlasting_winter_chestplate}] unless entity @s[hasitem={location=slot.armor.legs,item=dec:everlasting_winter_leggings}] unless entity @s[hasitem={location=slot.armor.feet,item=dec:everlasting_winter_boots}] run tag @s add frozen_cage",
            "scoreboard players set @a[tag=frozen_cage,scores={i_inviolable=..300}] i_inviolable 300",
            "scoreboard players set @a[tag=frozen_cage,scores={i_soft=..300}] i_soft 300",
            "tag @a[x=~-37,z=~-37,dx=75,dz=75,y=-64,dy=390] remove frozen_cage",
            "scoreboard players add @e[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,type=!item] i_damp 0",
            "scoreboard players set @e[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,scores={i_damp=..300},family=!frozen] i_damp 300",
            "scoreboard players set @e[x=~-35,z=~-35,dx=71,dz=71,y=-64,dy=390,scores={i_damp=..300},type=dec:tnt_snow_man] i_damp 300",
            "particle dec:frozen_cage_huge_particle ~ -64 ~",
            "particle dec:frozen_cage_small_particle ~~~"
          ]
        }
      }
    }
  },
  frozen_crate: {
    states: {"dec:is_unlocked":[0,1]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#FFFFFF",
      unit_cube: {},
      tags: {"tags":["wood"]}
    },
    variants: [
      {
        if: "query.block_state('dec:is_unlocked') == 0",
        set: {
          on_interact: {"event":"unlock","condition":"query.get_equipped_item_name('main_hand') == 'iron_key'"},
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"frozen_crate_locked"},
            up: {"texture":"frozen_crate_up"},
            down: {"texture":"crate_locked"}
          },
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:is_unlocked') == 1",
        set: {
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"frozen_crate"},
            up: {"texture":"frozen_crate_up"},
            down: {"texture":"crate"}
          },
          loot: "loot_tables/blocks/frozen_crate.json"
        }
      }
    ],
    events: {
      unlock: {
        set_block_state: {"dec:is_unlocked":1},
        run_command: {"command":["playsound random.anvil_land @a ~~~","particle minecraft:critical_hit_emitter ~~~"]},
        decrement_stack: {}
      }
    }
  },
  frozen_mirror_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"frozen_mirror_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,16,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#4fbedd",
      light_dampening: 0,
      loot: "loot_tables/blocks/frozen_mirror_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","snow"]}]}
    }
  },
  fuse: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.3},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#8B573D",
      flammable: {"catch_chance_modifier":600,"destroy_chance_modifier":10},
      loot: "loot_tables/blocks/fuse.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"fuse","render_method":"alpha_test"}}
    }
  },
  ghost_ice: {
    base: {
      material_instances: {"*":{"texture":"ghost_ice","render_method":"blend"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      loot: "loot_tables/empty.json",
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#99C1FF",
      ticking: {"looping":true,"range":[2,4],"on_tick":{"event":"minecraft:disappear"}},
      geometry: "minecraft:geometry.full_block"
    },
    events: {"minecraft:disappear":{"set_block":{"block_type":"minecraft:air"}}}
  },
  gold_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"gold_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,14,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#59c135",
      light_dampening: 0,
      loot: "loot_tables/blocks/gold_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["netherrack","nether_wart_block","crimson_nylium"]}]}
    }
  },
  golden_bookshelf: {
    states: {"dec:facing":["south","north","east","west"]},
    base: {
      material_instances: {
        north: "front",
        south: "back",
        east: "sides",
        west: "sides",
        sides: {"texture":"golden_bookshelf_side"},
        front: {"texture":"golden_bookshelf_front"},
        back: {"texture":"golden_bookshelf_back"},
        up: {"texture":"golden_bookshelf_up_down"},
        down: {"texture":"golden_bookshelf_up_down"}
      },
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      on_player_placing: {"event":"on_player_placing"},
      light_dampening: 15,
      light_emission: 3,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":30},
      loot: "loot_tables/blocks/golden_bookshelf_frame.json",
      map_color: "#7D5A39",
      flammable: {"flame_odds":10,"burn_odds":10},
      unit_cube: {},
      tags: {"tags":["planks","axe_diggable"]},
      geometry: "minecraft:geometry.full_block"
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'north'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south'","set":{"transformation":{"rotation":[0,180,0]}}},
      {"if":"q.block_state('dec:facing') == 'west'","set":{"transformation":{"rotation":[0,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east'","set":{"transformation":{"rotation":[0,-90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_facing_2d == 2","set_block_state":{"dec:facing":"'south'"}},
          {"condition":"q.cardinal_facing_2d == 3","set_block_state":{"dec:facing":"'north'"}},
          {"condition":"q.cardinal_facing_2d == 4","set_block_state":{"dec:facing":"'east'"}},
          {"condition":"q.cardinal_facing_2d == 5","set_block_state":{"dec:facing":"'west'"}}
        ]
      }
    }
  },
  golden_bookshelf_frame: {
    states: {"dec:facing":["south","north","east","west"]},
    base: {
      material_instances: {
        north: "front",
        south: "back",
        east: "sides",
        west: "sides",
        sides: {"texture":"golden_bookshelf_frame_side"},
        front: {"texture":"golden_bookshelf_frame_front"},
        back: {"texture":"golden_bookshelf_back"},
        up: {"texture":"golden_bookshelf_up_down"},
        down: {"texture":"golden_bookshelf_up_down"}
      },
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      on_player_placing: {"event":"on_player_placing"},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":30},
      loot: "loot_tables/blocks/golden_bookshelf_frame.json",
      map_color: "#7D5A39",
      flammable: {"flame_odds":10,"burn_odds":10},
      unit_cube: {},
      tags: {"tags":["planks","axe_diggable"]},
      geometry: "minecraft:geometry.full_block"
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'north'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south'","set":{"transformation":{"rotation":[0,180,0]}}},
      {"if":"q.block_state('dec:facing') == 'west'","set":{"transformation":{"rotation":[0,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east'","set":{"transformation":{"rotation":[0,-90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_facing_2d == 2","set_block_state":{"dec:facing":"'south'"}},
          {"condition":"q.cardinal_facing_2d == 3","set_block_state":{"dec:facing":"'north'"}},
          {"condition":"q.cardinal_facing_2d == 4","set_block_state":{"dec:facing":"'east'"}},
          {"condition":"q.cardinal_facing_2d == 5","set_block_state":{"dec:facing":"'west'"}}
        ]
      }
    }
  },
  golden_chain: {
    states: {"dec:facing":["vertical_0","vertical_1","south_north_0","south_north_1","east_west_0","east_west_1"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"golden_chain","render_method":"alpha_test"}},
      selection_box: {"origin":[-2.5,0,-2.5],"size":[5,16,5]},
      collision_box: {"origin":[-2.5,0,-2.5],"size":[5,16,5]},
      geometry: "geometry.golden_chain",
      on_player_placing: {"event":"on_player_placing"},
      light_emission: 0,
      map_color: "#252C3D",
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":1.7},
      destructible_by_explosion: {"explosion_resistance":40},
      loot: "loot_tables/blocks/golden_chain.json",
      tags: {"tags":["metal"]}
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'vertical_0'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'vertical_1'","set":{"transformation":{"rotation":[90,90,90]}}},
      {"if":"q.block_state('dec:facing') == 'south_north_0'","set":{"transformation":{"rotation":[90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south_north_1'","set":{"transformation":{"rotation":[90,0,90]}}},
      {"if":"q.block_state('dec:facing') == 'east_west_0'","set":{"transformation":{"rotation":[90,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east_west_1'","set":{"transformation":{"rotation":[0,0,90]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_player_facing == 0","set_block_state":{"dec:facing":"'vertical_0'"}},
          {"condition":"q.cardinal_player_facing == 1","set_block_state":{"dec:facing":"'vertical_1'"}},
          {"condition":"q.cardinal_player_facing == 2","set_block_state":{"dec:facing":"'south_north_0'"}},
          {"condition":"q.cardinal_player_facing == 3","set_block_state":{"dec:facing":"'south_north_1'"}},
          {"condition":"q.cardinal_player_facing == 4","set_block_state":{"dec:facing":"'east_west_0'"}},
          {"condition":"q.cardinal_player_facing == 5","set_block_state":{"dec:facing":"'east_west_1'"}}
        ]
      }
    }
  },
  golden_fence_block: {
    states: {"dec:location":[0,1],"dec:facing":["south","north","east","west"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      on_player_placing: {"event":"on_player_placing"},
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":30},
      loot: "loot_tables/blocks/golden_fence_block.json",
      map_color: "#7D5A39",
      tags: {"tags":["metal"]}
    },
    variants: [
      {
        if: "q.block_state('dec:location') == 0",
        set: {
          material_instances: {"*":{"texture":"golden_fence_block","render_method":"alpha_test"}},
          geometry: "geometry.golden_fence_block",
          selection_box: {"origin":[-8,0,-2],"size":[16,16,4]},
          collision_box: {"origin":[-8,0,-2],"size":[16,16,4]}
        }
      },
      {
        if: "q.block_state('dec:location') == 1",
        set: {
          geometry: "geometry.golden_fence_block",
          material_instances: {"*":{"texture":"empty","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-2],"size":[16,9,4]},
          collision_box: {"origin":[-8,0,-2],"size":[16,9,4]}
        }
      },
      {"if":"q.block_state('dec:facing') == 'north'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south'","set":{"transformation":{"rotation":[0,180,0]}}},
      {"if":"q.block_state('dec:facing') == 'west'","set":{"transformation":{"rotation":[0,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east'","set":{"transformation":{"rotation":[0,-90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_facing_2d == 2","set_block_state":{"dec:facing":"'south'"}},
          {"condition":"q.cardinal_facing_2d == 3","set_block_state":{"dec:facing":"'north'"}},
          {"condition":"q.cardinal_facing_2d == 4","set_block_state":{"dec:facing":"'east'"}},
          {"condition":"q.cardinal_facing_2d == 5","set_block_state":{"dec:facing":"'west'"}}
        ]
      }
    }
  },
  golden_lamp: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 7,
      light_emission: 15,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":5},
      loot: "loot_tables/blocks/golden_lamp.json",
      map_color: "#FFE798",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"golden_lamp_side"},
        up: {"texture":"golden_lamp_top"},
        down: {"texture":"golden_lamp_bottom"}
      }
    }
  },
  hammer_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"hammer_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#178D36",
      light_dampening: 0,
      loot: "loot_tables/blocks/hammer_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  houttuynia_crop: {
    states: {"dec:growth_stage":[0,1,2,3]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      breathability: "air",
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3,0,-3],"size":[6,13,6]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#9DDF7B",
      light_dampening: 0,
      loot: "loot_tables/blocks/experience_flower_crop.json",
      on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass"]}]},
      material_instances: {"*":{"texture":"houttuynia_crop_stage_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          material_instances: {"*":{"texture":"houttuynia_crop_stage_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-1,0,-1],"size":[2,2,2]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          material_instances: {"*":{"texture":"houttuynia_crop_stage_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-2,0,-2],"size":[4,5,4]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          material_instances: {"*":{"texture":"houttuynia_crop_stage_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,9,6]}
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          material_instances: {"*":{"texture":"houttuynia_crop_stage_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-4,0,-4],"size":[8,12,8]},
          loot: "loot_tables/blocks/houttuynia_crop.json"
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<3) ? query.block_state('dec:growth_stage') + 1 : 3"}
          }
        ]
      },
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  ice_bookshelf: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      loot: "loot_tables/blocks/ice_bookshelf.json",
      friction: 0.55,
      map_color: "#BBDBFF",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"ice_bookshelf_side"},
        up: {"texture":"ice_brick_block"},
        down: {"texture":"ice_brick_block"}
      }
    }
  },
  ice_brick_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.7},
      destructible_by_explosion: {"explosion_resistance":10},
      friction: 0.52,
      map_color: "#BBDBFF",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ice_brick_block","render_method":"alpha_test"}}
    }
  },
  ice_lantern: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 0,
      light_emission: 15,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":10},
      loot: "loot_tables/blocks/ice_lantern.json",
      map_color: "#BBDBFF",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ice_lantern","render_method":"alpha_test"}}
    }
  },
  ice_mixed_brick: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      friction: 0.54,
      map_color: "#BBDBFF",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ice_mixed_brick","render_method":"alpha_test"}}
    }
  },
  ice_rope_block: {
    states: {"dec:stage":[0,1,2]},
    base: {
      loot: "loot_tables/empty.json",
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 7,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#500B28",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"ice_rope_block_0","render_method":"blend"}}
    },
    variants: [
      {
        if: "query.block_state('dec:stage') == 0",
        set: {
          destructible_by_mining: {"seconds_to_destroy":1},
          material_instances: {"*":{"texture":"ice_rope_block_0","render_method":"blend"}},
          ticking: {"looping":true,"range":[20,30],"on_tick":{"event":"grow_stage"}},
          light_emission: 7
        }
      },
      {
        if: "query.block_state('dec:stage') == 1",
        set: {
          destructible_by_mining: {"seconds_to_destroy":0.5},
          material_instances: {"*":{"texture":"ice_rope_block_1","render_method":"blend"}},
          ticking: {"looping":true,"range":[10,20],"on_tick":{"event":"grow_stage"}},
          light_emission: 5
        }
      },
      {
        if: "query.block_state('dec:stage') == 2",
        set: {
          destructible_by_mining: {"seconds_to_destroy":0.01},
          material_instances: {"*":{"texture":"ice_rope_block_2","render_method":"blend"}},
          ticking: {"looping":true,"range":[5,10],"on_tick":{"event":"minecraft:disappear"}},
          light_emission: 3
        }
      }
    ],
    events: {
      grow_stage: {"set_block_state":{"dec:stage":"(query.block_state('dec:stage')<2) ? query.block_state('dec:stage') + 1 : 2"}},
      "minecraft:disappear": {"set_block":{"block_type":"minecraft:air"}}
    }
  },
  item_picker: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#858585",
      loot: "loot_tables/blocks/item_picker.json",
      on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'pulse_stone'"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"item_picker_side"},
        up: {"texture":"item_picker_up"},
        down: {"texture":"item_picker_down"}
      }
    },
    events: {"activate":{"run_command":{"command":["tp @e[type=item,r=64] ~~~"]}}}
  },
  lace_block_black: {
    states: {"dec:facing":["vertical","south_north","east_west"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"lace_block_black_side","render_method":"alpha_test"}},
      on_player_placing: {"event":"on_player_placing"},
      light_emission: 0,
      map_color: "#4F0608",
      light_dampening: 15,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":0},
      flammable: {"flame_odds":4,"burn_odds":5},
      unit_cube: {},
      loot: "loot_tables/blocks/lace_block_black.json",
      tags: {"tags":["wool"]},
      geometry: "minecraft:geometry.full_block"
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'vertical'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south_north'","set":{"transformation":{"rotation":[90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'east_west'","set":{"transformation":{"rotation":[90,90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {
            condition: "q.cardinal_player_facing == 0 || q.cardinal_player_facing == 1",
            set_block_state: {"dec:facing":"'vertical'"}
          },
          {
            condition: "q.cardinal_player_facing == 2 || q.cardinal_player_facing == 3",
            set_block_state: {"dec:facing":"'south_north'"}
          },
          {
            condition: "q.cardinal_player_facing == 4 || q.cardinal_player_facing == 5",
            set_block_state: {"dec:facing":"'east_west'"}
          }
        ]
      }
    }
  },
  lace_block_light_red: {
    states: {"dec:facing":["vertical","south_north","east_west"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"lace_block_light_red_side","render_method":"alpha_test"}},
      on_player_placing: {"event":"on_player_placing"},
      light_emission: 0,
      map_color: "#4F0608",
      light_dampening: 15,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":0},
      flammable: {"flame_odds":4,"burn_odds":5},
      unit_cube: {},
      loot: "loot_tables/blocks/lace_block_light_red.json",
      tags: {"tags":["wool"]},
      geometry: "minecraft:geometry.full_block"
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'vertical'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south_north'","set":{"transformation":{"rotation":[90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'east_west'","set":{"transformation":{"rotation":[90,90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {
            condition: "q.cardinal_player_facing == 0 || q.cardinal_player_facing == 1",
            set_block_state: {"dec:facing":"'vertical'"}
          },
          {
            condition: "q.cardinal_player_facing == 2 || q.cardinal_player_facing == 3",
            set_block_state: {"dec:facing":"'south_north'"}
          },
          {
            condition: "q.cardinal_player_facing == 4 || q.cardinal_player_facing == 5",
            set_block_state: {"dec:facing":"'east_west'"}
          }
        ]
      }
    }
  },
  lamp_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"lamp_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#f4d29c",
      light_dampening: 0,
      loot: "loot_tables/blocks/lamp_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  lampshade: {
    states: {"dec:facing":["up","down","south","north","east","west"]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      on_player_placing: {"event":"on_player_placing"},
      material_instances: {"*":{"texture":"lampshade","render_method":"alpha_test"}},
      selection_box: {"origin":[-8,0,5],"size":[16,16,3]},
      collision_box: {"origin":[-8,0,5],"size":[16,16,3]},
      geometry: "geometry.lampshade",
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":20},
      loot: "loot_tables/blocks/lampshade.json",
      map_color: "#7C8193",
      tags: {"tags":["metal"]}
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'up'","set":{"transformation":{"rotation":[90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'down'","set":{"transformation":{"rotation":[-90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'north'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south'","set":{"transformation":{"rotation":[0,180,0]}}},
      {"if":"q.block_state('dec:facing') == 'west'","set":{"transformation":{"rotation":[0,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east'","set":{"transformation":{"rotation":[0,-90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_facing == 0","set_block_state":{"dec:facing":"'up'"}},
          {"condition":"q.cardinal_facing == 1","set_block_state":{"dec:facing":"'down'"}},
          {"condition":"q.cardinal_facing == 2","set_block_state":{"dec:facing":"'south'"}},
          {"condition":"q.cardinal_facing == 3","set_block_state":{"dec:facing":"'north'"}},
          {"condition":"q.cardinal_facing == 4","set_block_state":{"dec:facing":"'east'"}},
          {"condition":"q.cardinal_facing == 5","set_block_state":{"dec:facing":"'west'"}}
        ]
      }
    }
  },
  lava_flower_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#A43544",
      light_dampening: 0,
      loot: "loot_tables/blocks/lava_flower_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["netherrack","crimson_nylium"]}]},
      material_instances: {"*":{"texture":"lava_flower_crop_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"lava_flower_crop_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-1.5,0,-1.5],"size":[3,3,3]},
          light_emission: 1,
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"lava_flower_crop_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-4.5,0,-4.5],"size":[9,4,9]},
          light_emission: 3,
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"lava_flower_crop_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-6.5,0,-6.5],"size":[13,7,13]},
          light_emission: 5,
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"lava_flower_crop_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-6.5,0,-6.5],"size":[13,10,13]},
          light_emission: 7,
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 4",
        set: {
          material_instances: {"*":{"texture":"lava_flower_crop_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-6.5,0,-6.5],"size":[13,12,13]},
          loot: "loot_tables/blocks/lava_flower_crop.json",
          light_emission: 9,
          on_interact: {"event":"final_drop","target":"self"}
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":2},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<4) ? query.block_state('dec:growth_stage') + 1 : 4"}
          }
        ]
      },
      final_drop: {"spawn_loot":{"table":"loot_tables/blocks/lava_flower_crop.json"},"set_block_state":{"dec:growth_stage":2}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  lava_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2.5},
      destructible_by_explosion: {"explosion_resistance":8},
      map_color: "#511515",
      loot: "loot_tables/blocks/lava_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"lava_ore","render_method":"alpha_test"}}
    }
  },
  leaves_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"leaves_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,15,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#59c135",
      light_dampening: 0,
      loot: "loot_tables/blocks/leaves_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","clay","moss_block"]}]}
    }
  },
  leek_crop: {
    states: {"dec:growth_stage":[0,1,2]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.hash",
      collision_box: false,
      selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/leek_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]},
      material_instances: {"*":{"texture":"leek_crop_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"leek_crop_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,4,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"leek_crop_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,7,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          material_instances: {"*":{"texture":"leek_crop_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[16,12,16]},
          loot: "loot_tables/blocks/leek_crop.json",
          on_interact: {"event":"final_drop","target":"self"}
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<2) ? query.block_state('dec:growth_stage') + 1 : 2"}
          }
        ]
      },
      final_drop: {"spawn_loot":{"table":"loot_tables/blocks/leek_crop.json"},"set_block":{"block_type":"dec:leek_crop"}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  light_obsidian: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#59516C",
      loot: "loot_tables/blocks/light_obsidian.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"light_obsidian","render_method":"alpha_test"}}
    }
  },
  lightning_summoner: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#ECECEC",
      loot: "loot_tables/blocks/lightning_summoner.json",
      on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'pulse_stone'"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"lightning_summoner"},
        up: {"texture":"weather_console_up"},
        down: {"texture":"weather_console_down"}
      }
    },
    events: {"activate":{"run_command":{"command":["weather thunder"]},"decrement_stack":{}}}
  },
  lurk_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.5},
      destructible_by_explosion: {"explosion_resistance":20},
      map_color: "#27C3C2",
      loot: "loot_tables/blocks/lurk_block.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"lurk_block","render_method":"alpha_test"}}
    }
  },
  lurk_bud_crop: {
    base: {
      material_instances: {"*":{"texture":"lurk_bud_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,16,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#1baa9f",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_bud_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}]}
    }
  },
  lurk_end_stone: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":30},
      map_color: "#00847D",
      loot: "loot_tables/blocks/lurk_end_stone.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"lurk_end_stone_side"},
        up: {"texture":"lurk_end_stone_up"},
        down: {"texture":"end_stone"}
      }
    }
  },
  lurk_fruit_crop: {
    base: {
      material_instances: {"*":{"texture":"lurk_fruit_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,16,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#1baa9f",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_fruit_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}]}
    }
  },
  lurk_grass: {
    base: {
      material_instances: {"*":{"texture":"lurk_grass","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#00847D",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_grass.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["end_stone","dec:lurk_end_stone"]}]}
    }
  },
  lurk_log: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":20},
      map_color: "#27C3C2",
      loot: "loot_tables/blocks/lurk_log.json",
      tags: {"tags":["wood"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"lurk_log_side"},
        up: {"texture":"lurk_log_up"},
        down: {"texture":"lurk_log_up"}
      }
    }
  },
  lurk_mushroom: {
    base: {
      material_instances: {"*":{"texture":"lurk_mushroom","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,9,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#00847D",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_mushroom.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["end_stone","dec:lurk_end_stone"]}]}
    }
  },
  lurk_mushroom_lit: {
    base: {
      material_instances: {"*":{"texture":"lurk_mushroom_lit","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,9,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      light_emission: 6,
      map_color: "#00847D",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_mushroom.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["end_stone","dec:lurk_end_stone"]}]},
      ticking: {"looping":true,"range":[3,5],"on_tick":{"event":"turn_off","target":"self"}}
    },
    events: {"turn_off":{"set_block":{"block_type":"dec:lurk_mushroom"}}}
  },
  lurk_orchid_crop: {
    base: {
      material_instances: {"*":{"texture":"lurk_orchid_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,15,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#1baa9f",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_orchid_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}]}
    }
  },
  lurk_spring: {
    base: {
      material_instances: {"*":{"texture":"lurk_spring","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,15,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#00847D",
      light_dampening: 0,
      loot: "loot_tables/blocks/lurk_spring.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["end_stone","dec:lurk_end_stone"]}]}
    }
  },
  magic_letter_box: {
    states: {"dec:state":["empty","magic_scroll_blue"],"dec:facing":["south","north","east","west"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      on_player_placing: {"event":"on_player_placing"},
      light_emission: 0,
      map_color: "#AF8F55",
      light_dampening: 15,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":30},
      flammable: {"flame_odds":5,"burn_odds":5},
      unit_cube: {},
      loot: "loot_tables/blocks/magic_letter_box/magic_letter_box.json",
      tags: {"tags":["planks","axe_diggable"]}
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'north'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south'","set":{"transformation":{"rotation":[0,180,0]}}},
      {"if":"q.block_state('dec:facing') == 'west'","set":{"transformation":{"rotation":[0,90,0]}}},
      {"if":"q.block_state('dec:facing') == 'east'","set":{"transformation":{"rotation":[0,-90,0]}}},
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {
            north: "front",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"magic_letter_box_side"},
            front: {"texture":"magic_letter_box_front"},
            up: {"texture":"magic_letter_box_top"},
            down: {"texture":"magic_letter_box_top"}
          },
          random_ticking: {"on_tick":{"event":"get_letter"}}
        }
      },
      {
        if: "query.block_state('dec:state') == 'magic_scroll_blue'",
        set: {
          material_instances: {
            north: "front",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"magic_letter_box_side"},
            front: {"texture":"magic_letter_box_front_with_magic_scroll_blue"},
            up: {"texture":"magic_letter_box_top"},
            down: {"texture":"magic_letter_box_top"}
          },
          on_interact: {"event":"get_magic_scroll_blue","target":"self"}
        }
      }
    ],
    events: {
      on_player_placing: {
        sequence: [
          {"condition":"q.cardinal_facing_2d == 2","set_block_state":{"dec:facing":"'south'"}},
          {"condition":"q.cardinal_facing_2d == 3","set_block_state":{"dec:facing":"'north'"}},
          {"condition":"q.cardinal_facing_2d == 4","set_block_state":{"dec:facing":"'east'"}},
          {"condition":"q.cardinal_facing_2d == 5","set_block_state":{"dec:facing":"'west'"}}
        ]
      },
      get_letter: {"randomize":[{"weight":5},{"weight":1,"set_block_state":{"dec:state":"'magic_scroll_blue'"}}]},
      get_magic_scroll_blue: {
        spawn_loot: {"table":"loot_tables/blocks/magic_letter_box/magic_scroll_blue.json"},
        set_block_state: {"dec:state":"'empty'"}
      }
    }
  },
  maple_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"maple_flower_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,14,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#df3e23",
      light_dampening: 0,
      loot: "loot_tables/blocks/maple_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","snow"]}]}
    }
  },
  mine: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":7},
      map_color: "#8E6045",
      loot: "loot_tables/blocks/radiate_dirt.json",
      on_step_on: {"event":"explode","target":"other"},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"mine"},
        up: {"texture":"mine_top"},
        down: {"texture":"mine"}
      }
    },
    events: {"explode":{"run_command":{"command":["summon dec:mine ~~0.1~","setblock ~~~ air [] destroy"]}}}
  },
  mining_machine: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#3C3B3B",
      loot: "loot_tables/blocks/mining_machine.json",
      on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'pulse_stone'"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"mining_machine_side"},
        up: {"texture":"mining_machine_up"},
        down: {"texture":"mining_machine_down"}
      }
    },
    events: {
      activate: {
        run_command: {
          command: [
            "fill ~-1~-1~-1~1 0 ~1 air [] replace gravel []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace stone []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace dirt []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace sand []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace sandstone []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace red_sandstone []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace end_stone []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace grass []",
            "fill ~-1~-1~-1~1 0 ~1 air [] replace netherrack []"
          ]
        },
        decrement_stack: {}
      }
    }
  },
  mock_strawberry_crop: {
    base: {
      material_instances: {"*":{"texture":"mock_strawberry_crop","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      movable: {"movement_type":"popped"},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,16,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#ce3540",
      light_dampening: 0,
      loot: "loot_tables/blocks/mock_strawberry_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","mud","muddy_mangrove_roots"]}]}
    }
  },
  monitor: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":50},
      map_color: "#27C3C2",
      loot: "loot_tables/blocks/monitor.json",
      tags: {"tags":["wood"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"monitor"},
        up: {"texture":"lurk_log_up"},
        down: {"texture":"lurk_log_up"}
      }
    }
  },
  monitor_activated: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0.3,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":50},
      map_color: "#27C3C2",
      loot: "loot_tables/blocks/monitor.json",
      ticking: {"looping":true,"range":[2,4],"on_tick":{"event":"look","target":"self"}},
      tags: {"tags":["wood"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"monitor_activated"},
        up: {"texture":"lurk_log_up"},
        down: {"texture":"lurk_log_up"}
      }
    },
    events: {"look":{"run_command":{"command":["effect @a[r=10,tag=gaming] mining_fatigue 5"]}}}
  },
  mooli_crop: {
    states: {"dec:growth_stage":[0,1,2,3]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,9,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/mooli_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]},
      breathability: "air",
      material_instances: {"*":{"texture":"mooli_crop_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"mooli_crop_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-1,0,-1],"size":[2,4,2]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"mooli_crop_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-3,0,-3],"size":[6,6,6]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"mooli_crop_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,9,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"mooli_crop_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,12,10]},
          loot: "loot_tables/blocks/mooli_crop.json"
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 3,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<3) ? query.block_state('dec:growth_stage') + 1 : 3"}
          }
        ]
      },
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  mouth_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"mouth_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,15,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#dd8f6d",
      light_dampening: 0,
      loot: "loot_tables/blocks/mouth_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  nether_coal_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_coal_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_coal_ore","render_method":"alpha_test"}}
    }
  },
  nether_dandelion_crop: {
    base: {
      material_instances: {"*":{"texture":"nether_dandelion_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#59c135",
      light_dampening: 0,
      loot: "loot_tables/blocks/nether_dandelion_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["netherrack","nether_wart_block","crimson_nylium"]}]}
    }
  },
  nether_diamond_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.6},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_diamond_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_diamond_ore","render_method":"alpha_test"}}
    }
  },
  nether_emerald_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_emerald_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_emerald_ore","render_method":"alpha_test"}}
    }
  },
  nether_iron_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_iron_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_iron_ore","render_method":"alpha_test"}}
    }
  },
  nether_lapis_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.1},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_lapis_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_lapis_ore","render_method":"alpha_test"}}
    }
  },
  nether_redstone_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#EEF6B4",
      loot: "loot_tables/blocks/nether_redstone_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"nether_redstone_ore","render_method":"alpha_test"}}
    }
  },
  nether_stick_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"nether_stick_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3,0,-3],"size":[6,16,6]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#ffb341",
      light_dampening: 0,
      loot: "loot_tables/blocks/nether_stick_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["netherrack","nether_wart_block","crimson_nylium"]}]}
    }
  },
  nightmare_block: {
    base: {
      material_instances: {"*":{"texture":"nightmare_block","render_method":"blend"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      loot: "loot_tables/empty.json",
      light_dampening: 0,
      light_emission: 3,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":50},
      map_color: "#000000",
      ticking: {"looping":true,"range":[5,5],"on_tick":{"event":"minecraft:disappear"}},
      geometry: "minecraft:geometry.full_block"
    },
    events: {
      "minecraft:disappear": {
        set_block: {"block_type":"minecraft:air"},
        run_command: {"command":["particle dec:nightmare_block_particle ~~~"]}
      }
    }
  },
  nuke_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#B11527",
      loot: "loot_tables/blocks/nuke_block.json",
      on_interact: {"event":"unlock","condition":"query.get_equipped_item_name('main_hand') == 'flint_and_steel'"},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"nuke_side"},
        up: {"texture":"tnt_up"},
        down: {"texture":"tnt_down"}
      }
    },
    events: {
      unlock: {
        set_block: {"block_type":"minecraft:air"},
        run_command: {"command":["playsound random.fuse @a ~~~","summon dec:nuke ~~~"]},
        decrement_stack: {}
      }
    }
  },
  patterned_vase_red_block: {
    states: {"dec:location":[0,1]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {"*":{"texture":"patterned_vase_red_block","render_method":"alpha_test"}},
      geometry: "geometry.patterned_vase_red",
      map_color: "#D8C5C4",
      loot: "loot_tables/blocks/patterned_vase_red.json",
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0},
      tags: {"tags":["stone"]}
    },
    variants: [
      {
        if: "q.block_state('dec:location') == 0",
        set: {
          selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
          collision_box: {"origin":[-8,0,-8],"size":[16,16,16]},
          geometry: "geometry.patterned_vase_red",
          light_dampening: 15
        }
      },
      {
        if: "q.block_state('dec:location') == 1",
        set: {
          selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
          collision_box: {"origin":[-8,0,-8],"size":[16,16,16]},
          geometry: "geometry.patterned_vase_red_up",
          light_dampening: 3
        }
      }
    ],
    events: {}
  },
  pink_dandelion_crop: {
    base: {
      material_instances: {"*":{"texture":"pink_dandelion_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#e86a73",
      light_dampening: 0,
      loot: "loot_tables/blocks/pink_dandelion_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  pink_fan_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"pink_fan_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#f5a097",
      light_dampening: 0,
      loot: "loot_tables/blocks/pink_fan_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  pink_flower_block: {
    base: {
      material_instances: {"*":{"texture":"pink_flower_block","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      light_dampening: 0,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#DDA1F7",
      geometry: "minecraft:geometry.full_block"
    }
  },
  plain_tower_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#719EF2",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"plain_tower_summoner_side"},
            up: {"texture":"plain_tower_summoner_up"},
            down: {"texture":"plain_tower_summoner_up"}
          },
          map_color: "#2E539C",
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'lapis_lazuli'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          material_instances: {
            north: "sides",
            south: "sides",
            east: "sides",
            west: "sides",
            sides: {"texture":"plain_tower_summoner_side"},
            up: {"texture":"plain_tower_summoner_activated_up"},
            down: {"texture":"plain_tower_summoner_activated_up"}
          },
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'mysterious_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          map_color: "#719EF2",
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_king_of_pillager.name\" } ] }",
            "summon dec:king_of_pillager ~~1~",
            "fill ~-4~~-4 ~-1~9~4 air [] destroy",
            "fill ~~~1 ~4~9~4 air [] destroy",
            "fill ~1~~ ~4~9~-4 air [] destroy",
            "fill ~~~-1 ~~9~-4 air [] destroy",
            "fill ~~1~ ~~9~ air [] destroy"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  purpur_summoner: {
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":5},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#270E3C",
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"purpur_summoner_side"},
        up: {"texture":"purpur_summoner_up"},
        down: {"texture":"purpur_summoner_up"}
      }
    }
  },
  radiate_dirt: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":5},
      map_color: "#8E6045",
      loot: "loot_tables/blocks/radiate_dirt.json",
      on_step_on: {"event":"step_on","target":"other"},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"radiate_dirt","render_method":"alpha_test"}}
    },
    events: {
      step_on: {
        add_mob_effect: {"effect":"poison","duration":5,"amplifier":1,"target":"other"},
        run_command: {"command":["scoreboard players remove @a[x=~,y=~1,z=~,r=1]  1"]}
      }
    }
  },
  radiate_stone: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":15},
      map_color: "#747474",
      loot: "loot_tables/blocks/radiate_stone.json",
      on_step_on: {"event":"step_on","target":"other"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"radiate_stone","render_method":"alpha_test"}}
    },
    events: {
      step_on: {
        add_mob_effect: {"effect":"poison","duration":5,"amplifier":1,"target":"other"},
        run_command: {"command":["scoreboard players remove @a[x=~,y=~1,z=~,r=1]  1"]}
      }
    }
  },
  radiate_stonebrick: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":15},
      map_color: "#747474",
      loot: "loot_tables/blocks/radiate_stone.json",
      on_step_on: {"event":"step_on","target":"other"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"radiate_stonebrick","render_method":"alpha_test"}}
    },
    events: {
      step_on: {
        add_mob_effect: {"effect":"poison","duration":5,"amplifier":1,"target":"other"},
        run_command: {"command":["scoreboard players remove @a[x=~,y=~1,z=~,r=1]  1"]}
      }
    }
  },
  raining_summoner: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#ECECEC",
      loot: "loot_tables/blocks/raining_summoner.json",
      on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'pulse_stone'"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"raining_summoner"},
        up: {"texture":"weather_console_up"},
        down: {"texture":"weather_console_down"}
      }
    },
    events: {"activate":{"run_command":{"command":["weather rain"]},"decrement_stack":{}}}
  },
  red_flower_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"red_flower_block","render_method":"alpha_test"}},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#ED302C",
      geometry: "minecraft:geometry.full_block"
    }
  },
  red_gem_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":8},
      map_color: "#747474",
      loot: "loot_tables/blocks/red_gem_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"red_gem_ore","render_method":"alpha_test"}}
    }
  },
  red_lantern: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"red_lantern","render_method":"alpha_test"}},
      selection_box: {"origin":[-5,1,-5],"size":[10,12,10]},
      collision_box: {"origin":[-5,1,-5],"size":[10,12,10]},
      geometry: "geometry.red_lantern",
      map_color: "#FF544F",
      loot: "loot_tables/blocks/red_lantern.json",
      light_emission: 15,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01}
    }
  },
  red_patterned_stonebrick: {
    states: {"dec:facing":["vertical","south_north","east_west"]},
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"red_patterned_stonebrick_side","render_method":"alpha_test"}},
      on_player_placing: {"event":"on_player_placing"},
      light_emission: 0,
      map_color: "#291D10",
      light_dampening: 15,
      destructible_by_mining: {"seconds_to_destroy":2.1},
      destructible_by_explosion: {"explosion_resistance":10},
      unit_cube: {},
      loot: "loot_tables/blocks/red_patterned_stonebrick.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block"
    },
    variants: [
      {"if":"q.block_state('dec:facing') == 'vertical'","set":{"transformation":{"rotation":[0,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'south_north'","set":{"transformation":{"rotation":[90,0,0]}}},
      {"if":"q.block_state('dec:facing') == 'east_west'","set":{"transformation":{"rotation":[90,90,0]}}}
    ],
    events: {
      on_player_placing: {
        sequence: [
          {
            condition: "q.cardinal_player_facing == 0 || q.cardinal_player_facing == 1",
            set_block_state: {"dec:facing":"'vertical'"}
          },
          {
            condition: "q.cardinal_player_facing == 2 || q.cardinal_player_facing == 3",
            set_block_state: {"dec:facing":"'south_north'"}
          },
          {
            condition: "q.cardinal_player_facing == 4 || q.cardinal_player_facing == 5",
            set_block_state: {"dec:facing":"'east_west'"}
          }
        ]
      }
    }
  },
  red_spider_lily_crop: {
    base: {
      material_instances: {"*":{"texture":"red_spider_lily_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,14,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#EB4460",
      light_emission: 7,
      light_dampening: 0,
      loot: "loot_tables/blocks/red_spider_lily_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["netherrack","crimson_nylium","dec:ash"]}]}
    }
  },
  red_stonebrick: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2.1},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#711B13",
      loot: "loot_tables/blocks/red_stonebrick.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"red_stonebrick","render_method":"alpha_test"}}
    },
    events: {}
  },
  rice_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4,5]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      breathability: "air",
      geometry: "geometry.crop.hash",
      collision_box: false,
      selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/rice_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland"]}]},
      material_instances: {"*":{"texture":"rice_crop_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"rice_crop_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,5,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"rice_crop_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-5,0,-5],"size":[10,5,10]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"rice_crop_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-6.5,0,-6.5],"size":[12,7,12]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"rice_crop_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[13,12,13]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 4",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"rice_crop_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[13,12,13]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 5",
        set: {
          material_instances: {"*":{"texture":"rice_crop_5","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[16,12,16]},
          loot: "loot_tables/blocks/rice_crop.json"
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<5) ? query.block_state('dec:growth_stage') + 1 : 5"}
          }
        ]
      },
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  rosemary_crop: {
    base: {
      material_instances: {"*":{"texture":"rosemary_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#C055A1",
      light_dampening: 0,
      loot: "loot_tables/blocks/rosemary_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  rotten_flesh_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#532D11",
      loot: "loot_tables/blocks/rotten_flesh_block.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"rotten_flesh_block","render_method":"alpha_test"}}
    }
  },
  russet_grass_crop: {
    base: {
      material_instances: {"*":{"texture":"russet_grass_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,16,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#e7bb7f",
      light_dampening: 0,
      loot: "loot_tables/blocks/russet_grass_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","sand","gravel"]}]}
    }
  },
  scale_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 3,
      destructible_by_mining: {"seconds_to_destroy":4},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#7BE2D4",
      loot: "loot_tables/blocks/scale_block.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"scale_block","render_method":"alpha_test"}}
    }
  },
  small_stone_block_entity: {
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      breathability: "air",
      material_instances: {"*":{"texture":"small_stone","render_method":"alpha_test"}},
      selection_box: {"origin":[-2,0,-2],"size":[3,2,3]},
      collision_box: {"origin":[-2,0,-2],"size":[3,2,3]},
      placement_filter: {"conditions":[{"allowed_faces":["up"]}]},
      geometry: "geometry.small_stone",
      map_color: "#A36FD5",
      loot: "loot_tables/blocks/small_stone.json",
      light_emission: 0,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01}
    }
  },
  smooth_amethyst_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 7,
      light_emission: 1,
      destructible_by_mining: {"seconds_to_destroy":2.3},
      destructible_by_explosion: {"explosion_resistance":10},
      loot: "loot_tables/blocks/smooth_amethyst_block.json",
      map_color: "#A36FD5",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"smooth_amethyst_block","render_method":"alpha_test"}}
    }
  },
  snow_brick_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.5},
      destructible_by_explosion: {"explosion_resistance":10},
      friction: 0.5,
      map_color: "#E0ECEC",
      loot: "loot_tables/blocks/snow_brick_block.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"snow_brick_block","render_method":"alpha_test"}}
    }
  },
  snow_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"snow_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#ffffff",
      light_dampening: 0,
      loot: "loot_tables/blocks/snow_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","snow"]}]}
    }
  },
  snow_lotus_crop: {
    base: {
      material_instances: {"*":{"texture":"snow_lotus_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-6,0,-6],"size":[12,9,12]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#00847D",
      light_dampening: 0,
      loot: "loot_tables/blocks/snow_lotus_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["stone","snow","minecraft:grass","dirt","gravel"]}]}
    }
  },
  solidified_lava_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":2.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#FF9643",
      loot: "loot_tables/blocks/solidified_lava_block.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"solidified_lava_block","render_method":"alpha_test"}}
    }
  },
  soul_soil_diamond_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.6},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#49372C",
      loot: "loot_tables/blocks/soul_soil_diamond_ore.json",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"soul_soil_diamond_ore","render_method":"alpha_test"}}
    }
  },
  soul_summoner: {
    states: {"dec:state":["empty","activated"]},
    base: {
      movable: {"movement_type":"immovable"},
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      unit_cube: {},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":100},
      map_color: "#27221C",
      loot: "loot_tables/empty.json"
    },
    variants: [
      {
        if: "query.block_state('dec:state') == 'empty'",
        set: {
          material_instances: {"*":{"texture":"soul_summoner","render_method":"opaque"}},
          map_color: "#27221C",
          on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'entity_soul'"},
          ticking: {"looping":true,"range":[600,1200],"on_tick":{"event":"minecraft:activate_naturally"}},
          light_dampening: 15,
          light_emission: 0,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      },
      {
        if: "query.block_state('dec:state') == 'activated'",
        set: {
          map_color: "#27221C",
          material_instances: {"*":{"texture":"soul_summoner_activated","render_method":"opaque"}},
          on_interact: {"event":"summon","condition":"query.get_equipped_item_name('main_hand') == 'soul_key'"},
          light_dampening: 15,
          light_emission: 7,
          destructible_by_mining: {"seconds_to_destroy":3},
          destructible_by_explosion: {"explosion_resistance":100}
        }
      }
    ],
    events: {
      summon: {
        play_sound: {"target":"other","sound":"conduit.activate"},
        set_block_state: {"dec:state":"'empty'"},
        run_command: {
          command: [
            "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_escaped_soul.name\" } ] }",
            "summon dec:escaped_soul ~~1~",
            "particle dec:ghost_spurt_big_particle ~~1~",
            "execute positioned ~24~3~ run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~-24~3~ run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~~3~24 run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~~3~-24 run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~17~3~17 run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~-17~3~-17 run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~17~3~-17 run fill ~-1~~-1 ~1~6~1 air [] destroy",
            "execute positioned ~-17~3~17 run fill ~-1~~-1 ~1~6~1 air [] destroy"
          ]
        },
        decrement_stack: {}
      },
      activate: {
        set_block_state: {"dec:state":"'activated'"},
        run_command: {"command":["playsound conduit.activate @a ~~~"]},
        decrement_stack: {}
      },
      activate_naturally: {"set_block_state":{"dec:state":"'activated'"},"run_command":{"command":["playsound conduit.activate @a ~~~"]}}
    }
  },
  soybean_crop: {
    states: {"dec:growth_stage":[0,1,2,3,4]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.hash",
      collision_box: false,
      selection_box: {"origin":[-8,0,-8],"size":[16,16,16]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#8FE08B",
      light_dampening: 0,
      loot: "loot_tables/blocks/soybean_crop.json",
      random_ticking: {"on_tick":{"event":"grow_stage"}},
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland","podzol"]}]},
      material_instances: {"*":{"texture":"soybean_crop_0","render_method":"alpha_test"}}
    },
    variants: [
      {
        if: "query.block_state('dec:growth_stage') == 0",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"soybean_crop_0","render_method":"alpha_test"}},
          selection_box: {"origin":[-7,0,-7],"size":[14,3,14]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 1",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"soybean_crop_1","render_method":"alpha_test"}},
          selection_box: {"origin":[-7,0,-7],"size":[14,4,14]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 2",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"soybean_crop_2","render_method":"alpha_test"}},
          selection_box: {"origin":[-6.5,0,-6.5],"size":[13,9,13]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 3",
        set: {
          on_interact: {"event":"meal","condition":"query.get_equipped_item_name('main_hand') == 'bone_meal'"},
          material_instances: {"*":{"texture":"soybean_crop_3","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[16,11,16]},
          loot: "loot_tables/empty.json"
        }
      },
      {
        if: "query.block_state('dec:growth_stage') == 4",
        set: {
          material_instances: {"*":{"texture":"soybean_crop_4","render_method":"alpha_test"}},
          selection_box: {"origin":[-8,0,-8],"size":[16,13,16]},
          loot: "loot_tables/blocks/soybean_crop.json",
          on_interact: {"event":"final_drop","target":"self"}
        }
      }
    ],
    events: {
      grow_stage: {
        randomize: [
          {"weight":1},
          {
            weight: 1,
            set_block_state: {"dec:growth_stage":"(query.block_state('dec:growth_stage')<4) ? query.block_state('dec:growth_stage') + 1 : 4"}
          }
        ]
      },
      final_drop: {"spawn_loot":{"table":"loot_tables/blocks/soybean_crop.json"},"set_block":{"block_type":"dec:soybean_crop"}},
      meal: {
        sequence: [
          {"decrement_stack":{}},
          {"run_command":{"command":["particle minecraft:crop_growth_emitter ~~~"]}},
          {"trigger":{"event":"grow_stage"}}
        ]
      }
    }
  },
  spark_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"spark_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,16,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#1A7A3E",
      light_dampening: 0,
      loot: "loot_tables/blocks/spark_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  spell_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"spell_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-4.5,0,-4.5],"size":[9,15,9]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#b18847",
      light_dampening: 0,
      loot: "loot_tables/blocks/spell_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","sand","gravel"]}]}
    }
  },
  star_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"star_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,14,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#fdde33",
      light_dampening: 0,
      loot: "loot_tables/blocks/star_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["stone","snow","minecraft:grass","dirt","gravel"]}]}
    }
  },
  steel_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#565656",
      loot: "loot_tables/blocks/steel_block.json",
      tags: {"tags":["metal"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"steel_block","render_method":"alpha_test"}}
    }
  },
  stick_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"stick_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-3.5,0,-3.5],"size":[7,16,7]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#dae0ea",
      light_dampening: 0,
      loot: "loot_tables/blocks/stick_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt"]}]}
    }
  },
  stone_heap: {
    base: {
      breathability: "air",
      material_instances: {"*":{"texture":"small_stone","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      selection_box: {"origin":[-7,0,-7],"size":[13,2,13]},
      collision_box: {"origin":[-6,0,-6],"size":[13,2,13]},
      placement_filter: {"conditions":[{"allowed_faces":["up"]}]},
      geometry: "geometry.stone_heap",
      map_color: "#A36FD5",
      loot: "loot_tables/blocks/stone_heap.json",
      light_emission: 0,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      tags: {"tags":["stone"]}
    }
  },
  stone_road: {
    base: {
      breathability: "air",
      material_instances: {"*":{"texture":"small_stone","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      selection_box: {"origin":[-8,0,-8],"size":[16,2,16]},
      collision_box: {"origin":[-8,0,-8],"size":[16,2,16]},
      placement_filter: {"conditions":[{"allowed_faces":["up"]}]},
      geometry: "geometry.stone_road",
      map_color: "#A36FD5",
      loot: "loot_tables/blocks/stone_heap.json",
      light_emission: 0,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      tags: {"tags":["stone"]}
    }
  },
  stream_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.2},
      destructible_by_explosion: {"explosion_resistance":8},
      map_color: "#747474",
      loot: "loot_tables/blocks/stream_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"stream_ore","render_method":"alpha_test"}}
    }
  },
  summoner: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1},
      destructible_by_explosion: {"explosion_resistance":5},
      on_interact: {"event":"summon"},
      map_color: "#79553A",
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"summoner","render_method":"alpha_test"}}
    },
    events: {
      summon: {
        sequence: [
          {
            condition: "query.get_equipped_item_name('main_hand') == 'magic_chest_debris'",
            sequence: [{"run_command":{"command":["playsound conduit.activate @a ~~~","summon dec:chester ~~1~"],"target":"self"}}]
          },
          {
            condition: "query.get_equipped_item_name('main_hand') == 'radiate_crystal'",
            sequence: [
              {
                run_command: {
                  command: [
                    "playsound conduit.activate @a ~~~",
                    "summon dec:radiate_crystal ~~1~",
                    "tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:summon_radiate_crystal.name\" } ] }"
                  ],
                  target: "self"
                }
              }
            ]
          }
        ]
      }
    }
  },
  sunny_summoner: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#ECECEC",
      loot: "loot_tables/blocks/sunny_summoner.json",
      on_interact: {"event":"activate","condition":"query.get_equipped_item_name('main_hand') == 'pulse_stone'"},
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: {"texture":"sunny_summoner"},
        up: {"texture":"weather_console_up"},
        down: {"texture":"weather_console_down"}
      }
    },
    events: {"activate":{"run_command":{"command":["weather clear"]},"decrement_stack":{}}}
  },
  sweet_berries_block: {
    base: {
      material_instances: {"*":{"texture":"sweet_berries_block","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.3},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#184123",
      loot: "loot_tables/blocks/sweet_berries_block.json",
      geometry: "minecraft:geometry.full_block"
    }
  },
  thin_rope_block: {
    base: {
      loot: "loot_tables/empty.json",
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 7,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.01},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#662D11",
      flammable: {"catch_chance_modifier":500,"destroy_chance_modifier":20},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"thin_rope_block","render_method":"alpha_test"}}
    }
  },
  thyme_crop: {
    base: {
      material_instances: {"*":{"texture":"thyme_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,15,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#9CDB43",
      light_dampening: 0,
      loot: "loot_tables/blocks/thyme_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","podzol"]}]}
    }
  },
  trellis: {
    states: {
      "dec:is_bottom": [true,false],
      "dec:is_top": [true,false],
      "dec:may_wither": [true,false],
      "dec:crop_type": ["empty","wither","grape"],
      "dec:growth_stage": [0,1,2,3,4]
    },
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      breathability: "air",
      collision_box: true,
      material_instances: {"*":{"texture":"empty","render_method":"alpha_test"}},
      geometry: "geometry.trellis.bottom",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["farmland","dec:trellis"]}]},
      map_color: "#A36FD5",
      loot: "loot_tables/blocks/trellis.json",
      light_emission: 0,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.7},
      tags: {"tags":["wood"]}
    },
    variants: [
      {
        if: "query.block_state('dec:is_bottom')",
        set: {
          material_instances: {
            trellis_bottom: {"texture":"trellis","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          },
          collision_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          geometry: "geometry.trellis.bottom"
        }
      },
      {
        if: "!query.block_state('dec:is_bottom')",
        set: {
          material_instances: {
            trellis_bottom: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          },
          collision_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          selection_box: {"origin":[-6,0,-6],"size":[12,16,12]},
          geometry: "geometry.trellis"
        }
      },
      {
        if: "query.block_state('dec:is_top')",
        set: {
          material_instances: {
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            trellis_top: {"texture":"trellis","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "!query.block_state('dec:is_top')",
        set: {
          material_instances: {
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            trellis_top: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'empty' && query.block_state('dec:is_bottom')",
        set: {
          material_instances: {
            crop: {"texture":"empty","render_method":"alpha_test"},
            crop_top: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          },
          on_interact: {"event":"plant"}
        }
      },
      {"if":"query.block_state('dec:crop_type') != 'empty'","set":{"on_interact":{"event":"interact"}}},
      {
        if: "query.block_state('dec:crop_type') != 'empty' && query.block_state('dec:crop_type') != 'wither'",
        set: {"on_interact":{"event":"interact"},"random_ticking":{"on_tick":{"event":"grow"}}}
      },
      {
        if: "query.block_state('dec:crop_type') == 'wither' && query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"trellis_crop_wither","render_method":"alpha_test"},
            crop_top: {"texture":"trellis_crop_wither","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'wither' && !query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"trellis_crop_wither","render_method":"alpha_test"},
            crop_top: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 0 && query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_0","render_method":"alpha_test"},
            crop_top: {"texture":"grape_crop_0","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 0 && !query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_0","render_method":"alpha_test"},
            crop_top: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 1 && query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_1","render_method":"alpha_test"},
            crop_top: {"texture":"grape_crop_1","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 1 && !query.block_state('dec:is_top')",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_1","render_method":"alpha_test"},
            crop_top: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      }
    ],
    events: {
      interact: {
        sequence: [
          {
            condition: "query.get_equipped_item_name('main_hand') == 'shears'",
            sequence: [
              {
                decrement_stack: {},
                run_command: {"command":["playsound mob.sheep.shear @a ~~~","scriptevent dec:trellis wither"]},
                set_block_state: {"dec:crop_type":"'empty'"}
              }
            ]
          },
          {
            condition: "query.get_equipped_item_name('main_hand') == 'bone_meal'",
            sequence: [
              {
                decrement_stack: {},
                run_command: {"command":["particle minecraft:crop_growth_emitter ~~~"]},
                trigger: {"event":"grow"}
              }
            ]
          }
        ]
      },
      plant: {
        sequence: [
          {
            condition: "query.get_equipped_item_name('main_hand') == 'apple'",
            sequence: [{"decrement_stack":{},"set_block_state":{"dec:crop_type":"'grape'","dec:may_wither":false,"dec:growth_stage":0}}]
          }
        ]
      },
      grow: {
        sequence: [
          {
            condition: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') < 1",
            sequence: [
              {
                condition: "!query.block_state('dec:may_wither')",
                sequence: [{"set_block_state":{"dec:growth_stage":"query.block_state('dec:growth_stage') + 1"}}]
              },
              {
                condition: "query.block_state('dec:may_wither')",
                sequence: [
                  {
                    set_block_state: {"dec:crop_type":"'wither'","dec:growth_stage":0},
                    run_command: {"command":["scriptevent dec:trellis wither_spread"]}
                  }
                ]
              }
            ]
          },
          {
            condition: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 1",
            sequence: [
              {
                condition: "query.block_state('dec:may_wither')",
                sequence: [
                  {
                    set_block_state: {"dec:crop_type":"'wither'","dec:growth_stage":0},
                    run_command: {"command":["scriptevent dec:trellis wither_spread"]}
                  }
                ]
              },
              {
                condition: "!query.block_state('dec:may_wither')",
                sequence: [{"run_command":{"command":["scriptevent dec:trellis grow_spread"]}}]
              }
            ]
          }
        ]
      }
    }
  },
  trellis_cover: {
    states: {"dec:may_wither":[true,false],"dec:crop_type":["empty","wither","grape"],"dec:growth_stage":[0,1,2,3,4]},
    base: {
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      material_instances: {
        trellis: {"texture":"trellis","render_method":"alpha_test"},
        "*": {"texture":"trellis","render_method":"alpha_test"}
      },
      geometry: "geometry.trellis_cover",
      breathability: "air",
      selection_box: {"origin":[-8,13,-8],"size":[16,3,16]},
      collision_box: {"origin":[-8,13,-8],"size":[16,3,16]},
      placement_filter: {"conditions":[{"allowed_faces":["side"],"block_filter":["dec:trellis"]}]},
      map_color: "#7A4F29",
      loot: "loot_tables/blocks/trellis_cover.json",
      light_emission: 0,
      light_dampening: 0,
      destructible_by_mining: {"seconds_to_destroy":0.7},
      tags: {"tags":["wood"]}
    },
    variants: [
      {
        if: "query.block_state('dec:crop_type') == 'empty'",
        set: {
          material_instances: {
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            crop: {"texture":"empty","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') != 'empty'",
        set: {
          on_interact: {"event":"interact"},
          material_instances: {
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') != 'empty' && query.block_state('dec:crop_type') != 'wither'",
        set: {"on_interact":{"event":"interact"},"random_ticking":{"on_tick":{"event":"grow"}}}
      },
      {
        if: "query.block_state('dec:crop_type') == 'wither'",
        set: {
          material_instances: {
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            crop: {"texture":"trellis_crop_wither","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 0",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_0","render_method":"alpha_test"},
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      },
      {
        if: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 1",
        set: {
          material_instances: {
            crop: {"texture":"grape_crop_1","render_method":"alpha_test"},
            trellis: {"texture":"trellis","render_method":"alpha_test"},
            "*": {"texture":"empty","render_method":"alpha_test"}
          }
        }
      }
    ],
    events: {
      interact: {
        sequence: [
          {
            condition: "query.get_equipped_item_name('main_hand') == 'shears'",
            sequence: [{"decrement_stack":{},"set_block_state":{"dec:crop_type":"'empty'"}}]
          },
          {
            condition: "query.get_equipped_item_name('main_hand') == 'bone_meal'",
            sequence: [
              {
                decrement_stack: {},
                run_command: {"command":["particle minecraft:crop_growth_emitter ~~~"]},
                trigger: {"event":"grow"}
              }
            ]
          }
        ]
      },
      grow: {
        sequence: [
          {
            condition: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') < 1",
            sequence: [
              {
                condition: "!query.block_state('dec:may_wither')",
                sequence: [{"set_block_state":{"dec:growth_stage":"query.block_state('dec:growth_stage') + 1"}}]
              },
              {
                condition: "query.block_state('dec:may_wither')",
                sequence: [{"set_block_state":{"dec:crop_type":"'wither'","dec:growth_stage":0}}]
              }
            ]
          },
          {
            condition: "query.block_state('dec:crop_type') == 'grape' && query.block_state('dec:growth_stage') == 1",
            sequence: [
              {
                condition: "query.block_state('dec:may_wither')",
                sequence: [{"set_block_state":{"dec:crop_type":"'wither'","dec:growth_stage":0}}]
              }
            ]
          }
        ]
      }
    }
  },
  uranium_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":3.5},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#005900",
      loot: "loot_tables/blocks/uranium_block.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"uranium_block","render_method":"alpha_test"}}
    }
  },
  uranium_ore: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":1.6},
      destructible_by_explosion: {"explosion_resistance":10},
      map_color: "#747474",
      loot: "loot_tables/blocks/uranium_ore.json",
      tags: {"tags":["stone"]},
      geometry: "minecraft:geometry.full_block",
      material_instances: {"*":{"texture":"uranium_ore","render_method":"alpha_test"}}
    }
  },
  white_flower_block: {
    base: {
      redstone_conductivity: {"allows_wire_to_step_down":true,"redstone_conductor":true},
      material_instances: {"*":{"texture":"white_flower_block","render_method":"alpha_test"}},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#9BBDBD",
      geometry: "minecraft:geometry.full_block"
    }
  },
  wither_cone_crop: {
    base: {
      material_instances: {"*":{"texture":"wither_cone_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,12,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#6a393d",
      light_dampening: 0,
      loot: "loot_tables/blocks/wither_cone_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","sand","gravel"]}]}
    }
  },
  yellow_butterfly_flower_crop: {
    base: {
      material_instances: {"*":{"texture":"yellow_butterfly_flower_crop","render_method":"alpha_test"}},
      movable: {"movement_type":"popped"},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      geometry: "geometry.crop.sparse.on_dirt",
      collision_box: false,
      selection_box: {"origin":[-5,0,-5],"size":[10,13,10]},
      destructible_by_mining: {"seconds_to_destroy":0.001},
      map_color: "#ca8416",
      light_dampening: 0,
      loot: "loot_tables/blocks/yellow_butterfly_flower_crop.json",
      placement_filter: {"conditions":[{"allowed_faces":["up"],"block_filter":["minecraft:grass","dirt","sand","gravel"]}]}
    }
  },
  yellow_flower_block: {
    base: {
      material_instances: {"*":{"texture":"yellow_flower_block","render_method":"alpha_test"}},
      redstone_conductivity: {"allows_wire_to_step_down":false,"redstone_conductor":false},
      light_dampening: 15,
      light_emission: 0,
      destructible_by_mining: {"seconds_to_destroy":0.2},
      destructible_by_explosion: {"explosion_resistance":0},
      map_color: "#FED639",
      geometry: "minecraft:geometry.full_block"
    }
  }
};
