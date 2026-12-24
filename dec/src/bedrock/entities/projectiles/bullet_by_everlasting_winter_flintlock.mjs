/** dec:bullet_by_everlasting_winter_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_everlasting_winter_flintlock",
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
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":16,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 2.78,
      gravity: 0.03,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      queue_command: {
        command: [
          "summon dec:snow_energy ~~5~",
          "particle dec:everlasting_winter_wake_particle ~~~",
          "playsound random.glass @a ~~~"
        ]
      },
      add: {"component_groups":["minecraft:despawn"]}
    }
  }
};
