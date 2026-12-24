/** dec:bullet_by_ghost_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_ghost_flintlock",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:egg",
    scripts: {"animate":["spawn"]},
    animations: {"spawn":"animation.playsound_random_explode"}
  },
  base: {
    type_family: {"family":["bullet_by_ghost_flintlock"]},
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":19,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 3.6,
      gravity: 0.01,
      inertia: 1,
      liquid_inertia: 0.9,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 0,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      randomize: [
        {"weight":7,"add":{"component_groups":["minecraft:despawn"]}},
        {
          weight: 3,
          queue_command: {"command":["summon dec:friendly_little_soul ~~~","particle dec:ghost_spurt_particle ~~1~"]},
          add: {"component_groups":["minecraft:despawn"]}
        }
      ]
    }
  }
};
