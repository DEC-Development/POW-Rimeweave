/** dec:bullet_by_storm_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_storm_flintlock",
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
        impact_damage: {"damage":15,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 2.1,
      gravity: 0.01,
      inertia: 1,
      liquid_inertia: 1.1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:explode": {
      sequence: [
        {
          filters: {"test":"in_water_or_rain","value":true},
          queue_command: {
            command: [
              "damage @e[r=3,type=!item] 14 entity_explosion",
              "particle dec:bubble_spurt_small_particle ~~~",
              "playsound conduit.activate @a ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        }
      ]
    }
  }
};
