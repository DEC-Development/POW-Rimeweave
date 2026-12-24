/** dec:spots_by_sword 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:spots_by_sword",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:egg",
    scripts: {"animate":["ticking"]},
    animations: {"ticking":"controller.animation.particle_fire_wake"}
  },
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":14,"knockback":false,"catchFire":true,"destroy_on_hit":false},
        stick_in_ground: {"shake_time":0.02},
        definition_event: {"event_trigger":{"event":"minecraft:despawn","target":"self"}},
        catch_fire: {"fireAffectedByGriefing":true}
      },
      power: 1.5,
      gravity: 0,
      liquid_inertia: 0.95,
      inertia: 1.05,
      anchor: 1,
      offset: [0,0,0],
      destroy_on_hurt: false,
      uncertaintyBase: 1.7,
      uncertaintyMultiplier: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {"minecraft:despawn":{"add":{"component_groups":["minecraft:despawn"]}}}
};
