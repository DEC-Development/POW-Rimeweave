/** dec:ice_fallblock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_fallblock",
  version: "1.8.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    type_family: {"family":["ice_fallblock","frozen"]},
    explode: {
      fuseLength: 12,
      fuseLit: true,
      power: 3,
      causesFire: true,
      fireAffectedByGriefing: true,
      destroyAffectedByGriefing: true
    },
    physics: {},
    scale: {"value":1},
    collision_box: {"width":0.4,"height":0.4},
    projectile: {
      onHit: {"definition_event":{"affectProjectile":true,"eventTrigger":{"event":"minecraft:explode","target":"self"}}},
      power: 0.8,
      gravity: 0.05,
      inertia: 1,
      uncertaintyBase: 0,
      uncertaintyMultiplier: 0,
      anchor: 1,
      reflectOnHurt: true,
      catchFire: true
    }
  },
  groups: {
    "minecraft:exploding": {
      explode: {
        fuseLength: 0,
        fuseLit: true,
        breaks_blocks: false,
        power: 6,
        causesFire: true,
        fireAffectedByGriefing: true,
        destroyAffectedByGriefing: true
      }
    }
  },
  events: {
    "minecraft:explode": {"add":{"component_groups":["minecraft:exploding"]}},
    "dec:tp": {"queue_command":{"command":["tp @s ~ ~52 ~"]}}
  }
};
