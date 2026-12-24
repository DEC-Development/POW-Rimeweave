/** dec:storm_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:storm_energy",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:a": {
      projectile: {
        onHit: {"impact_damage":{"damage":4,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
        power: 0.08,
        gravity: 0.01,
        inertia: 1.01,
        liquid_inertia: 1.3,
        anchor: 1,
        offset: [0,0,0],
        semirandomdiffdamage: true,
        uncertaintyBase: 0,
        uncertaintyMultiplier: 0,
        reflectOnHurt: true
      }
    },
    "minecraft:b": {
      projectile: {
        onHit: {"impact_damage":{"damage":4,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
        power: 0.1,
        gravity: 0.01,
        inertia: 1,
        liquid_inertia: 1.3,
        anchor: 1,
        offset: [0,0,0],
        semirandomdiffdamage: true,
        uncertaintyBase: 0,
        uncertaintyMultiplier: 0,
        reflectOnHurt: true
      }
    },
    "minecraft:c": {
      projectile: {
        onHit: {"impact_damage":{"damage":4,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
        power: 0.2,
        gravity: 0.01,
        inertia: 1,
        liquid_inertia: 1.3,
        anchor: 1,
        offset: [0,0,0],
        semirandomdiffdamage: true,
        uncertaintyBase: 0,
        uncertaintyMultiplier: 0,
        reflectOnHurt: true
      }
    },
    "minecraft:d": {
      projectile: {
        onHit: {"impact_damage":{"damage":4,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
        power: 0.3,
        gravity: 0.01,
        inertia: 1,
        liquid_inertia: 1.3,
        anchor: 1,
        offset: [0,0,0],
        semirandomdiffdamage: true,
        uncertaintyBase: 0,
        uncertaintyMultiplier: 0,
        reflectOnHurt: true
      }
    },
    "minecraft:e": {
      projectile: {
        onHit: {"impact_damage":{"damage":4,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
        power: 0.4,
        gravity: 0.01,
        inertia: 1,
        liquid_inertia: 1.3,
        anchor: 1,
        offset: [0,0,0],
        semirandomdiffdamage: true,
        uncertaintyBase: 0,
        uncertaintyMultiplier: 0,
        reflectOnHurt: true
      }
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:c"]}},
    "minecraft:a": {"add":{"component_groups":["minecraft:a"]},"remove":{"component_groups":["minecraft:c"]}},
    "minecraft:b": {"add":{"component_groups":["minecraft:b"]},"remove":{"component_groups":["minecraft:c"]}},
    "minecraft:d": {"add":{"component_groups":["minecraft:d"]},"remove":{"component_groups":["minecraft:c"]}},
    "minecraft:e": {"add":{"component_groups":["minecraft:e"]},"remove":{"component_groups":["minecraft:c"]}}
  }
};
