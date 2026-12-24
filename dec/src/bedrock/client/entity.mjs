/** 客户端 entity。资源标识、渲染参数与动画绑定。 */
export default {
  "entity/abyssal_controller.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:abyssal_controller",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/abyssal_controller"},
      geometry: {"default":"geometry.abyssal_controller"},
      scripts: {"animate":["look_at_target","spawn","float"]},
      animations: {
        look_at_target: "animation.common.look_at_target",
        float: "animation.abyssal_controller.float",
        spawn: "animation.abyssal_controller.spawn"
      },
      render_controllers: ["controller.render.drowned"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#27247F","overlay_color":"#1414B7"}
    },
    body: {}
  },
  "entity/abyssal_shadow.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:abyssal_shadow",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/abyssal_shadow"},
      scripts: {"scale":"1"},
      geometry: {"default":"geometry.head"},
      render_controllers: ["controller.render.drowned"]
    },
    body: {}
  },
  "entity/amethyst_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:amethyst_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/amethyst_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/amethyst_energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:amethyst_energy_ball",
    settings: {
      textures: {"default":"textures/entity/amethyst_energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:amethyst_energy_ball_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/amethyst_energy_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:amethyst_energy_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:amethyst_energy_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/angry_chicken.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:angry_chicken",
    settings: {
      materials: {"default":"chicken","legs":"chicken_legs"},
      textures: {"default":"textures/entity/angry_chicken"},
      geometry: {"default":"geometry.chicken"},
      animations: {
        move: "animation.chicken.move",
        general: "animation.chicken.general.v1.0",
        look_at_target: "animation.common.look_at_target",
        baby_transform: "animation.chicken.baby_transform"
      },
      scripts: {"animate":["general",{"move":"query.modified_move_speed"},"look_at_target",{"baby_transform":"query.is_baby"}]},
      render_controllers: ["controller.render.chicken"]
    },
    body: {}
  },
  "entity/archer.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:archer",
    settings: {
      materials: {"default":"pillager"},
      textures: {"default":"textures/entity/archer"},
      geometry: {"default":"geometry.pillager"},
      spawn_egg: {"base_color":"#7A694E","overlay_color":"#6B775E"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["pillager_root_controller"]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose",
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        "attack.rotations": "animation.humanoid.attack.rotations",
        bob: "animation.humanoid.bob",
        crossbow_hold: "animation.pillager.crossbow.hold",
        crossbow_charge: "animation.pillager.crossbow.charge",
        celebrating: "animation.humanoid.celebrating",
        controller_humanoid_base_pose: "controller.animation.humanoid.base_pose",
        controller_look_at_target: "controller.animation.humanoid.look_at_target",
        controller_move: "controller.animation.humanoid.move",
        controller_riding: "controller.animation.humanoid.riding",
        controller_attack: "controller.animation.humanoid.attack",
        controller_bob: "controller.animation.humanoid.bob",
        controller_pillager_attack: "controller.animation.pillager.attack",
        pillager_root_controller: "controller.animation.pillager.root"
      },
      render_controllers: ["controller.render.pillager"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ash_blaze.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_blaze",
    settings: {
      materials: {"body":"blaze_head","head":"blaze_body"},
      textures: {"default":"textures/entity/ash_blaze"},
      geometry: {"default":"geometry.blaze"},
      animations: {"look_at_target":"animation.common.look_at_target","move":"animation.blaze.move"},
      particle_effects: {"charged_flames":"minecraft:rain_splash_particle"},
      animation_controllers: [{"move":"controller.animation.blaze.move"},{"flame":"controller.animation.blaze.flame"}],
      render_controllers: ["controller.render.blaze"],
      spawn_egg: {"base_color":"#685753","overlay_color":"#442720"}
    },
    body: {}
  },
  "entity/ash_bomb.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_bomb",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ash_bomb"},
      scripts: {"scale":"0.5"},
      geometry: {"default":"geometry.half_block"},
      render_controllers: ["controller.render.tnt"]
    },
    body: {}
  },
  "entity/ash_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_energy",
    settings: {
      textures: {"default":"textures/entity/ash_energy"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:ash_energy_wake_particle"},
      scripts: {"scale":"0.3","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/ash_horse.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_horse",
    settings: {
      materials: {"default":"spider"},
      textures: {"default":"textures/entity/ash_horse"},
      geometry: {"default":"geometry.ash_horse"},
      scripts: {
        scale: "1.3",
        animate: [{"walk":"query.modified_move_speed * 2"},{"summon":"query.is_casting"},"look_at_target","stay"]
      },
      animations: {
        look_at_target: "animation.common.look_at_target",
        summon: "animation.ash_horse.summon",
        walk: "animation.ash_horse.walk",
        stay: "animation.ash_horse.stay"
      },
      render_controllers: ["controller.render.leaves_golem"]
    },
    body: {}
  },
  "entity/ash_horse_head.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_horse_head",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ash_horse"},
      geometry: {"default":"geometry.ash_horse_head"},
      scripts: {"animate":["swing"]},
      animations: {"swing":"animation.ash_horse_head.swing"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ash_knight.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_knight",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/ash_knight"},
      geometry: {"default":"geometry.ash_knight"},
      scripts: {
        animate: [
          {"walk":"query.modified_move_speed * 2"},
          {"attack":"variable.attack_animation_tick"},
          {"summon":"query.is_casting"},
          {"riding.arms":"query.is_riding"},
          {"riding.legs":"query.is_riding"},
          "look_at_target"
        ]
      },
      animations: {
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        summon: "animation.ash_knight.summon",
        look_at_target: "animation.common.look_at_target",
        walk: "animation.ash_knight.walk",
        attack: "animation.ash_knight.attack"
      },
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#560100","overlay_color":"#914811"}
    },
    body: {}
  },
  "entity/ash_knight_head.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_knight_head",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ash_knight"},
      geometry: {"default":"geometry.ash_knight_head"},
      scripts: {"animate":["swing"]},
      animations: {"swing":"animation.ash_knight_head.swing"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ash_pufferfish.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_pufferfish",
    settings: {
      materials: {"default":"pufferfish"},
      textures: {"default":"textures/entity/fish/ash_pufferfish"},
      geometry: {"default":"geometry.pufferfish.small","mid":"geometry.pufferfish.mid","large":"geometry.pufferfish.large"},
      scripts: {
        pre_animation: [
          "variable.ZRot = !query.is_in_water ? Math.cos(query.time_stamp * 14.32) * 90 : 0.0;",
          "variable.AnimationAmountBlend = Math.lerp(variable.AnimationAmountPrev, variable.AnimationAmount, query.frame_alpha);"
        ],
        animate: ["general"]
      },
      animations: {
        flop: "animation.pufferfish.flop",
        swim: "animation.pufferfish.swim",
        general: "controller.animation.fish.general"
      },
      render_controllers: [
        {"controller.render.pufferfish.small":"query.variant == 0"},
        {"controller.render.pufferfish.medium":"query.variant == 1"},
        {"controller.render.pufferfish.large":"query.variant == 2"}
      ],
      spawn_egg: {"base_color":"#9B968C","overlay_color":"#DED1BC"}
    },
    body: {}
  },
  "entity/ash_sword.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_sword",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/items/dust_destroyer"},
      geometry: {"default":"geometry.ash_sword"},
      scripts: {"animate":["swing"]},
      animations: {"swing":"animation.ash_sword.swing"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ash_sword_phantom.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ash_sword_phantom",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/ash_sword_phantom"},
      geometry: {"default":"geometry.ash_sword"},
      scripts: {"animate":["swing"]},
      animations: {"swing":"animation.ash_sword.swing"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/baby_ender_dragon.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:baby_ender_dragon",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/baby_ender_dragon"},
      geometry: {"default":"geometry.dragon_small"},
      scripts: {"scale":"2","animate":["fly"]},
      animations: {"fly":"animation.dragon_small.fly"},
      render_controllers: ["controller.render.star"],
      spawn_egg: {"base_color":"#0F0F0F","overlay_color":"#1C1C1C"}
    },
    body: {}
  },
  "entity/bamboo_yataghan.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:bamboo_yataghan",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/bamboo_yataghan"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/bat_charger.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bat_charger",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/bat_charger"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.56"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"]
    },
    body: {}
  },
  "entity/blackstone_thorn.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:blackstone_thorn",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/blocks/blackstone"},
      geometry: {"default":"geometry.ice_thorn"},
      render_controllers: ["controller.render.ice_thorn"],
      scripts: {"animate":["spawn"]},
      animations: {"spawn":"animation.ice_thorn.spawn","defualt":"animation.ice_thorn.defualt"}
    },
    body: {}
  },
  "entity/blaze.v1.0.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "minecraft:blaze",
    settings: {
      materials: {"body":"blaze_head","head":"blaze_body"},
      textures: {"default":"textures/entity/blaze"},
      geometry: {"default":"geometry.blaze"},
      animations: {
        look_at_target: "animation.common.look_at_target",
        humanoid_big_head: "animation.humanoid.big_head",
        move: "animation.blaze.move"
      },
      particle_effects: {"charged_flames":"minecraft:mobflame_emitter"},
      animation_controllers: [
        {"move":"controller.animation.blaze.move"},
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"flame":"controller.animation.blaze.flame"}
      ],
      render_controllers: ["controller.render.blaze"],
      spawn_egg: {"texture":"spawn_egg","texture_index":21}
    },
    body: {}
  },
  "entity/blizzard_by_laser.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:blizzard_by_laser",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:blizzard_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/blizzard_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:blizzard_energy",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:blizzard_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/blood_zombie.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:blood_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/blood_zombie"},
      spawn_egg: {"base_color":"#580001","overlay_color":"#a0181e"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ],
        animate: ["move_ac","attack","base_pose","look_at_target"]
      },
      geometry: {"default":"geometry.zombie.husk"},
      animations: {
        move_ac: "controller.animation.humanoid.move",
        move: "animation.humanoid.move.v1.0",
        attack: "controller.animation.humanoid.attack",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        base_pose: "animation.blood_zombie.base_pose",
        look_at_target: "animation.common.look_at_target"
      },
      render_controllers: ["controller.render.husk"]
    },
    body: {}
  },
  "entity/bomber.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:bomber",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/bomber"},
      geometry: {"default":"geometry.zombie.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        scale: "1",
        animate: ["look_at_target",{"attack":"query.has_target"},{"walk":"query.modified_move_speed"}]
      },
      animations: {
        look_at_target: "animation.common.look_at_target",
        walk: "animation.humanoid.move",
        attack: "animation.bomber.attack"
      },
      render_controllers: ["controller.render.star"],
      spawn_egg: {"base_color":"#723232","overlay_color":"#CA4E06"}
    },
    body: {}
  },
  "entity/brown_bear.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:brown_bear",
    settings: {
      materials: {"default":"polar_bear"},
      textures: {"default":"textures/entity/brown_bear/brown_bear","saddled":"textures/entity/brown_bear/brown_bear_saddle"},
      geometry: {"default":"geometry.polarbear"},
      animations: {
        walk: "animation.quadruped.walk",
        move: "animation.polarbear.move",
        look_at_target: "animation.common.look_at_target",
        baby_transform: "animation.polarbear.baby_transform"
      },
      scripts: {"scale":"1.2"},
      animation_controllers: [{"move":"controller.animation.polarbear.move"},{"baby":"controller.animation.polarbear.baby"}],
      render_controllers: ["controller.render.brown_bear"],
      spawn_egg: {"base_color":"#7A4C24","overlay_color":"#513218"}
    },
    body: {}
  },
  "entity/bullet_by_catapult_explode.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_catapult_explode",
    settings: {
      textures: {"default":"textures/entity/bullet_by_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_catapult_normal.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_catapult_normal",
    settings: {
      textures: {"default":"textures/entity/bullet_by_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_echo_of_deep.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_echo_of_deep",
    settings: {
      textures: {"default":"textures/entity/bullet_by_echo_of_deep"},
      geometry: {"default":"geometry.bullet"},
      particle_effects: {"wake":"dec:deep_wake_particle"},
      scripts: {"scale":"1","animate":["wake"]},
      animations: {"wake":"animation.bullet.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_everlasting_winter_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_everlasting_winter_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_everlasting_winter_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_flintlock_pro.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_flintlock_pro",
    settings: {
      textures: {"default":"textures/entity/bullet_by_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_ghost_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_ghost_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_ghost_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"slime_outer"}
    },
    body: {}
  },
  "entity/bullet_by_lava_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_lava_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_lava_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"spider"}
    },
    body: {}
  },
  "entity/bullet_by_short_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_short_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/bullet_by_star_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_star_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_star_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"spider"}
    },
    body: {}
  },
  "entity/bullet_by_storm_flintlock.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:bullet_by_storm_flintlock",
    settings: {
      textures: {"default":"textures/entity/bullet_by_storm_flintlock"},
      geometry: {"default":"geometry.bullet"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/carnager.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:carnager",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/carnager"},
      geometry: {"default":"geometry.vindicator.v1.8"},
      scripts: {"scale":"0.9375"},
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.vindicator.attack",
        vindicator_walk: "animation.vindicator.walk"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"vindicator_base":"controller.animation.vindicator.base.v1.0"}
      ],
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#353F34","overlay_color":"#0A110A"}
    },
    body: {}
  },
  "entity/chest_monster.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:chest_monster",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/chest_monster"},
      geometry: {"default":"geometry.chester"},
      animations: {"walk":"animation.chester.move"},
      scripts: {"scale":"1.8","animate":[{"walk":"query.modified_move_speed"}]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false,
      spawn_egg: {"base_color":"#7F541C","overlay_color":"#1E1B15"}
    },
    body: {}
  },
  "entity/chester.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:chester",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/chester"},
      geometry: {"default":"geometry.chester"},
      animations: {"walk":"animation.chester.move"},
      scripts: {"animate":[{"walk":"query.modified_move_speed"}]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false,
      spawn_egg: {"base_color":"#A26B23","overlay_color":"#373127"}
    },
    body: {}
  },
  "entity/clam.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:clam",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/clam"},
      geometry: {"default":"geometry.clam"},
      scripts: {"scale":"0.5"},
      render_controllers: ["controller.render.clam"],
      spawn_egg: {"base_color":"#FFE1D6","overlay_color":"#FFE6B7"}
    },
    body: {}
  },
  "entity/concentrated_ice.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:concentrated_ice",
    settings: {
      textures: {"default":"textures/entity/concentrated_ice"},
      geometry: {"default":"geometry.spots"},
      materials: {"default":"slime_outer"},
      scripts: {"animate":["spinning"]},
      animations: {"spinning":"animation.spots.spinning"},
      render_controllers: ["controller.render.spots"]
    },
    body: {}
  },
  "entity/concentrated_ice_big.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:concentrated_ice_big",
    settings: {
      textures: {"default":"textures/entity/concentrated_ice"},
      geometry: {"default":"geometry.spots"},
      materials: {"default":"slime_outer"},
      scripts: {"scale":"2","animate":["spinning"]},
      animations: {"spinning":"animation.spots.spinning"},
      render_controllers: ["controller.render.spots"]
    },
    body: {}
  },
  "entity/concentrated_soul_bullet.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:concentrated_soul_bullet",
    settings: {
      textures: {"default":"textures/entity/concentrated_soul_bullet"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:concentrated_soul_bullet_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/copper_dart.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:copper_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/copper_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/coral_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:coral_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/coral_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/crab.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:crab",
    settings: {
      materials: {"default":"pig"},
      textures: {"default":"textures/entity/crab"},
      geometry: {"default":"geometry.crab"},
      scripts: {"scale":"0.1","animate":["default"]},
      animations: {"default":"controller.animation.crab.default","move":"animation.crab.move"},
      render_controllers: ["controller.render.spots"],
      spawn_egg: {"base_color":"#6B6B6B","overlay_color":"#515151"}
    },
    body: {}
  },
  "entity/crimson_slime.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:crimson_slime",
    settings: {
      materials: {"default":"slime","outer":"slime_outer"},
      textures: {"default":"textures/entity/crimson_slime"},
      geometry: {"default":"geometry.slime","armor":"geometry.slime.armor"},
      scripts: {
        pre_animation: [
          "variable.squish_factor = (query.previous_squish_value + (query.current_squish_value - query.previous_squish_value) * query.frame_alpha);",
          "variable.bounce = 1 / ((variable.squish_factor / (query.variant * 0.5 + 1)) + 1);",
          "variable.horizontal_scale_amount = variable.bounce * query.variant;",
          "variable.vertical_scale_amount = (1 / variable.bounce) * query.variant;"
        ],
        scaleX: "variable.horizontal_scale_amount",
        scaleY: "variable.vertical_scale_amount",
        scaleZ: "variable.horizontal_scale_amount"
      },
      render_controllers: ["controller.render.slime","controller.render.slime_armor"],
      spawn_egg: {"base_color":"#C36F6F","overlay_color":"#D59999"}
    },
    body: {}
  },
  "entity/dark_snow_man.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:dark_snow_man",
    settings: {
      materials: {"default":"snow_golem"},
      textures: {"default":"textures/entity/dark_snow_man"},
      geometry: {"default":"geometry.snowgolem"},
      animations: {
        move: "animation.snowgolem.move",
        arms: "animation.snowgolem.arms",
        look_at_target: "animation.common.look_at_target"
      },
      spawn_egg: {"base_color":"#EFEFEF","overlay_color":"#515151"},
      animation_controllers: [{"move":"controller.animation.snowgolem.move"}],
      render_controllers: ["controller.render.dark_snow_man"]
    },
    body: {}
  },
  "entity/dark_werewolf.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:dark_werewolf",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/dark_werewolf"},
      geometry: {"default":"geometry.werewolf"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.werewolf.base_pose",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.werewolf.move",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.werewolf.base_pose",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.werewolf.attack",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.werewolf.attack0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"swimming":"controller.animation.humanoid.swimming"}
      ],
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#28293D","overlay_color":"#AD0000"}
    },
    body: {}
  },
  "entity/deep_cloud.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:deep_cloud",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:deep_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/deep_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:deep_energy",
    settings: {
      textures: {"default":"textures/entity/deep_energy"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:deep_energy_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/diamond_dart.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:diamond_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/diamond_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/doctor.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:doctor",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"villager"},
      textures: {"default":"textures/entity/doctor"},
      geometry: {"default":"geometry.villager.v1.8"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.villager.general",
        look_at_target: "animation.common.look_at_target",
        move: "animation.villager.move",
        baby_transform: "animation.villager.baby_transform"
      },
      animation_controllers: [
        {"general":"controller.animation.villager.general"},
        {"move":"controller.animation.villager.move"},
        {"baby":"controller.animation.villager.baby"}
      ],
      render_controllers: ["controller.render.default"],
      spawn_egg: {"base_color":"#573A27","overlay_color":"#548461"}
    },
    body: {}
  },
  "entity/dragon_fireball_by_player.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:dragon_fireball_by_player",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/dragon_fireball_by_player"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/dragon_head.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:dragon_head",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/baby_ender_dragon"},
      geometry: {"default":"geometry.dragon_small_head"},
      scripts: {"scale":"2"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/elf_of_ash.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:elf_of_ash",
    settings: {
      materials: {"default":"vex"},
      textures: {"default":"textures/entity/elf_of_ash"},
      geometry: {"default":"geometry.vex"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.attackbodyroty = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;"
        ],
        scale: "0.4"
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.vex.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        vex_move: "animation.vex.move"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"vex_move":"controller.animation.vex.move"}
      ],
      render_controllers: ["controller.render.elf_of_ash"],
      spawn_egg: {"base_color":"#6B030B","overlay_color":"#A50412"}
    },
    body: {}
  },
  "entity/elf_of_chaos.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:elf_of_chaos",
    settings: {
      materials: {"default":"iron_golem"},
      spawn_egg: {"base_color":"#681A2B","overlay_color":"#915F34"},
      textures: {"default":"textures/entity/elf_of_chaos"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/elf_of_deep.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:elf_of_deep",
    settings: {
      materials: {"default":"vex"},
      textures: {"default":"textures/entity/elf_of_deep","charging":"textures/entity/elf_of_deep"},
      geometry: {"default":"geometry.vex"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.attackbodyroty = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;"
        ],
        scale: "0.4"
      },
      spawn_egg: {"base_color":"#8A9CAA","overlay_color":"#768B9E"},
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.vex.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        vex_move: "animation.vex.move"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"vex_move":"controller.animation.vex.move"}
      ],
      render_controllers: ["controller.render.elf_of_deep"]
    },
    body: {}
  },
  "entity/elf_of_dust.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:elf_of_dust",
    settings: {
      materials: {"default":"vex"},
      textures: {"default":"textures/entity/elf_of_dust"},
      geometry: {"default":"geometry.vex"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.attackbodyroty = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;"
        ],
        scale: "0.4"
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.vex.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        vex_move: "animation.vex.move"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"vex_move":"controller.animation.vex.move"}
      ],
      render_controllers: ["controller.render.elf_of_dust"]
    },
    body: {}
  },
  "entity/elf_of_leaves.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:elf_of_leaves",
    settings: {
      materials: {"default":"spider"},
      textures: {"default":"textures/entity/elf_of_leaves"},
      geometry: {"default":"geometry.vex"},
      spawn_egg: {"base_color":"#B3FFA5","overlay_color":"#67CC55"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.attackbodyroty = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;"
        ],
        scale: "0.4"
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.vex.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        vex_move: "animation.vex.move"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"vex_move":"controller.animation.vex.move"}
      ],
      render_controllers: ["controller.render.elf_of_leaves"]
    },
    body: {}
  },
  "entity/emerald_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:emerald_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/emerald_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/enchant_armor.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_armor",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/enchant_armor"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#F2E1EC","overlay_color":"#D7AEF2"}
    },
    body: {}
  },
  "entity/enchant_armor_by_boss.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_armor_by_boss",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/enchant_armor"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/enchant_diamond_armor.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_diamond_armor",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/enchant_armor"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#BDE7EF","overlay_color":"#A0C1EF"}
    },
    body: {}
  },
  "entity/enchant_illager.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_illager",
    settings: {
      materials: {"default":"evoker"},
      textures: {"default":"textures/entity/illager/enchant_illager"},
      geometry: {"default":"geometry.evoker"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"dec:enchant_spurt_particle"},
      render_controllers: ["controller.render.evoker"],
      spawn_egg: {"base_color":"#46404C","overlay_color":"#786E82"}
    },
    body: {}
  },
  "entity/enchant_illager_1.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_illager_1",
    settings: {
      materials: {"default":"evoker"},
      textures: {"default":"textures/entity/illager/enchant_illager"},
      geometry: {"default":"geometry.evoker"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"dec:enchant_spurt_particle"},
      render_controllers: ["controller.render.evoker"]
    },
    body: {}
  },
  "entity/enchant_illager_2.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:enchant_illager_2",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/enchant_illager_2"},
      geometry: {"default":"geometry.vindicator.v1.8"},
      scripts: {"scale":"0.9375","animate":["controller_look_at_target","controller_vindicator_base","controller_riding"]},
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        "riding.arms": "animation.vindicator.riding.arms",
        "riding.legs": "animation.vindicator.riding.legs",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.vindicator.attack",
        vindicator_walk: "animation.vindicator.walk",
        celebrating: "animation.humanoid.celebrating",
        controller_look_at_target: "controller.animation.humanoid.look_at_target",
        controller_vindicator_base: "controller.animation.vindicator.base",
        controller_riding: "controller.animation.humanoid.riding"
      },
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/end_stone_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:end_stone_golem",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/end_stone_golem"},
      spawn_egg: {"base_color":"#D8D7A6","overlay_color":"#FFFDC4"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/ender_breath.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_breath",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {
        flying: "animation.actor.billboard",
        ender_snake_base_pose_controller: "controller.animation.ender_snake.base_pose"
      },
      particle_effects: {"snake_body":"dec:ender_breath_fireball_particle"},
      scripts: {"animate":["flying","ender_snake_base_pose_controller"]}
    },
    body: {}
  },
  "entity/ender_snail.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_snail",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/snail/ender_snail"},
      geometry: {"default":"geometry.snail"},
      render_controllers: ["controller.render.ender_snail"],
      scripts: {"scale":"2","animate":["root","look"]},
      animations: {
        root: "controller.animation.snail.root",
        look: "controller.animation.snail.look",
        defualt: "animation.snail.defualt",
        look_at_target: "animation.common.look_at_target",
        move: "animation.snail.move",
        attack: "animation.snail.attack"
      },
      spawn_egg: {"base_color":"#9E729E","overlay_color":"#E6F0AD"}
    },
    body: {}
  },
  "entity/ender_snake.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_snake",
    settings: {
      materials: {"default":"drowned","glow":"drowned"},
      textures: {"default":"textures/entity/ender_snake","glow":"textures/entity/ender_snake"},
      geometry: {"default":"geometry.ender_snake"},
      scripts: {
        initialize: ["variable.runtimeid = 0;","variable.tailrotx = -5.0;","variable.wingrotz = 0.0;"],
        animate: ["ender_snake_base_pose_controller","ender_snake_move_controller","move","ender_snake_base_pose"]
      },
      animations: {
        ender_snake_base_pose: "animation.ender_snake.base_pose",
        ender_snake_base_pose_controller: "controller.animation.ender_snake.base_pose",
        ender_snake_move_controller: "controller.animation.ender_snake.move",
        move: "animation.ender_snake.move",
        angry: "animation.ender_snake.angry"
      },
      particle_effects: {"snake_body":"dec:ender_breath_particle"},
      render_controllers: ["controller.render.ender_snake","controller.render.ender_snake_glow"],
      spawn_egg: {"base_color":"#542A59","overlay_color":"#FF99ED"}
    },
    body: {}
  },
  "entity/ender_snake_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_snake_ball",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/ender_snake_ball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {
        flying: "animation.actor.billboard",
        ender_snake_base_pose_controller: "controller.animation.ender_snake.base_pose"
      },
      particle_effects: {"snake_body":"dec:ender_breath_fireball_particle"},
      scripts: {"animate":["flying","ender_snake_base_pose_controller"]}
    },
    body: {}
  },
  "entity/ender_witch.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_witch",
    settings: {
      materials: {"default":"witch"},
      textures: {"default":"textures/entity/ender_witch"},
      geometry: {"default":"geometry.villager.witch"},
      scripts: {"scale":"0.9375"},
      animations: {
        villager_general: "animation.villager.general.v1.0",
        look_at_target: "animation.common.look_at_target",
        move: "animation.villager.move",
        general: "animation.witch.general"
      },
      animation_controllers: [{"general":"controller.animation.witch.general"},{"move":"controller.animation.villager.move"}],
      render_controllers: ["controller.render.witch.v1.0"],
      spawn_egg: {"base_color":"#30042C","overlay_color":"#664362"}
    },
    body: {}
  },
  "entity/ender_witch_puppet.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ender_witch_puppet",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/ender_witch_puppet"},
      geometry: {"default":"geometry.villager.witch"},
      scripts: {"scale":"0.9375"},
      animations: {
        villager_general: "animation.villager.general.v1.0",
        look_at_target: "animation.common.look_at_target",
        move: "animation.villager.move",
        general: "animation.witch.general"
      },
      animation_controllers: [{"general":"controller.animation.witch.general"},{"move":"controller.animation.villager.move"}],
      render_controllers: ["controller.render.witch.v1.0"]
    },
    body: {}
  },
  "entity/enderman.v1.0.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "minecraft:enderman",
    settings: {
      materials: {"default":"enderman","invisible":"enderman_invisible"},
      textures: {"default":"textures/entity/enderman/enderman"},
      geometry: {"default":"geometry.enderman"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 28.65;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "attack.rotations": "animation.humanoid.attack.rotations",
        bob: "animation.humanoid.bob",
        base_pose: "animation.enderman.base_pose_v1.0",
        arms_legs: "animation.enderman.arms_legs",
        carrying: "animation.enderman.carrying",
        scary_face: "animation.enderman.scary_face_v1.0"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"move":"controller.animation.humanoid.move"},
        {"attack":"controller.animation.humanoid.attack"},
        {"bob":"controller.animation.humanoid.bob"},
        {"base_pose":"controller.animation.enderman.base_pose"},
        {"carrying":"controller.animation.enderman.carrying"},
        {"scary_face":"controller.animation.enderman.scary_face"}
      ],
      render_controllers: ["controller.render.enderman"],
      spawn_egg: {"texture":"spawn_egg","texture_index":7}
    },
    body: {}
  },
  "entity/energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:energy_ball",
    settings: {
      textures: {"default":"textures/entity/energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:energy_ball_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/energy_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:energy_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:energy_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/entity_soul.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:entity_soul",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/entity_soul"},
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.husk"],
      spawn_egg: {"base_color":"#D9D9D9","overlay_color":"#E6E6E6"}
    },
    body: {}
  },
  "entity/entity_soul_1.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:entity_soul_1",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/entity_soul"},
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.husk"]
    },
    body: {}
  },
  "entity/escaped_soul.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:escaped_soul",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/escaped_soul/escaped_soul_soul"},
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.husk"],
      spawn_egg: {"base_color":"#D9D9D9","overlay_color":"#E6E6E6"}
    },
    body: {}
  },
  "entity/escaped_soul_1.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:escaped_soul_1",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/escaped_soul/escaped_soul_entity",
        soul: "textures/entity/escaped_soul/escaped_soul_soul"
      },
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.escaped_soul"]
    },
    body: {}
  },
  "entity/escaped_soul_2.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:escaped_soul_2",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/escaped_soul/escaped_soul_entity",
        soul: "textures/entity/escaped_soul/escaped_soul_soul"
      },
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.escaped_soul"]
    },
    body: {}
  },
  "entity/escaped_soul_entity.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:escaped_soul_entity",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/escaped_soul/escaped_soul_entity",
        soul: "textures/entity/escaped_soul/escaped_soul_soul"
      },
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.escaped_soul"]
    },
    body: {}
  },
  "entity/everlasting_winter_crystal.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:everlasting_winter_crystal",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/everlasting_winter_crystal"},
      geometry: {"default":"geometry.radiate_crystal"},
      scripts: {"scale":"1","animate":["span","float"]},
      animations: {"span":"animation.radiate_crystal.span","float":"animation.radiate_crystal.float"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/everlasting_winter_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:everlasting_winter_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/everlasting_winter_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/everlasting_winter_ghast.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:everlasting_winter_ghast",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/everlasting_winter_ghast"},
      geometry: {"default":"geometry.everlasting_winter_ghast"},
      spawn_egg: {"base_color":"#AAFCFF","overlay_color":"#ADD2FF"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;"
        ]
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        brandish_spear: "animation.humanoid.brandish_spear",
        charging: "animation.humanoid.charging",
        "attack.rotations": "animation.humanoid.attack.rotations",
        sneaking: "animation.humanoid.sneaking",
        bob: "animation.humanoid.bob",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs",
        swimming: "animation.humanoid.swimming",
        use_item_progress: "animation.humanoid.use_item_progress"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/everlasting_winter_ghast_1.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:everlasting_winter_ghast_1",
    settings: {
      materials: {"default":"ghast"},
      textures: {
        default: "textures/entity/ghast/everlasting_winter_ghast_1",
        shooting: "textures/entity/ghast/everlasting_winter_ghast_1_shooting"
      },
      geometry: {"default":"geometry.ghast"},
      scripts: {"scale":"0.25"},
      animations: {"move":"animation.ghast.move","scale":"animation.ghast.scale"},
      animation_controllers: [{"move":"controller.animation.ghast.move"},{"scale":"controller.animation.ghast.scale"}],
      render_controllers: ["controller.render.ghast"]
    },
    body: {}
  },
  "entity/everlasting_winter_shadow.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:everlasting_winter_shadow",
    settings: {
      materials: {"default":"charged_creeper"},
      textures: {"default":"textures/entity/everlasting_winter_shadow"},
      geometry: {"default":"geometry.everlasting_winter_ghast"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;"
        ]
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        brandish_spear: "animation.humanoid.brandish_spear",
        charging: "animation.humanoid.charging",
        "attack.rotations": "animation.humanoid.attack.rotations",
        sneaking: "animation.humanoid.sneaking",
        bob: "animation.humanoid.bob",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs",
        swimming: "animation.humanoid.swimming",
        use_item_progress: "animation.humanoid.use_item_progress"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/evil_snow_man.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:evil_snow_man",
    settings: {
      materials: {"default":"snow_golem"},
      textures: {"default":"textures/entity/evil_snow_man"},
      geometry: {"default":"geometry.snowgolem"},
      animations: {
        move: "animation.snowgolem.move",
        arms: "animation.snowgolem.arms",
        look_at_target: "animation.common.look_at_target"
      },
      spawn_egg: {"base_color":"#EFEFEF","overlay_color":"#E25C2B"},
      animation_controllers: [{"move":"controller.animation.snowgolem.move"}],
      render_controllers: ["controller.render.evil_snow_man"]
    },
    body: {}
  },
  "entity/fake_fireball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:fake_fireball",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/fireball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/fire_storm.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:fire_storm",
    settings: {
      materials: {"body":"blaze_head","head":"blaze_body"},
      textures: {"default":"textures/entity/fire_storm"},
      geometry: {"default":"geometry.blaze"},
      animations: {"look_at_target":"animation.common.look_at_target","move":"animation.blaze.move"},
      particle_effects: {"charged_flames":"minecraft:mobflame_emitter"},
      scripts: {"scale":"0.5"},
      animation_controllers: [{"move":"controller.animation.blaze.move"},{"flame":"controller.animation.blaze.flame"}],
      render_controllers: ["controller.render.blaze"]
    },
    body: {}
  },
  "entity/firefly_bottle.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:firefly_bottle",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/firefly_bottle"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/flame_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:flame_ball",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:fire_spurt_small_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/friendly_little_soul.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:friendly_little_soul",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/little_soul"},
      geometry: {"default":"geometry.little_soul"},
      animations: {"float":"animation.soul.float"},
      scripts: {"animate":["float"]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false
    },
    body: {}
  },
  "entity/friendly_spider.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:friendly_spider",
    settings: {
      materials: {"default":"spider","invisible":"spider_invisible"},
      textures: {"default":"textures/entity/friendly_spider"},
      geometry: {"default":"geometry.spider"},
      scripts: {"scale":"0.5"},
      animations: {
        default_leg_pose: "animation.spider.default_leg_pose",
        look_at_target: "animation.spider.look_at_target",
        walk: "animation.spider.walk"
      },
      animation_controllers: [{"move":"controller.animation.spider.move"}],
      render_controllers: ["controller.render.spider"]
    },
    body: {}
  },
  "entity/frozen_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_ball",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/frozen_ball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/frozen_ball_inaccurated.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_ball_inaccurated",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/frozen_ball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/frozen_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/frozen_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/frozen_energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_energy_ball",
    settings: {
      textures: {"default":"textures/entity/frozen_energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      scripts: {"scale":"0.6","animate":["fly"]},
      animations: {"fly":"animation.energy_ball.fly"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/frozen_ghast.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_ghast",
    settings: {
      materials: {"default":"ghast"},
      textures: {"default":"textures/entity/ghast/frozen_ghast","shooting":"textures/entity/ghast/frozen_ghast_shooting"},
      geometry: {"default":"geometry.ghast"},
      scripts: {"scale":"0.1"},
      spawn_egg: {"base_color":"#D3FCFF","overlay_color":"#A0BFC1"},
      animations: {"move":"animation.ghast.move","scale":"animation.ghast.scale"},
      animation_controllers: [{"move":"controller.animation.ghast.move"},{"scale":"controller.animation.ghast.scale"}],
      render_controllers: ["controller.render.ghast"]
    },
    body: {}
  },
  "entity/frozen_heart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_heart",
    settings: {
      materials: {"default":"spider"},
      textures: {"default":"textures/entity/frozen_heart"},
      geometry: {"default":"geometry.frozen_heart"},
      scripts: {"animate":["move","look_at_target"]},
      animations: {"look_at_target":"animation.common.look_at_target","move":"animation.frozen_heart.move"},
      render_controllers: ["controller.render.star"],
      spawn_egg: {"base_color":"#43D3D3","overlay_color":"#87DDDD"}
    },
    body: {}
  },
  "entity/frozen_heart_sleeping.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_heart_sleeping",
    settings: {
      materials: {"default":"spider"},
      textures: {"default":"textures/entity/frozen_heart_sleeping"},
      scripts: {"scale":"0.5"},
      geometry: {"default":"geometry.block"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/frozen_man.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_man",
    settings: {
      materials: {"default":"snow_golem"},
      textures: {"default":"textures/entity/frozen_man"},
      geometry: {"default":"geometry.snowgolem"},
      animations: {
        move: "animation.snowgolem.move",
        arms: "animation.snowgolem.arms",
        look_at_target: "animation.common.look_at_target"
      },
      spawn_egg: {"base_color":"#B8D3F7","overlay_color":"#E5EFFF"},
      animation_controllers: [{"move":"controller.animation.snowgolem.move"}],
      render_controllers: ["controller.render.evil_snow_man"]
    },
    body: {}
  },
  "entity/frozen_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:frozen_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/frozen_shadow.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_shadow",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/frozen_shadow"},
      geometry: {"default":"geometry.cuteboi"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;"
        ]
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        brandish_spear: "animation.humanoid.brandish_spear",
        charging: "animation.humanoid.charging",
        "attack.rotations": "animation.humanoid.attack.rotations",
        sneaking: "animation.humanoid.sneaking",
        bob: "animation.humanoid.bob",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs",
        bow_and_arrow: "animation.humanoid.bow_and_arrow",
        swimming: "animation.humanoid.swimming",
        use_item_progress: "animation.humanoid.use_item_progress"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/frozen_spider.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:frozen_spider",
    settings: {
      materials: {"default":"spider","invisible":"spider_invisible"},
      textures: {"default":"textures/entity/frozen_spider"},
      geometry: {"default":"geometry.spider"},
      animations: {
        default_leg_pose: "animation.spider.default_leg_pose",
        look_at_target: "animation.spider.look_at_target",
        walk: "animation.spider.walk"
      },
      animation_controllers: [{"move":"controller.animation.spider.move"}],
      render_controllers: ["controller.render.spider"],
      spawn_egg: {"base_color":"#87DDDD","overlay_color":"#46DBDB"}
    },
    body: {}
  },
  "entity/gargoyle.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:gargoyle",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/gargoyle"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.7"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"],
      spawn_egg: {"base_color":"#232323","overlay_color":"#454545"}
    },
    body: {}
  },
  "entity/gas_bomb.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:gas_bomb",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/gas_bomb"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/ghost_diamond_axe.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_diamond_axe",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_diamond_axe"},
      geometry: {"default":"geometry.ghost_axe"},
      animations: {"spawn":"animation.ghost_axe.spawn","walk":"animation.ghost_axe.move","attacking":"animation.ghost_axe.attack"},
      scripts: {"animate":["spawn",{"walk":"query.modified_move_speed"},{"attacking":"variable.attack_time"}]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#3F827E","overlay_color":"#58B5B0"}
    },
    body: {}
  },
  "entity/ghost_diamond_staff.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_diamond_staff",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_diamond_staff"},
      geometry: {"default":"geometry.diamond_staff"},
      spawn_egg: {"base_color":"#4DA09C","overlay_color":"#58B5B0"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ghost_diamond_sword.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_diamond_sword",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_diamond_sword"},
      geometry: {"default":"geometry.sword"},
      spawn_egg: {"base_color":"#0E3F36","overlay_color":"#1E8A77"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ghost_iron_axe.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_iron_axe",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_iron_axe"},
      geometry: {"default":"geometry.ghost_axe"},
      animations: {"spawn":"animation.ghost_axe.spawn","walk":"animation.ghost_axe.move","attacking":"animation.ghost_axe.attack"},
      scripts: {"animate":["spawn",{"walk":"query.modified_move_speed"},{"attacking":"variable.attack_time"}]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#EAEAEA","overlay_color":"#A5A5A5"}
    },
    body: {}
  },
  "entity/ghost_iron_sword.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_iron_sword",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_iron_sword"},
      geometry: {"default":"geometry.sword"},
      spawn_egg: {"base_color":"#FFFFFF","overlay_color":"#A5A5A5"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ghost_wooden_staff.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_wooden_staff",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_wooden_staff"},
      geometry: {"default":"geometry.wooden_staff"},
      spawn_egg: {"base_color":"#894B10","overlay_color":"#DB771A"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ghost_wooden_sword.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ghost_wooden_sword",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/ghost_wooden_sword"},
      geometry: {"default":"geometry.sword"},
      scripts: {"scale":"1"},
      animations: {"attack":"animation.sword.attack"},
      animation_controllers: [{"attack":"controller.animation.sword.attack"}],
      render_controllers: ["controller.render.sword"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/gingerbread_man.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:gingerbread_man_by_totem",
    settings: {
      materials: {"default":"piglin"},
      textures: {"default":"textures/entity/gingerbread_man_by_totem"},
      geometry: {"default":"geometry.gingerbread_man"},
      scripts: {
        scale: "0.3",
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ],
        animate: [
          {"admire":"query.is_admiring"},
          {"humanoid_big_head":"query.is_baby"},
          {"celebrate_hunt":"query.is_celebrating"},
          {"celebrate_hunt_special":"query.is_celebrating_special"},
          "move",
          "bob",
          "look_at_target_controller",
          "piglin_attack_controller",
          "riding_controller"
        ]
      },
      animations: {
        move: "animation.piglin.move",
        bob: "animation.humanoid.bob",
        humanoid_big_head: "animation.humanoid.big_head",
        admire: "animation.piglin.admire",
        celebrate_hunt: "animation.piglin.celebrate_hunt",
        celebrate_hunt_special: "animation.piglin.celebrate_hunt_special",
        look_at_target_controller: "controller.animation.humanoid.look_at_target",
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        piglin_attack_controller: "controller.animation.piglin.attack",
        crossbow_hold: "animation.piglin.crossbow.hold",
        crossbow_charge: "animation.piglin.crossbow.charge",
        melee_attack: "animation.piglin.sword.attack",
        hand_attack: "animation.piglin.hand.attack",
        riding_controller: "controller.animation.humanoid.riding",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs"
      },
      render_controllers: ["controller.render.gingerbread_man"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/goblin.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:goblin",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/goblin"},
      geometry: {"default":"geometry.goblin"},
      animations: {
        look_at_target: "animation.common.look_at_target",
        walk: "animation.humanoid.move.v1.0",
        attacking: "animation.humanoid.attack.rotations.v1.0",
        staying: "animation.goblin.stay"
      },
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["walk",{"attacking":"variable.attack_time >= 0.0"},"staying","look_at_target"]
      },
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#77870D","overlay_color":"#604716"}
    },
    body: {}
  },
  "entity/goblin_sniper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:goblin_sniper",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/goblin_sniper"},
      geometry: {"default":"geometry.goblin_wizard"},
      animations: {
        look_at_target: "animation.common.look_at_target",
        walk: "animation.humanoid.move.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        staying: "animation.goblin.stay"
      },
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["walk",{"bow_and_arrow":"query.has_target"},"staying","look_at_target"]
      },
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#847D1B","overlay_color":"#5E5746"}
    },
    body: {}
  },
  "entity/goblin_wizard.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:goblin_wizard",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/goblin_wizard"},
      geometry: {"default":"geometry.goblin_wizard"},
      animations: {
        look_at_target: "animation.common.look_at_target",
        walk: "animation.humanoid.move.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        staying: "animation.goblin.stay"
      },
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["walk",{"bow_and_arrow":"query.has_target"},"staying","look_at_target"]
      },
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#847D1B","overlay_color":"#604716"}
    },
    body: {}
  },
  "entity/gold_dart.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:gold_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/gold_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/golden_energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:golden_energy_ball",
    settings: {
      textures: {"default":"textures/entity/golden_energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:golden_energy_ball_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/gravestone.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:gravestone",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/gravestone"},
      geometry: {"default":"geometry.gravestone"},
      scripts: {"scale":"0.5"},
      render_controllers: ["controller.render.gravestone"]
    },
    body: {}
  },
  "entity/growing_energy_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:growing_energy_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:flower_ghost_block_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/hard_bubble.etity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:hard_bubble",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/hard_bubble"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/host_of_deep.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:host_of_deep",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/host_of_deep"},
      geometry: {"default":"geometry.host_of_deep"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"minecraft:evoker_spell"},
      render_controllers: ["controller.render.evoker"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#2D2B28","overlay_color":"#850051"}
    },
    body: {}
  },
  "entity/host_of_deep_1.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:host_of_deep_1",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/host_of_deep"},
      geometry: {"default":"geometry.host_of_deep"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"minecraft:evoker_spell"},
      render_controllers: ["controller.render.evoker"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/host_of_deep_2.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:host_of_deep_2",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/host_of_deep"},
      geometry: {"default":"geometry.host_of_deep"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"minecraft:evoker_spell"},
      render_controllers: ["controller.render.evoker"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/ice_bat.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_bat",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/ice_bat"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.35"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"],
      spawn_egg: {"base_color":"#AFC2D0","overlay_color":"#D7E1EA"}
    },
    body: {}
  },
  "entity/ice_blaze.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_blaze",
    settings: {
      materials: {"body":"blaze_head","head":"blaze_body"},
      textures: {"default":"textures/entity/ice_blaze"},
      geometry: {"default":"geometry.blaze"},
      animations: {"look_at_target":"animation.common.look_at_target","move":"animation.blaze.move"},
      particle_effects: {"charged_flames":"minecraft:rain_splash_particle"},
      animation_controllers: [{"move":"controller.animation.blaze.move"},{"flame":"controller.animation.blaze.flame"}],
      render_controllers: ["controller.render.blaze"],
      spawn_egg: {"base_color":"#008080","overlay_color":"#00FFFF"}
    },
    body: {}
  },
  "entity/ice_block.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_block",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/blocks/ice"},
      geometry: {"default":"geometry.block_1"},
      render_controllers: ["controller.render.ice_block"],
      scripts: {"animate":["root","spawn"]},
      animations: {
        root: "controller.animation.ice_block.root",
        spawn: "animation.ice_block.spawn",
        defualt: "animation.ice_block.defualt"
      }
    },
    body: {}
  },
  "entity/ice_creeper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_creeper",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"creeper","charged":"charged_creeper"},
      textures: {"default":"textures/entity/creeper/ice_creeper","charged":"textures/entity/creeper/creeper_armor"},
      geometry: {"default":"geometry.creeper.v1.8","charged":"geometry.creeper.charged.v1.8"},
      spawn_egg: {"base_color":"#FFFFFF","overlay_color":"#92B9FE"},
      scripts: {
        pre_animation: [
          "variable.wobble = Math.sin(query.swell_amount * 5730) * query.swell_amount * 0.01 + 1.0;",
          "variable.swelling_scale1 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.4 + 1.0) * variable.wobble;",
          "variable.swelling_scale2 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.1 + 1.0) / variable.wobble;",
          "variable.leg_rot = Math.cos(query.modified_distance_moved * 38.17326) * 80.22 * query.modified_move_speed;",
          "variable.flash = Math.mod(Math.Round(query.swell_amount * 10.0), 2.0);"
        ],
        animate: ["creeper_head_controller","creeper_legs_controller","creeper_swelling_controller"]
      },
      animations: {
        creeper_head: "animation.common.look_at_target",
        creeper_head_controller: "controller.animation.creeper.head",
        creeper_legs: "animation.creeper.legs",
        creeper_legs_controller: "controller.animation.creeper.legs",
        creeper_swelling: "animation.creeper.swelling",
        creeper_swelling_controller: "controller.animation.creeper.swelling"
      },
      render_controllers: ["controller.render.creeper",{"controller.render.creeper_armor":"query.is_powered"}]
    },
    body: {}
  },
  "entity/ice_fallblock.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_fallblock",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/ice_snow"},
      geometry: {"default":"geometry.fallblock"},
      render_controllers: ["controller.render.ice_fallblock"],
      scripts: {"animate":["root","spawn"]},
      animations: {
        root: "controller.animation.ice_fallblock.root",
        spawn: "animation.ice_fallblock.spawn",
        defualt: "animation.ice_fallblock.defualt"
      }
    },
    body: {}
  },
  "entity/ice_monster.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_monster",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/ice_monster"},
      geometry: {"default":"geometry.ice_monster"},
      spawn_egg: {"base_color":"#FFFFFFFF","overlay_color":"#87A8FAFF"},
      render_controllers: ["controller.render.ice_monster"],
      scripts: {"animate":["root","look","shoot_controller","summon_controller","spawn"]},
      animations: {
        root: "controller.animation.ice_monster.root",
        shoot_controller: "controller.animation.ice_monster.shoot",
        summon_controller: "controller.animation.ice_monster.summon",
        look: "controller.animation.ice_monster.look",
        spawn: "animation.ice_monster.spawn",
        defualt: "animation.ice_monster.defualt",
        look_at_target: "animation.common.look_at_target",
        move: "animation.ice_monster.move",
        attack: "animation.ice_monster.attack",
        shoot: "animation.ice_monster.shoot",
        summon: "animation.ice_monster.summon"
      }
    },
    body: {}
  },
  "entity/ice_spirit.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_spirit",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/ice_spirit"},
      geometry: {"default":"geometry.ice_spirit"},
      spawn_egg: {"base_color":"#FFFFFFFF","overlay_color":"#BCD4FFFF"},
      render_controllers: ["controller.render.ice_spirit"],
      scripts: {"animate":["root","look","shoot_controller","jump_controller","spawn"]},
      animations: {
        root: "controller.animation.ice_spirit.root",
        shoot_controller: "controller.animation.ice_spirit.shoot",
        jump_controller: "controller.animation.ice_spirit.jump",
        look: "controller.animation.ice_spirit.look",
        spawn: "animation.ice_spirit.spawn",
        defualt: "animation.ice_spirit.defualt",
        look_at_target: "animation.common.look_at_target",
        move: "animation.ice_spirit.move",
        attack: "animation.ice_spirit.attack",
        shoot: "animation.ice_spirit.shoot",
        jump: "animation.ice_spirit.jump"
      }
    },
    body: {}
  },
  "entity/ice_thorn.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_thorn",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/blocks/ice"},
      geometry: {"default":"geometry.ice_thorn"},
      render_controllers: ["controller.render.ice_thorn"],
      scripts: {"animate":["spawn"]},
      animations: {"spawn":"animation.ice_thorn.spawn","defualt":"animation.ice_thorn.defualt"}
    },
    body: {}
  },
  "entity/ice_wizard.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_wizard",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/ice_wizard"},
      geometry: {"default":"geometry.ice_wizard"},
      spawn_egg: {"base_color":"#F7FEFEFF","overlay_color":"#61E2FAFF"},
      particle_effects: {"spell":"minecraft:evoker_spell","flyiceblock":"dec:particles_flyiceblock"},
      render_controllers: ["controller.render.ice_wizard"],
      scripts: {"animate":["root","look","shoot_controller","summon_controller"]},
      animations: {
        root: "controller.animation.ice_wizard.root",
        shoot_controller: "controller.animation.ice_wizard.shoot",
        summon_controller: "controller.animation.ice_wizard.summon",
        look: "controller.animation.ice_wizard.look",
        spawn: "animation.ice_wizard.spawn",
        defualt: "animation.ice_wizard.defualt",
        look_at_target: "animation.ice_wizard.look_at_target",
        move: "animation.ice_wizard.move",
        attack: "animation.ice_wizard.attack",
        shoot: "animation.ice_wizard.shoot",
        summon: "animation.ice_wizard.summon"
      }
    },
    body: {}
  },
  "entity/ice_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:ice_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/ice_zombie"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#008080","overlay_color":"#008B8B"}
    },
    body: {}
  },
  "entity/illusion_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:illusion_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/illusion_zombie"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#273B3D","overlay_color":"#667887"}
    },
    body: {}
  },
  "entity/illusioner.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:illusioner",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/illusioner"},
      geometry: {"default":"geometry.illusioner"},
      scripts: {
        pre_animation: [
          "variable.attack = Math.sin(1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0);"
        ],
        scale: "0.9375"
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        "riding.arms": "animation.vindicator.riding.arms",
        "riding.legs": "animation.vindicator.riding.legs",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.illusioner.crossbow.hold",
        crossbow_hold: "animation.pillager.crossbow.hold",
        casting: "animation.illusioner.casting",
        vindicator_walk: "animation.vindicator.walk"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"vindicator_base":"controller.animation.illusioner.base"},
        {"riding":"controller.animation.humanoid.riding"},
        {"casting":"controller.animation.evoker.casting"},
        {"pillager_attack":"controller.animation.pillager.attack"}
      ],
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#909696","overlay_color":"#2C456C"}
    },
    body: {}
  },
  "entity/illusioner_puppet.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:illusioner_puppet",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/illusioner"},
      geometry: {"default":"geometry.illusioner"},
      scripts: {
        pre_animation: [
          "variable.attack = Math.sin(1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0);"
        ],
        scale: "0.9375"
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        "riding.arms": "animation.vindicator.riding.arms",
        "riding.legs": "animation.vindicator.riding.legs",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.illusioner.crossbow.hold",
        crossbow_hold: "animation.pillager.crossbow.hold",
        casting: "animation.illusioner.casting",
        vindicator_walk: "animation.vindicator.walk"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"vindicator_base":"controller.animation.illusioner.base"},
        {"riding":"controller.animation.humanoid.riding"},
        {"casting":"controller.animation.evoker.casting"},
        {"pillager_attack":"controller.animation.pillager.attack"}
      ],
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/iron_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:iron_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/iron_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/jellyfish_by_jellyfish_staff.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:jellyfish_by_jellyfish_staff",
    settings: {
      materials: {"default":"charged_creeper"},
      textures: {"default":"textures/entity/jellyfish_by_jellyfish_staff"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/jungle_spider.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:jungle_spider",
    settings: {
      materials: {"default":"spider","invisible":"spider_invisible"},
      textures: {"default":"textures/entity/jungle_spider"},
      geometry: {"default":"geometry.spider"},
      scripts: {"scale":"0.5"},
      animations: {
        default_leg_pose: "animation.spider.default_leg_pose",
        look_at_target: "animation.spider.look_at_target",
        walk: "animation.spider.walk"
      },
      animation_controllers: [{"move":"controller.animation.spider.move"}],
      render_controllers: ["controller.render.spider"],
      spawn_egg: {"base_color":"#234C24","overlay_color":"#001902"}
    },
    body: {}
  },
  "entity/king_of_pillager.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:king_of_pillager",
    settings: {
      materials: {"default":"pillager"},
      textures: {"default":"textures/entity/king_of_pillager"},
      geometry: {"default":"geometry.king_of_pillager"},
      spawn_egg: {"base_color":"#47282E","overlay_color":"#7C6344"},
      scripts: {
        animate: [
          "spawn",
          {"summon":"query.is_casting"},
          {"walk":"query.modified_move_speed"},
          {"attacking":"variable.attack_time"},
          "look_at_target"
        ]
      },
      animations: {
        spawn: "animation.king_of_pillager.spawn",
        look_at_target: "animation.common.look_at_target",
        summon: "animation.king_of_pillager.summon",
        walk: "animation.king_of_pillager.move",
        attack: "animation.king_of_pillager.attack"
      },
      render_controllers: ["controller.render.king_of_pillager"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/lapis_bullet.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:lapis_bullet",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/lapis_bullet"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/lava_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:lava_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/lava_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/lava_lizard.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:lava_lizard",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/lava_lizard"},
      geometry: {"default":"geometry.lava_lizard"},
      scripts: {"scale":"2","animate":[{"walk":"query.modified_move_speed"}]},
      animations: {"walk":"animation.lava_lizard.move"},
      render_controllers: ["controller.render.star"],
      spawn_egg: {"base_color":"#501B1B","overlay_color":"#CA4E06"}
    },
    body: {}
  },
  "entity/leaves_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:leaves_golem",
    settings: {
      materials: {"default":"spider"},
      textures: {"default":"textures/entity/leaves_golem"},
      spawn_egg: {"base_color":"#548B54","overlay_color":"#556B2F"},
      scripts: {"animate":["spawn","roar_ac",{"walk":"query.modified_move_speed * 1.2"},"attacking_ac","look_at_target"]},
      geometry: {"default":"geometry.leaves_golem"},
      animations: {
        spawn: "animation.leaves_golem.spawn",
        roaring: "animation.leaves_golem.roar",
        roar_ac: "controller.animation.wait.roaring",
        look_at_target: "animation.common.look_at_target",
        walk: "animation.leaves_golem.move",
        attack: "animation.leaves_golem.attack",
        attacking_ac: "controller.animation.wait.attacky"
      },
      render_controllers: ["controller.render.leaves_golem"]
    },
    body: {}
  },
  "entity/leaves_knife.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:leaves_knife",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/leaves_knife"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/levitation_cloud.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:levitation_cloud",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/levitation_cloud"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/life_insect.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:life_insect",
    settings: {
      materials: {"default":"silverfish","body_layer":"silverfish_layers"},
      textures: {"default":"textures/entity/life_insect"},
      scripts: {"scale":"1"},
      geometry: {"default":"geometry.silverfish"},
      animations: {"move":"animation.silverfish.move"},
      animation_controllers: [{"move":"controller.animation.silverfish.move"}],
      render_controllers: ["controller.render.silverfish"],
      spawn_egg: {"base_color":"#FF2B35","overlay_color":"#FF7575"}
    },
    body: {}
  },
  "entity/little_bat.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:little_bat",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/little_bat"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.28"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"]
    },
    body: {}
  },
  "entity/little_soul.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:little_soul",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/little_soul"},
      geometry: {"default":"geometry.little_soul"},
      animations: {"float":"animation.soul.float"},
      scripts: {"animate":["float"]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false
    },
    body: {}
  },
  "entity/lurk_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:lurk_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/lurk_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#21E6E5","overlay_color":"#003F5A"}
    },
    body: {}
  },
  "entity/lurk_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:lurk_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/lurk_zombie"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#BBB8A5","overlay_color":"#003F5A"}
    },
    body: {}
  },
  "entity/mind_controller.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:mind_controller",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/mind_controller"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/muddy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:muddy_ball",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/muddy_ball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/mummy.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:mummy",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/mummy"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#A88F54","overlay_color":"#726954"}
    },
    body: {}
  },
  "entity/mummy_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:mummy_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/mummy_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#EAD8AD","overlay_color":"#726954"}
    },
    body: {}
  },
  "entity/murloc.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:murloc",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/murloc"},
      geometry: {"default":"geometry.murloc"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: [
          {"humanoid_big_head":"query.is_baby"},
          "humanoid_base_pose",
          "look_at_target",
          "move",
          {"riding.arms":"query.is_riding"},
          {"riding.legs":"query.is_riding"},
          "holding",
          {"charging":"query.is_charging"},
          "attack_controller",
          {"brandish_spear":"variable.is_brandishing_spear"},
          "bob",
          {"damage_nearby_mobs":"variable.damage_nearby_mobs"},
          {
            use_item_progress: "( variable.use_item_interval_progress > 0.0 ) || ( variable.use_item_startup_progress > 0.0 )"
          },
          {"swimming":"variable.swim_amount > 0.0"}
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head.v1.0",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target: "controller.animation.humanoid.look_at_target",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.murloc.swimming",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        attack_controller: "controller.animation.drowned.attack.rotations",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        attack_rotations: "animation.drowned.attack.rotations.v1.0",
        swimming: "animation.murloc.swimming"
      },
      render_controllers: ["controller.render.drowned"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#0B175B","overlay_color":"#3B5577"}
    },
    body: {}
  },
  "entity/murloc_wizard.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:murloc_wizard",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/murloc_wizard"},
      geometry: {"default":"geometry.murloc"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: [
          {"humanoid_big_head":"query.is_baby"},
          "humanoid_base_pose",
          "look_at_target",
          "move",
          {"riding.arms":"query.is_riding"},
          {"riding.legs":"query.is_riding"},
          "holding",
          {"charging":"query.is_charging"},
          "attack_controller",
          {"brandish_spear":"variable.is_brandishing_spear"},
          "bob",
          {"damage_nearby_mobs":"variable.damage_nearby_mobs"},
          {
            use_item_progress: "( variable.use_item_interval_progress > 0.0 ) || ( variable.use_item_startup_progress > 0.0 )"
          },
          {"swimming":"variable.swim_amount > 0.0"}
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head.v1.0",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target: "controller.animation.humanoid.look_at_target",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.murloc.swimming",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        attack_controller: "controller.animation.drowned.attack.rotations",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        attack_rotations: "animation.drowned.attack.rotations.v1.0",
        swimming: "animation.murloc.swimming"
      },
      render_controllers: ["controller.render.drowned"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#0B175B","overlay_color":"#3B7475"}
    },
    body: {}
  },
  "entity/mushroom_monster.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:mushroom_monster",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/mushroom_monster"},
      geometry: {"default":"geometry.mushroom_monster"},
      animations: {"walk":"animation.mushroom_monster.move"},
      scripts: {"animate":[{"walk":"query.modified_move_speed"}]},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false,
      spawn_egg: {"base_color":"#EDE8CA","overlay_color":"#FE2A2A"}
    },
    body: {}
  },
  "entity/mushroom_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:mushroom_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/mushroom_zombie"},
      geometry: {"default":"geometry.zombie.mushroom"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#385226","overlay_color":"#96ADAF"}
    },
    body: {}
  },
  "entity/mystical_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:mystical_skeleton",
    settings: {
      materials: {"default":"stray","overlay":"stray_clothes"},
      textures: {"default":"textures/entity/skeleton/stray","overlay":"textures/entity/skeleton/mystical_skeleton_overlay"},
      geometry: {"default":"geometry.skeleton.stray","overlay":"geometry.stray.armor"},
      spawn_egg: {"base_color":"#40493F","overlay_color":"#435E44"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray_clothes","controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/nautilus.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:nautilus",
    settings: {
      materials: {"default":"pig"},
      textures: {"default":"textures/entity/nautilus"},
      geometry: {"default":"geometry.nautilus"},
      scripts: {"scale":"1","animate":["default"]},
      animations: {"default":"controller.animation.nautilus.default","move":"animation.nautilus.move"},
      render_controllers: ["controller.render.spots"],
      spawn_egg: {"base_color":"#EE7171","overlay_color":"#EBB5B5"}
    },
    body: {}
  },
  "entity/nether_creeper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:nether_creeper",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"creeper","charged":"charged_creeper"},
      textures: {"default":"textures/entity/creeper/nether_creeper","charged":"textures/entity/creeper/creeper_armor"},
      geometry: {"default":"geometry.creeper.v1.8","charged":"geometry.creeper.charged.v1.8"},
      spawn_egg: {"base_color":"#DC143C","overlay_color":"#FF0000"},
      scripts: {
        pre_animation: [
          "variable.wobble = Math.sin(query.swell_amount * 5730) * query.swell_amount * 0.01 + 1.0;",
          "variable.swelling_scale1 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.4 + 1.0) * variable.wobble;",
          "variable.swelling_scale2 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.1 + 1.0) / variable.wobble;",
          "variable.leg_rot = Math.cos(query.modified_distance_moved * 38.17326) * 80.22 * query.modified_move_speed;",
          "variable.flash = Math.mod(Math.Round(query.swell_amount * 10.0), 2.0);"
        ],
        animate: ["creeper_head_controller","creeper_legs_controller","creeper_swelling_controller"]
      },
      animations: {
        creeper_head: "animation.common.look_at_target",
        creeper_head_controller: "controller.animation.creeper.head",
        creeper_legs: "animation.creeper.legs",
        creeper_legs_controller: "controller.animation.creeper.legs",
        creeper_swelling: "animation.creeper.swelling",
        creeper_swelling_controller: "controller.animation.creeper.swelling"
      },
      render_controllers: ["controller.render.creeper",{"controller.render.creeper_armor":"query.is_powered"}]
    },
    body: {}
  },
  "entity/nether_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:nether_golem",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/nether_golem"},
      geometry: {"default":"geometry.irongolem"},
      spawn_egg: {"base_color":"#C1661B","overlay_color":"#A02810"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/nether_phantom.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:nether_phantom",
    settings: {
      materials: {"default":"phantom","invisible":"phantom_invisible"},
      textures: {"default":"textures/entity/nether_phantom"},
      geometry: {"default":"geometry.phantom"},
      scripts: {
        scale: "1.5",
        pre_animation: [
          "variable.wingRotZ = 16.0 * Math.sin((variable.RuntimeID * 3 + query.life_time * 20.0) * 7.448454);",
          "variable.tailRotX = -5.0 * Math.sin((variable.RuntimeID * 3 + query.life_time * 20.0) * 14.896908) - 5.0;"
        ]
      },
      animations: {"phantom_base_pose":"animation.phantom.base_pose","move":"animation.phantom.move"},
      animation_controllers: [{"phantom_base_pose":"controller.animation.phantom.base_pose"},{"move":"controller.animation.phantom.move"}],
      render_controllers: ["controller.render.phantom"],
      spawn_egg: {"base_color":"#6B0800","overlay_color":"#D85813"}
    },
    body: {}
  },
  "entity/nether_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:nether_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/nether_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#991915","overlay_color":"#D8241E"}
    },
    body: {}
  },
  "entity/nether_skeleton_wizard.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:nether_skeleton_wizard",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/nether_skeleton_wizard"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#991915","overlay_color":"#D6560C"}
    },
    body: {}
  },
  "entity/netherite_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:netherite_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/netherite_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/nightmare_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:nightmare_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:nightmare_ray_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/nightmare_spore.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:nightmare_spore",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:nightmare_spore_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake.speed0d6"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/nuke.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:nuke",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/nuke"},
      scripts: {"scale":"0.5"},
      geometry: {"default":"geometry.block"},
      render_controllers: ["controller.render.tnt"]
    },
    body: {}
  },
  "entity/obsidian_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:obsidian_golem",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/obsidian_golem"},
      spawn_egg: {"base_color":"#1B0633","overlay_color":"#120421"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/pillager_by_boss.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:pillager_by_boss",
    settings: {
      materials: {"default":"pillager"},
      textures: {"default":"textures/entity/pillager"},
      geometry: {"default":"geometry.pillager"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["pillager_root_controller"]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose",
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        "attack.rotations": "animation.humanoid.attack.rotations",
        bob: "animation.humanoid.bob",
        crossbow_hold: "animation.pillager.crossbow.hold",
        crossbow_charge: "animation.pillager.crossbow.charge",
        celebrating: "animation.humanoid.celebrating",
        controller_humanoid_base_pose: "controller.animation.humanoid.base_pose",
        controller_look_at_target: "controller.animation.humanoid.look_at_target",
        controller_move: "controller.animation.humanoid.move",
        controller_riding: "controller.animation.humanoid.riding",
        controller_attack: "controller.animation.humanoid.attack",
        controller_bob: "controller.animation.humanoid.bob",
        controller_pillager_attack: "controller.animation.pillager.attack",
        pillager_root_controller: "controller.animation.pillager.root"
      },
      render_controllers: ["controller.render.pillager"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/pirate.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:pirate",
    settings: {
      materials: {"default":"pillager"},
      textures: {"default":"textures/entity/pirate"},
      geometry: {"default":"geometry.pillager"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: ["pillager_root_controller"]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose",
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "riding.arms": "animation.humanoid.riding.arms",
        "riding.legs": "animation.humanoid.riding.legs",
        holding: "animation.humanoid.holding",
        "attack.rotations": "animation.humanoid.attack.rotations",
        bob: "animation.humanoid.bob",
        crossbow_hold: "animation.pillager.crossbow.hold",
        crossbow_charge: "animation.pillager.crossbow.charge",
        celebrating: "animation.humanoid.celebrating",
        controller_humanoid_base_pose: "controller.animation.humanoid.base_pose",
        controller_look_at_target: "controller.animation.humanoid.look_at_target",
        controller_move: "controller.animation.humanoid.move",
        controller_riding: "controller.animation.humanoid.riding",
        controller_attack: "controller.animation.humanoid.attack",
        controller_bob: "controller.animation.humanoid.bob",
        controller_pillager_attack: "controller.animation.pillager.attack",
        pillager_root_controller: "controller.animation.pillager.root"
      },
      render_controllers: ["controller.render.pillager"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#2D1D1C","overlay_color":"#AE9F81"}
    },
    body: {}
  },
  "entity/player_ghost.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:player_ghost",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/player_ghost"},
      geometry: {"default":"geometry.zombie.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.player_ghost"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#8E8E8E","overlay_color":"#777777"}
    },
    body: {}
  },
  "entity/poison_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:poison_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/poison_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/poison_powder.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:poison_powder",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:poison_spit_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/poison_spit.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:poison_spit",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/poison_spit"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/polar_wolf.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:polar_wolf",
    settings: {
      materials: {"default":"wolf"},
      textures: {
        polar_wolf_default: "textures/entity/wolf/polar_wolf",
        polar_wolf_angry: "textures/entity/wolf/angry_polar_wolf",
        polar_wolf_tame: "textures/entity/wolf/polar_wolf_tame",
        polar_wolf_saddled: "textures/entity/wolf/polar_wolf_saddled"
      },
      geometry: {"default":"geometry.wolf"},
      scripts: {
        scale: "1.5",
        pre_animation: [
          "variable.body_shake_angle = 0.05 * query.frame_alpha + query.shake_angle;",
          "variable.body_roll_progress = Math.clamp((variable.body_shake_angle - 0.16) / 1.8, 0, 1);",
          "variable.body_rot_z = Math.sin(variable.body_roll_progress * 180) * Math.sin(variable.body_roll_progress * 1980) * 27;",
          "variable.upper_body_roll_progress = Math.clamp((variable.body_shake_angle - 0.08) / 1.8, 0, 1);",
          "variable.upper_body_rot_z = (Math.sin(variable.upper_body_roll_progress * 180) * Math.sin(variable.upper_body_roll_progress * 1980) * 27) - variable.body_rot_z;",
          "variable.tail_roll_progress = Math.clamp((variable.body_shake_angle - 0.2) / 1.8, 0, 1);",
          "variable.tail_rot_z = (Math.sin(variable.tail_roll_progress * 180) * Math.sin(variable.tail_roll_progress * 1980) * 27) - variable.body_rot_z;",
          "variable.head_roll_progress = Math.clamp(variable.body_shake_angle / 1.8, 0, 1);",
          "variable.head_rot_z = (Math.sin(variable.head_roll_progress * 180) * Math.sin(variable.head_roll_progress * 1980) * 27) - variable.body_rot_z;"
        ]
      },
      animations: {
        wolf_setup: "animation.wolf.setup",
        wolf_baby_scaling: "animation.wolf.baby_scaling",
        wolf_look_at: "animation.common.look_at_target",
        wolf_head_rot_z: "animation.wolf.head_rot_z",
        wolf_tail_default: "animation.wolf.tail_default",
        wolf_angry: "animation.wolf.angry",
        wolf_sitting: "animation.wolf.sitting",
        wolf_shaking: "animation.wolf.shaking",
        wolf_leg_default: "animation.wolf.leg_default"
      },
      animation_controllers: [
        {"wolf_setup":"controller.animation.wolf.setup"},
        {"wolf_look_at":"controller.animation.wolf.look_at"},
        {"wolf_baby_scaling":"controller.animation.wolf.baby_scaling"},
        {"wolf_head_rot_z":"controller.animation.wolf.head_rot_z"},
        {"wolf_tail_default":"controller.animation.wolf.tail_default"},
        {"wolf_angry":"controller.animation.wolf.angry"},
        {"wolf_sitting":"controller.animation.wolf.sitting"},
        {"wolf_shaking":"controller.animation.wolf.shaking"}
      ],
      render_controllers: ["controller.render.polar_wolf"],
      spawn_egg: {"base_color":"#A8A8A8","overlay_color":"#FFFFFF"}
    },
    body: {}
  },
  "entity/predators.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:predators",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/predators"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"1.75"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"],
      spawn_egg: {"base_color":"#885C32","overlay_color":"#E5D73D"}
    },
    body: {}
  },
  "entity/pumpkin_bomb.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:pumpkin_bomb",
    settings: {
      materials: {"default":"slime"},
      textures: {"default":"textures/entity/pumpkin_slime"},
      geometry: {"default":"geometry.block"},
      scripts: {"scale":"0.5","animate":["explode"]},
      animations: {"explode":"animation.pumpkin_bomb.explode"},
      render_controllers: ["controller.render.bat"]
    },
    body: {}
  },
  "entity/pumpkin_slime.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:pumpkin_slime",
    settings: {
      materials: {"default":"slime"},
      textures: {"default":"textures/entity/pumpkin_slime"},
      geometry: {"default":"geometry.block"},
      scripts: {
        pre_animation: [
          "variable.squish_factor = (query.previous_squish_value + (query.current_squish_value - query.previous_squish_value) * query.frame_alpha);",
          "variable.bounce = 1 / ((variable.squish_factor / (query.variant * 0.5 + 1)) + 1);",
          "variable.horizontal_scale_amount = variable.bounce * query.variant;",
          "variable.vertical_scale_amount = (1 / variable.bounce) * query.variant;"
        ],
        scaleX: "variable.horizontal_scale_amount",
        scaleY: "variable.vertical_scale_amount",
        scaleZ: "variable.horizontal_scale_amount",
        scale: "0.25"
      },
      render_controllers: ["controller.render.bat"],
      spawn_egg: {"base_color":"#E28F12","overlay_color":"#E06A26"}
    },
    body: {}
  },
  "entity/pure_energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:pure_energy_ball",
    settings: {
      textures: {"default":"textures/entity/pure_energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:pure_energy_ball_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/radiate_cloud.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_cloud",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:radiate_wake_big_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/radiate_creeper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_creeper",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"creeper","charged":"charged_creeper"},
      textures: {"default":"textures/entity/creeper/radiate_creeper","charged":"textures/entity/creeper/creeper_armor"},
      geometry: {"default":"geometry.creeper.v1.8","charged":"geometry.creeper.charged.v1.8"},
      spawn_egg: {"base_color":"#0B2D04","overlay_color":"#1C700A"},
      scripts: {
        pre_animation: [
          "variable.wobble = Math.sin(query.swell_amount * 5730) * query.swell_amount * 0.01 + 1.0;",
          "variable.swelling_scale1 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.4 + 1.0) * variable.wobble;",
          "variable.swelling_scale2 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.1 + 1.0) / variable.wobble;",
          "variable.leg_rot = Math.cos(query.modified_distance_moved * 38.17326) * 80.22 * query.modified_move_speed;",
          "variable.flash = Math.mod(Math.Round(query.swell_amount * 10.0), 2.0);"
        ],
        animate: ["creeper_head_controller","creeper_legs_controller","creeper_swelling_controller"]
      },
      animations: {
        creeper_head: "animation.common.look_at_target",
        creeper_head_controller: "controller.animation.creeper.head",
        creeper_legs: "animation.creeper.legs",
        creeper_legs_controller: "controller.animation.creeper.legs",
        creeper_swelling: "animation.creeper.swelling",
        creeper_swelling_controller: "controller.animation.creeper.swelling"
      },
      render_controllers: ["controller.render.creeper",{"controller.render.creeper_armor":"query.is_powered"}]
    },
    body: {}
  },
  "entity/radiate_crystal.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_crystal",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/radiate_crystal"},
      geometry: {"default":"geometry.radiate_crystal"},
      scripts: {"scale":"1","animate":["span","float"]},
      animations: {"span":"animation.radiate_crystal.span","float":"animation.radiate_crystal.float"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/radiate_enderman.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_enderman",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"enderman","invisible":"enderman_invisible"},
      textures: {"default":"textures/entity/enderman/radiate_enderman"},
      geometry: {"default":"geometry.enderman.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 28.65;"
        ]
      },
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        move: "animation.humanoid.move",
        "attack.rotations": "animation.humanoid.attack.rotations",
        bob: "animation.humanoid.bob",
        base_pose: "animation.enderman.base_pose",
        arms_legs: "animation.enderman.arms_legs",
        carrying: "animation.enderman.carrying",
        scary_face: "animation.enderman.scary_face"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"attack":"controller.animation.humanoid.attack"},
        {"bob":"controller.animation.humanoid.bob"},
        {"base_pose":"controller.animation.enderman.base_pose"},
        {"carrying":"controller.animation.enderman.carrying"},
        {"scary_face":"controller.animation.enderman.scary_face"}
      ],
      render_controllers: ["controller.render.enderman"],
      spawn_egg: {"base_color":"#0C2307","overlay_color":"#280628"}
    },
    body: {}
  },
  "entity/radiate_fog.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_fog",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:radiate_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/radiate_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/radiate_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#375B2C","overlay_color":"#58A046"}
    },
    body: {}
  },
  "entity/radiate_spider.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:radiate_spider",
    settings: {
      materials: {"default":"spider","invisible":"spider_invisible"},
      textures: {"default":"textures/entity/radiate_spider"},
      geometry: {"default":"geometry.spider"},
      scripts: {"scale":"1.2"},
      animations: {
        default_leg_pose: "animation.spider.default_leg_pose",
        look_at_target: "animation.spider.look_at_target",
        walk: "animation.spider.walk"
      },
      animation_controllers: [{"move":"controller.animation.spider.move"}],
      render_controllers: ["controller.render.spider"],
      spawn_egg: {"base_color":"#344936","overlay_color":"#003503"}
    },
    body: {}
  },
  "entity/real_soul.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:real_soul",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/real_soul"},
      geometry: {"default":"geometry.little_soul"},
      animations: {"float":"animation.soul.float"},
      scripts: {"scale":"2","animate":["float"]},
      spawn_egg: {"base_color":"#FFFFFF","overlay_color":"#777777"},
      render_controllers: ["controller.render.zombie"],
      enable_attachables: false
    },
    body: {}
  },
  "entity/rumorer.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:rumorer",
    settings: {
      materials: {"default":"cow"},
      textures: {"default":"textures/entity/rumorer"},
      geometry: {"default":"geometry.cow"},
      animations: {
        setup: "animation.cow.setup.v1.0",
        walk: "animation.quadruped.walk",
        look_at_target: "animation.common.look_at_target",
        baby_transform: "animation.cow.baby_transform"
      },
      scripts: {"animate":["setup",{"walk":"query.modified_move_speed"},"look_at_target",{"baby_transform":"query.is_baby"}]},
      render_controllers: ["controller.render.cow"],
      spawn_egg: {"base_color":"#333333","overlay_color":"#FFFFFF"}
    },
    body: {}
  },
  "entity/sardine.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:sardine",
    settings: {
      materials: {"default":"cod"},
      textures: {"default":"textures/entity/fish/sardine"},
      geometry: {"default":"geometry.sardine"},
      scripts: {
        pre_animation: [
          "variable.ZRot = !query.is_in_water ? Math.cos((query.time_stamp + query.frame_alpha) * 14.32) * 90 : 0.0;",
          "variable.AnimationAmountBlend = Math.lerp(variable.AnimationAmountPrev, variable.AnimationAmount, query.frame_alpha);"
        ]
      },
      animations: {"flop":"animation.cod.flop","swim":"animation.cod.swim"},
      animation_controllers: [{"general":"controller.animation.fish.general"}],
      render_controllers: ["controller.render.cod"],
      spawn_egg: {"base_color":"#7E97B5","overlay_color":"#98C0D9"}
    },
    body: {}
  },
  "entity/saucer.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:saucer",
    settings: {
      materials: {"default":"ghast"},
      textures: {"default":"textures/entity/saucer"},
      geometry: {"default":"geometry.saucer"},
      spawn_egg: {"base_color":"#798996","overlay_color":"#6261AD"},
      render_controllers: ["controller.render.spots"]
    },
    body: {}
  },
  "entity/saucer_ray.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:saucer_ray",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:saucer_ray_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/scarecrow.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:scarecrow",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/scarecrow"},
      geometry: {"default":"geometry.scarecrow"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/sea_urchin.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:sea_urchin",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/sea_urchin"},
      geometry: {"default":"geometry.sea_urchin"},
      scripts: {"scale":"1"},
      render_controllers: ["controller.render.sea_urchin"],
      spawn_egg: {"base_color":"#000000","overlay_color":"#272727"}
    },
    body: {}
  },
  "entity/shadow_archer.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_archer",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/shadow_archer"},
      geometry: {"default":"geometry.cuteboi"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#60647F","overlay_color":"#8388AD"}
    },
    body: {}
  },
  "entity/shadow_creeper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_creeper",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"creeper","charged":"charged_creeper"},
      textures: {"default":"textures/entity/creeper/shadow_creeper","charged":"textures/entity/creeper/creeper_armor"},
      geometry: {"default":"geometry.creeper.v1.8","charged":"geometry.creeper.charged.v1.8"},
      spawn_egg: {"base_color":"#470E71","overlay_color":"#793985"},
      scripts: {
        pre_animation: [
          "variable.wobble = Math.sin(query.swell_amount * 5730) * query.swell_amount * 0.01 + 1.0;",
          "variable.swelling_scale1 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.4 + 1.0) * variable.wobble;",
          "variable.swelling_scale2 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.1 + 1.0) / variable.wobble;",
          "variable.leg_rot = Math.cos(query.modified_distance_moved * 38.17326) * 80.22 * query.modified_move_speed;",
          "variable.flash = Math.mod(Math.Round(query.swell_amount * 10.0), 2.0);"
        ],
        animate: ["creeper_head_controller","creeper_legs_controller","creeper_swelling_controller"]
      },
      animations: {
        creeper_head: "animation.common.look_at_target",
        creeper_head_controller: "controller.animation.creeper.head",
        creeper_legs: "animation.creeper.legs",
        creeper_legs_controller: "controller.animation.creeper.legs",
        creeper_swelling: "animation.creeper.swelling",
        creeper_swelling_controller: "controller.animation.creeper.swelling"
      },
      render_controllers: ["controller.render.creeper",{"controller.render.creeper_armor":"query.is_powered"}]
    },
    body: {}
  },
  "entity/shadow_crystal.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_crystal",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/shadow_crystal"},
      geometry: {"default":"geometry.radiate_crystal"},
      scripts: {"scale":"1","animate":["span","float"]},
      animations: {"span":"animation.radiate_crystal.span","float":"animation.radiate_crystal.float"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/shadow_of_deep.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_of_deep",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/illager/host_of_deep"},
      geometry: {"default":"geometry.host_of_deep"},
      scripts: {"scale":"0.9375"},
      animations: {
        general: "animation.evoker.general.v1.0",
        casting: "animation.evoker.casting.v1.0",
        look_at_target: "animation.humanoid.look_at_target.default.v1.0",
        move: "animation.villager.move"
      },
      animation_controllers: [{"general":"controller.animation.evoker.general.v1.0"},{"move":"controller.animation.villager.move"}],
      particle_effects: {"spell":"minecraft:evoker_spell"},
      render_controllers: ["controller.render.evoker"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#44413D","overlay_color":"#9E0061"}
    },
    body: {}
  },
  "entity/shadow_of_sea.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_of_sea",
    settings: {
      materials: {"default":"phantom","invisible":"phantom_invisible"},
      textures: {"default":"textures/entity/shadow_of_sea"},
      geometry: {"default":"geometry.phantom"},
      scripts: {
        pre_animation: [
          "variable.wingRotZ = 16.0 * Math.sin((variable.RuntimeID * 3 + query.life_time * 20.0) * 7.448454);",
          "variable.tailRotX = -5.0 * Math.sin((variable.RuntimeID * 3 + query.life_time * 20.0) * 14.896908) - 5.0;"
        ]
      },
      animations: {"phantom_base_pose":"animation.phantom.base_pose","move":"animation.phantom.move"},
      animation_controllers: [{"phantom_base_pose":"controller.animation.phantom.base_pose"},{"move":"controller.animation.phantom.move"}],
      particle_effects: {"wing_dust":"minecraft:phantom_trail_particle"},
      render_controllers: ["controller.render.phantom"],
      spawn_egg: {"base_color":"#27504B","overlay_color":"#5CC2CA"}
    },
    body: {}
  },
  "entity/shadow_portal.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_portal",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/shadow_portal"},
      geometry: {"default":"geometry.portal"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboardxz"},
      scripts: {"scale":"2","animate":["flying"]}
    },
    body: {}
  },
  "entity/shadow_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/shadow_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#2B003E","overlay_color":"#583E69"}
    },
    body: {}
  },
  "entity/shadow_skeleton_puppet.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_skeleton_puppet",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/skeleton/shadow_skeleton_puppet"},
      geometry: {"default":"geometry.skeleton.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/shadow_soul_1.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_soul_1",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/shadow_soul/shadow_soul_1_entity",
        soul: "textures/entity/shadow_soul/shadow_soul_1_soul"
      },
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.shadow_soul"]
    },
    body: {}
  },
  "entity/shadow_soul_2.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_soul_2",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/shadow_soul/shadow_soul_2_entity",
        soul: "textures/entity/shadow_soul/shadow_soul_2_soul"
      },
      geometry: {"default":"geometry.escaped_soul"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.shadow_soul"]
    },
    body: {}
  },
  "entity/shadow_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/shadow_zombie"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#512E6A","overlay_color":"#793985"}
    },
    body: {}
  },
  "entity/shadow_zombie_puppet.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:shadow_zombie_puppet",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/zombie/shadow_zombie_puppet"},
      geometry: {"default":"geometry.zombie.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/simple_car.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:simple_car",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/simple_car"},
      geometry: {"default":"geometry.simple_car"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/simple_glider.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:simple_glider",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/simple_glider"},
      geometry: {"default":"geometry.simple_glider"},
      render_controllers: ["controller.render.star"]
    },
    body: {}
  },
  "entity/skeleton_assassin.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:skeleton_assassin",
    settings: {
      materials: {"default":"stray","overlay":"stray_clothes"},
      textures: {
        default: "textures/entity/skeleton/skeleton_assassin",
        overlay: "textures/entity/skeleton/skeleton_assassin_overlay"
      },
      geometry: {"default":"geometry.skeleton.stray","overlay":"geometry.stray.armor"},
      spawn_egg: {"base_color":"#D3D3D3","overlay_color":"#020202"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray_clothes","controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/skeleton_knight.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:skeleton_knight",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/skeleton_knight"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#D8D8D8","overlay_color":"#444444"}
    },
    body: {}
  },
  "entity/skeleton_knight_commander.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:skeleton_knight_commander",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/skeleton_knight_commander"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#D8D8D8","overlay_color":"#421816"}
    },
    body: {}
  },
  "entity/skeleton_warrior.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:skeleton_warrior",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/skeleton_warrior"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#D8D8D8","overlay_color":"#C6C6C6"}
    },
    body: {}
  },
  "entity/skeleton_wizard.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:skeleton_wizard",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/skeleton_wizard"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#EAEAEA","overlay_color":"#E8C4BB"}
    },
    body: {}
  },
  "entity/smoke_bomb.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:smoke_bomb",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/smoke_bomb"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/soilder.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soldier",
    settings: {
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/soldier"},
      geometry: {"default":"geometry.vindicator.v1.8"},
      scripts: {"scale":"0.9375"},
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.vindicator.attack",
        vindicator_walk: "animation.vindicator.walk"
      },
      animation_controllers: [
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"vindicator_base":"controller.animation.vindicator.base.v1.0"}
      ],
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#7A694E","overlay_color":"#7A7979"}
    },
    body: {}
  },
  "entity/son_of_chaos.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:son_of_chaos",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/elf_of_chaos"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        scale: "0.5",
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/son_of_nature.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:son_of_nature",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/son_of_nature"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        scale: "0.5",
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/soul.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soul",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/soul"},
      geometry: {"default":"geometry.allay"},
      spawn_egg: {"base_color":"#FFFFFF","overlay_color":"#BCBCBC"},
      scripts: {
        pre_animation: ["variable.holding_trident = query.is_item_name_any('slot.weapon.mainhand', 'minecraft:trident');"]
      },
      animations: {"idle":"animation.allay.idle","fly":"animation.allay.fly","hold_item":"animation.allay.hold_item"},
      animation_controllers: [{"general":"controller.animation.allay.general"},{"holding":"controller.animation.allay.holding"}],
      render_controllers: ["controller.render.allay"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/soul_blaze.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_blaze",
    settings: {
      materials: {"body":"blaze_head","head":"blaze_body"},
      textures: {"default":"textures/entity/soul_blaze"},
      geometry: {"default":"geometry.blaze"},
      animations: {"look_at_target":"animation.common.look_at_target","move":"animation.blaze.move"},
      particle_effects: {"charged_flames":"minecraft:rain_splash_particle"},
      animation_controllers: [{"move":"controller.animation.blaze.move"},{"flame":"controller.animation.blaze.flame"}],
      render_controllers: ["controller.render.blaze"],
      spawn_egg: {"base_color":"#0499AD","overlay_color":"#03DEFA"}
    },
    body: {}
  },
  "entity/soul_fireball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_fireball",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/soul_fireball"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/soul_insect.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_insect",
    settings: {
      materials: {"default":"silverfish","body_layer":"silverfish_layers"},
      textures: {"default":"textures/entity/soul_insect"},
      scripts: {"scale":"2"},
      geometry: {"default":"geometry.silverfish"},
      animations: {"move":"animation.silverfish.move"},
      animation_controllers: [{"move":"controller.animation.silverfish.move"}],
      render_controllers: ["controller.render.silverfish"],
      spawn_egg: {"base_color":"#FFFFFF","overlay_color":"#B8860B"}
    },
    body: {}
  },
  "entity/soul_skeleton.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/soul_skeleton"},
      geometry: {"default":"geometry.skeleton"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        skeleton_attack: "animation.skeleton.attack.v1.0"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"skeleton_attack":"controller.animation.skeleton.attack"}
      ],
      render_controllers: ["controller.render.skeleton"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#6B3D1F","overlay_color":"#B2FFF4"}
    },
    body: {}
  },
  "entity/soul_soldier.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_soldier",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {
        entity: "textures/entity/soul_soldier/soul_soldier_entity",
        soul: "textures/entity/soul_soldier/soul_soldier_soul"
      },
      geometry: {"default":"geometry.soul_soldier"},
      scripts: {"scale":"1","animate":["look_at_target","float"]},
      animations: {"look_at_target":"animation.common.look_at_target","float":"animation.soul.float"},
      render_controllers: ["controller.render.soul_soldier"],
      spawn_egg: {"base_color":"#D9D9D9","overlay_color":"#E6E6E6"}
    },
    body: {}
  },
  "entity/soul_wake_bullet.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_wake_bullet",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/soul_wake_bullet"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"],"scale":"0.5"}
    },
    body: {}
  },
  "entity/soul_zombie.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:soul_zombie",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/soul_zombie"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#6B3D1F","overlay_color":"#52EAD8"}
    },
    body: {}
  },
  "entity/spots.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:spots",
    settings: {
      textures: {"default":"textures/entity/spots"},
      geometry: {"default":"geometry.spots"},
      scripts: {"animate":["spinning"]},
      animations: {"spinning":"animation.spots.spinning"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/spots_by_book.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:spots_by_book",
    settings: {
      textures: {"default":"textures/entity/spots"},
      geometry: {"default":"geometry.spots"},
      scripts: {"animate":["spinning"]},
      animations: {"spinning":"animation.spots.spinning"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/spots_by_sword.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:spots_by_sword",
    settings: {
      textures: {"default":"textures/entity/spots"},
      geometry: {"default":"geometry.spots"},
      scripts: {"animate":["spinning"]},
      animations: {"spinning":"animation.spots.spinning"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/spots_overflow.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:spots_overflow",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:small_fire_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/star.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:star",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/star"},
      geometry: {"default":"geometry.star"},
      scripts: {"scale":"1.5","animate":["span"]},
      animations: {"span":"animation.star.span"},
      render_controllers: ["controller.render.star"],
      spawn_egg: {"base_color":"#312C36","overlay_color":"#D46012"}
    },
    body: {}
  },
  "entity/steel_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:steel_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/steel_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/sticky_ash.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:sticky_ash",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/sticky_ash"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/stone_dart.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:stone_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/stone_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/stone_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:stone_golem",
    settings: {
      materials: {"default":"iron_golem"},
      textures: {"default":"textures/entity/stone_golem"},
      geometry: {"default":"geometry.irongolem"},
      spawn_egg: {"base_color":"#3F3F3F","overlay_color":"#565656"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.iron_golem"]
    },
    body: {}
  },
  "entity/storm_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:storm_energy",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:wave_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/stray.v1.0.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "minecraft:stray",
    settings: {
      materials: {"default":"stray","overlay":"stray_clothes"},
      textures: {"default":"textures/entity/skeleton/stray","overlay":"textures/entity/skeleton/stray_overlay"},
      geometry: {"default":"geometry.skeleton.stray","overlay":"geometry.stray.armor"},
      spawn_egg: {"texture":"spawn_egg","texture_index":27},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"}
      ],
      render_controllers: ["controller.render.stray_clothes","controller.render.stray"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/stream_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:stream_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/stream_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/stream_energy_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:stream_energy_ball",
    settings: {
      textures: {"default":"textures/entity/stream_energy_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:stream_energy_ball_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/sun_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:sun_energy",
    settings: {
      textures: {"default":"textures/entity/sun_energy"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:fire_wake_particle"},
      scripts: {"scale":"1","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/supply_package.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:supply_package",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/supply_package"},
      scripts: {"scale":"0.5"},
      geometry: {"default":"geometry.half_block"},
      render_controllers: ["controller.render.tnt"]
    },
    body: {}
  },
  "entity/swamp_drowned.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:swamp_drowned",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/zombie/swamp_drowned"},
      geometry: {"default":"geometry.zombie.drowned"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ],
        animate: [
          {"humanoid_big_head":"query.is_baby"},
          "humanoid_base_pose",
          "look_at_target",
          "move",
          {"riding.arms":"query.is_riding"},
          {"riding.legs":"query.is_riding"},
          "holding",
          {"charging":"query.is_charging"},
          "attack_controller",
          {"brandish_spear":"variable.is_brandishing_spear"},
          "bob",
          {"damage_nearby_mobs":"variable.damage_nearby_mobs"},
          {
            use_item_progress: "( variable.use_item_interval_progress > 0.0 ) || ( variable.use_item_startup_progress > 0.0 )"
          },
          {"swimming":"variable.swim_amount > 0.0"}
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head.v1.0",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target: "controller.animation.humanoid.look_at_target",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        attack_controller: "controller.animation.drowned.attack.rotations",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        attack_rotations: "animation.drowned.attack.rotations.v1.0",
        swimming: "animation.drowned.swimming.v1.0"
      },
      render_controllers: ["controller.render.drowned"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#374C34","overlay_color":"#15601E"}
    },
    body: {}
  },
  "entity/swamp_golem.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:swamp_golem",
    settings: {
      materials: {"default":"drowned"},
      textures: {"default":"textures/entity/swamp_golem"},
      spawn_egg: {"base_color":"#5D6E50","overlay_color":"#465E3B"},
      geometry: {"default":"geometry.irongolem"},
      animations: {
        walk: "animation.iron_golem.walk",
        move: "animation.iron_golem.move",
        walk_to_target: "animation.iron_golem.walk_to_target",
        move_to_target: "animation.iron_golem.move_to_target",
        attack: "animation.iron_golem.attack",
        flower: "animation.iron_golem.flower",
        look_at_target: "animation.common.look_at_target",
        move_controller: "controller.animation.iron_golem.move",
        arm_controller: "controller.animation.iron_golem.arm_movement"
      },
      scripts: {
        pre_animation: [
          "variable.modified_tcos0 = Math.clamp(((Math.cos(query.modified_distance_moved * 13.5) * Math.min(query.modified_move_speed, 0.6) / variable.gliding_speed_value) * 25.0), -12.5, 12.5);"
        ],
        animate: ["look_at_target","move_controller","arm_controller"]
      },
      render_controllers: ["controller.render.drowned"]
    },
    body: {}
  },
  "entity/throwing_stone.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:throwing_stone",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/throwing_stone"},
      scripts: {"scale":"0.125"},
      geometry: {"default":"geometry.block"},
      render_controllers: ["controller.render.tnt"]
    },
    body: {}
  },
  "entity/thrown_ash_pufferfish.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:thrown_ash_pufferfish",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/ash_pufferfish"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/thrown_bomb.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:thrown_bomb",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/throwable_bomb"},
      geometry: {"default":"geometry.item_sprite"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboard"},
      scripts: {"animate":["flying"]}
    },
    body: {}
  },
  "entity/thunder_ball.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:thunder_ball",
    settings: {
      textures: {"default":"textures/entity/thunder_ball"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:thunder_wake_particle"},
      scripts: {"scale":"0.9","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"charged_creeper"}
    },
    body: {}
  },
  "entity/tnt_creeper.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:tnt_creeper",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"creeper","charged":"charged_creeper"},
      textures: {"default":"textures/entity/creeper/tnt_creeper","charged":"textures/entity/creeper/creeper_armor"},
      geometry: {"default":"geometry.creeper.v1.8","charged":"geometry.creeper.charged.v1.8"},
      spawn_egg: {"base_color":"#E25848","overlay_color":"#BC493C"},
      scripts: {
        pre_animation: [
          "variable.wobble = Math.sin(query.swell_amount * 5730) * query.swell_amount * 0.01 + 1.0;",
          "variable.swelling_scale1 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.4 + 1.0) * variable.wobble;",
          "variable.swelling_scale2 = (Math.pow(Math.clamp(query.swell_amount, 0.0, 1.0), 4.0) * 0.1 + 1.0) / variable.wobble;",
          "variable.leg_rot = Math.cos(query.modified_distance_moved * 38.17326) * 80.22 * query.modified_move_speed;",
          "variable.flash = Math.mod(Math.Round(query.swell_amount * 10.0), 2.0);"
        ],
        animate: ["creeper_head_controller","creeper_legs_controller","creeper_swelling_controller"]
      },
      animations: {
        creeper_head: "animation.common.look_at_target",
        creeper_head_controller: "controller.animation.creeper.head",
        creeper_legs: "animation.creeper.legs",
        creeper_legs_controller: "controller.animation.creeper.legs",
        creeper_swelling: "animation.creeper.swelling",
        creeper_swelling_controller: "controller.animation.creeper.swelling"
      },
      render_controllers: ["controller.render.creeper",{"controller.render.creeper_armor":"query.is_powered"}]
    },
    body: {}
  },
  "entity/tnt_snow_man.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:tnt_snow_man",
    settings: {
      materials: {"default":"snow_golem"},
      textures: {"default":"textures/entity/tnt_snow_man"},
      geometry: {"default":"geometry.snowgolem_have_block"},
      animations: {
        move: "animation.snowgolem.move",
        arms: "animation.snowgolem.arms",
        look_at_target: "animation.common.look_at_target"
      },
      spawn_egg: {"base_color":"#EFEFEF","overlay_color":"#E00810"},
      animation_controllers: [{"move":"controller.animation.snowgolem.move"}],
      render_controllers: ["controller.render.tnt_snow_man"]
    },
    body: {}
  },
  "entity/vampire_bat.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:vampire_bat",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/vampire_bat"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.28"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"],
      spawn_egg: {"base_color":"#8B4513","overlay_color":"#CD853F"}
    },
    body: {}
  },
  "entity/vampire_bat_by_boss.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:vampire_bat_by_boss",
    settings: {
      materials: {"default":"bat"},
      textures: {"default":"textures/entity/vampire_bat"},
      geometry: {"default":"geometry.bat"},
      scripts: {"scale":"0.28"},
      animations: {"resting":"animation.bat.resting","flying":"animation.bat.flying"},
      animation_controllers: [{"move":"controller.animation.bat.move"}],
      render_controllers: ["controller.render.bat"]
    },
    body: {}
  },
  "entity/vengeful_ghost.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:vengeful_ghost",
    settings: {
      materials: {"default":"slime_outer"},
      textures: {"default":"textures/entity/vengeful_ghost"},
      geometry: {"default":"geometry.zombie.v1.8"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.vengeful_ghost"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#8C6E6E","overlay_color":"#753C3C"}
    },
    body: {}
  },
  "entity/village_portal.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:village_portal",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/entity/village_portal"},
      geometry: {"default":"geometry.portal"},
      render_controllers: ["controller.render.item_sprite"],
      animations: {"flying":"animation.actor.billboardxz"},
      scripts: {"scale":"2","animate":["flying"]}
    },
    body: {}
  },
  "entity/vindicator_by_boss.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:vindicator_by_boss",
    settings: {
      min_engine_version: "1.8.0",
      materials: {"default":"vindicator"},
      textures: {"default":"textures/entity/vindicator"},
      geometry: {"default":"geometry.vindicator.v1.8"},
      scripts: {"scale":"0.9375","animate":["controller_look_at_target","controller_vindicator_base","controller_riding"]},
      animations: {
        look_at_target_default: "animation.humanoid.look_at_target.default",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming",
        "riding.arms": "animation.vindicator.riding.arms",
        "riding.legs": "animation.vindicator.riding.legs",
        vindicator_base: "animation.vindicator.base",
        vindicator_attack: "animation.vindicator.attack",
        vindicator_walk: "animation.vindicator.walk",
        celebrating: "animation.humanoid.celebrating",
        controller_look_at_target: "controller.animation.humanoid.look_at_target",
        controller_vindicator_base: "controller.animation.vindicator.base",
        controller_riding: "controller.animation.humanoid.riding"
      },
      render_controllers: ["controller.render.vindicator"],
      enable_attachables: true
    },
    body: {}
  },
  "entity/void_whispering_dagger.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:void_whispering_dagger",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/void_whispering_dagger"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/warped_skeleton.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:warped_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/warped_skeleton"},
      geometry: {"default":"geometry.skeleton.wither"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        wither_skeleton_attack: "animation.wither_skeleton.attack"
      },
      animation_controllers: [
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"wither_skeleton_attack":"controller.animation.wither_skeleton.attack"}
      ],
      render_controllers: ["controller.render.wither_skeleton"],
      spawn_egg: {"base_color":"#007A7A","overlay_color":"#1C85A8"}
    },
    body: {}
  },
  "entity/watcher.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:watcher",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/zombie/watcher"},
      geometry: {"default":"geometry.zombie"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#2F703C","overlay_color":"#35602B"}
    },
    body: {}
  },
  "entity/wave_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:wave_energy",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:wave_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/wave_energy_inaccurated.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:wave_energy_inaccurated",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:wave_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/werewolf.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:werewolf",
    settings: {
      materials: {"default":"zombie"},
      textures: {"default":"textures/entity/werewolf"},
      geometry: {"default":"geometry.werewolf"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.werewolf.base_pose",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.werewolf.move",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.werewolf.base_pose",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.werewolf.attack",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.werewolf.attack0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"swimming":"controller.animation.humanoid.swimming"}
      ],
      render_controllers: ["controller.render.zombie"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#727272","overlay_color":"#AD0000"}
    },
    body: {}
  },
  "entity/winter_energy.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:winter_energy",
    settings: {
      textures: {"default":"textures/entity/winter_energy"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:everlasting_winter_wake_particle"},
      scripts: {"scale":"0.8","animate":["fly","wake"]},
      animations: {"fly":"animation.energy_ball.fly","wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/wither_cloud.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:wither_cloud",
    settings: {
      textures: {"default":"textures/entity/empty"},
      geometry: {"default":"geometry.energy_ball_v2"},
      particle_effects: {"wake":"dec:wither_cloud_wake_particle"},
      scripts: {"animate":["wake"]},
      animations: {"wake":"animation.energy_ball.wake"},
      render_controllers: ["controller.render.spots"],
      materials: {"default":"husk"}
    },
    body: {}
  },
  "entity/wither_skeleton.v1.0.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "minecraft:wither_skeleton",
    settings: {
      materials: {"default":"skeleton"},
      textures: {"default":"textures/entity/skeleton/wither_skeleton"},
      geometry: {"default":"geometry.skeleton.wither"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        wither_skeleton_attack: "animation.wither_skeleton.attack"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"wither_skeleton_attack":"controller.animation.wither_skeleton.attack"}
      ],
      render_controllers: ["controller.render.wither_skeleton"],
      spawn_egg: {"texture":"spawn_egg","texture_index":29}
    },
    body: {}
  },
  "entity/wood_dart.entity.json": {
    version: "1.10.0",
    kind: "minecraft:client_entity",
    id: "dec:wood_dart",
    settings: {
      materials: {"default":"snowball"},
      textures: {"default":"textures/items/wood_dart"},
      geometry: {"default":"geometry.dart"},
      render_controllers: ["controller.render.arrow"],
      animations: {"flying":"animation.facing.direct","spining":"animation.dart.spin"},
      scripts: {
        animate: ["flying","spining"],
        pre_animation: [
          "variable.shake = query.shake_time - query.frame_alpha;",
          "variable.shake_power = variable.shake > 0.0 ? -Math.sin(variable.shake * 200.0) * variable.shake : 0.0;"
        ]
      }
    },
    body: {}
  },
  "entity/zombie_fish.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:zombie_fish",
    settings: {
      materials: {"default":"salmon"},
      textures: {"default":"textures/entity/fish/zombie_fish"},
      geometry: {"default":"geometry.salmon"},
      scripts: {
        pre_animation: [
          "variable.ZRot = !query.is_in_water ? Math.cos((query.time_stamp + query.frame_alpha) * 14.32) * 90 : 0.0;",
          "variable.AnimationAmountBlend = Math.lerp(variable.AnimationAmountPrev, variable.AnimationAmount, query.frame_alpha);"
        ]
      },
      animations: {"flop":"animation.salmon.flop","swim":"animation.salmon.swim"},
      animation_controllers: [{"general":"controller.animation.fish.general"}],
      render_controllers: ["controller.render.salmon"],
      spawn_egg: {"base_color":"#30616E","overlay_color":"#823B31"}
    },
    body: {}
  },
  "entity/zombie_summoner.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:zombie_summoner",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/zombie_summoner"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#2F703C","overlay_color":"#284736"}
    },
    body: {}
  },
  "entity/zombie_warrior.entity.json": {
    version: "1.8.0",
    kind: "minecraft:client_entity",
    id: "dec:zombie_warrior",
    settings: {
      materials: {"default":"husk"},
      textures: {"default":"textures/entity/zombie/zombie_warrior"},
      geometry: {"default":"geometry.zombie.husk"},
      scripts: {
        pre_animation: [
          "variable.tcos0 = (Math.cos(query.modified_distance_moved * 38.17) * query.modified_move_speed / variable.gliding_speed_value) * 57.3;",
          "variable.tcos1 = -variable.tcos0;",
          "variable.attack_body_rot_y = Math.sin(Math.sqrt(variable.attack_time) * 360.0) * 11.46;",
          "variable.cos_attack_body_rot_y = Math.cos(variable.attack_body_rot_y);",
          "variable.sin_attack_body_rot_y = Math.sin(variable.attack_body_rot_y);",
          "variable.internal_swim_pos = Math.mod(query.modified_distance_moved, 26.0);",
          "variable.attack = Math.sin((1.0 - (1.0 - variable.attack_time) * (1.0 - variable.attack_time)) * 180.0) * 57.3;",
          "variable.attack2 = Math.sin(variable.attack_time * 180.0) * 57.3;",
          "variable.z_bob = Math.cos(query.life_time * 103.13244) * 2.865 + 2.865;",
          "variable.x_bob = Math.sin(query.life_time * 76.776372) * 2.865;"
        ]
      },
      animations: {
        humanoid_big_head: "animation.humanoid.big_head",
        humanoid_base_pose: "animation.humanoid.base_pose.v1.0",
        look_at_target_default: "animation.humanoid.look_at_target.default.v1.0",
        look_at_target_gliding: "animation.humanoid.look_at_target.gliding.v1.0",
        look_at_target_swimming: "animation.humanoid.look_at_target.swimming.v1.0",
        move: "animation.humanoid.move.v1.0",
        "riding.arms": "animation.humanoid.riding.arms.v1.0",
        "riding.legs": "animation.humanoid.riding.legs.v1.0",
        holding: "animation.humanoid.holding.v1.0",
        brandish_spear: "animation.humanoid.brandish_spear.v1.0",
        charging: "animation.humanoid.charging.v1.0",
        "attack.rotations": "animation.humanoid.attack.rotations.v1.0",
        sneaking: "animation.humanoid.sneaking.v1.0",
        bob: "animation.humanoid.bob.v1.0",
        damage_nearby_mobs: "animation.humanoid.damage_nearby_mobs.v1.0",
        bow_and_arrow: "animation.humanoid.bow_and_arrow.v1.0",
        swimming: "animation.humanoid.swimming.v1.0",
        use_item_progress: "animation.humanoid.use_item_progress.v1.0",
        zombie_attack_bare_hand: "animation.zombie.attack_bare_hand",
        zombie_swimming: "animation.zombie.swimming"
      },
      animation_controllers: [
        {"humanoid_baby_big_head":"controller.animation.humanoid.baby_big_head"},
        {"humanoid_base_pose":"controller.animation.humanoid.base_pose"},
        {"look_at_target":"controller.animation.humanoid.look_at_target"},
        {"move":"controller.animation.humanoid.move"},
        {"riding":"controller.animation.humanoid.riding"},
        {"holding":"controller.animation.humanoid.holding"},
        {"brandish_spear":"controller.animation.humanoid.brandish_spear"},
        {"charging":"controller.animation.humanoid.charging"},
        {"attack":"controller.animation.humanoid.attack"},
        {"sneaking":"controller.animation.humanoid.sneaking"},
        {"bob":"controller.animation.humanoid.bob"},
        {"damage_nearby_mobs":"controller.animation.humanoid.damage_nearby_mobs"},
        {"bow_and_arrow":"controller.animation.humanoid.bow_and_arrow"},
        {"swimming":"controller.animation.humanoid.swimming"},
        {"use_item_progress":"controller.animation.humanoid.use_item_progress"},
        {"zombie_attack_bare_hand":"controller.animation.zombie.attack_bare_hand"},
        {"zombie_swimming":"controller.animation.zombie.swimming"}
      ],
      render_controllers: ["controller.render.husk"],
      enable_attachables: true,
      spawn_egg: {"base_color":"#157200","overlay_color":"#1D4916"}
    },
    body: {}
  }
};
