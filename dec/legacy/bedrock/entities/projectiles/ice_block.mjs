/** dec:ice_block 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_block",
  version: "1.8.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    type_family: {"family":["ice_block","frozen","remove_on_hit"]},
    explode: {
      fuseLength: 12,
      fuseLit: true,
      power: 4,
      causesFire: true,
      fireAffectedByGriefing: true,
      destroyAffectedByGriefing: true
    },
    physics: {},
    scale: {"value":1},
    collision_box: {"width":0.8,"height":0.8},
    projectile: {
      onHit: {
        impact_damage: {"damage":15,"knockback":true},
        particle_on_hit: {
          particle_type: "snowballpoof",
          particle_color: "#FF664D59",
          num_particles: 12,
          on_entity_hit: true,
          on_other_hit: true
        }
      },
      power: 1,
      gravity: 0.05,
      inertia: 1,
      hitSound: "glass",
      particle_color: "#FF664D59",
      uncertaintyBase: 0.5,
      uncertaintyMultiplier: 1,
      anchor: 1,
      offset: [0,0.75,0],
      reflectOnHurt: false
    }
  },
  groups: {
    small: {
      projectile: {
        onHit: {
          impact_damage: {"damage":15,"knockback":true},
          particle_on_hit: {
            particle_type: "snowballpoof",
            particle_color: "#87AFFFFF",
            num_particles: 12,
            on_entity_hit: true,
            on_other_hit: true
          },
          mob_effect: {"effect":"slowness","durationeasy":90,"durationnormal":90,"durationhard":90,"amplifier":1}
        },
        power: 1,
        gravity: 0.05,
        inertia: 1,
        hitSound: "glass",
        particle_color: "#FF664D59",
        uncertaintyBase: 0.5,
        uncertaintyMultiplier: 1,
        anchor: 1,
        offset: [0,0.75,0],
        reflectOnHurt: false
      },
      environment_sensor: {"triggers":{"filters":{"test":"in_water","operator":"==","value":true},"event":"minecraft:explode"}}
    },
    medium: {
      scale: {"value":1.5},
      projectile: {
        onHit: {
          impact_damage: {"damage":20,"knockback":true},
          particle_on_hit: {
            particle_type: "snowballpoof",
            particle_color: "#FF664D59",
            num_particles: 12,
            on_entity_hit: true,
            on_other_hit: true
          }
        },
        power: 1,
        gravity: 0.05,
        inertia: 1,
        hitSound: "glass",
        particle_color: "#FF664D59",
        uncertaintyBase: 0.5,
        uncertaintyMultiplier: 1,
        anchor: 1,
        offset: [0,0.75,0],
        reflectOnHurt: false
      },
      environment_sensor: {"triggers":{"filters":{"test":"in_water","operator":"==","value":true},"event":"minecraft:explode2"}}
    },
    big: {
      scale: {"value":2},
      projectile: {
        onHit: {
          impact_damage: {"damage":30,"knockback":true},
          particle_on_hit: {
            particle_type: "snowballpoof",
            particle_color: "#FF664D59",
            num_particles: 12,
            on_entity_hit: true,
            on_other_hit: true
          }
        },
        power: 1,
        gravity: 0.05,
        inertia: 1,
        hitSound: "glass",
        particle_color: "#FF664D59",
        uncertaintyBase: 0.5,
        uncertaintyMultiplier: 1,
        anchor: 1,
        offset: [0,0.75,0],
        reflectOnHurt: false
      }
    },
    "minecraft:exploding": {
      explode: {
        fuseLength: 0,
        fuseLit: true,
        breaks_blocks: false,
        power: 4,
        causesFire: true,
        fireAffectedByGriefing: true,
        destroyAffectedByGriefing: true
      }
    },
    "minecraft:exploding2": {
      explode: {
        fuseLength: 0,
        fuseLit: true,
        breaks_blocks: false,
        power: 7,
        causesFire: true,
        fireAffectedByGriefing: true,
        destroyAffectedByGriefing: true
      }
    },
    "minecraft:exploding3": {
      explode: {
        fuseLength: 0,
        fuseLit: true,
        breaks_blocks: false,
        power: 10,
        causesFire: true,
        fireAffectedByGriefing: true,
        destroyAffectedByGriefing: true
      }
    }
  },
  events: {
    small: {"add":{"component_groups":["small"]}},
    medium: {"add":{"component_groups":["medium"]}},
    big: {"add":{"component_groups":["big"]}},
    "minecraft:explode": {"add":{"component_groups":["minecraft:exploding"]}},
    "minecraft:explode2": {"add":{"component_groups":["minecraft:exploding2"]}},
    "minecraft:explode3": {"add":{"component_groups":["minecraft:exploding3"]}}
  }
};
