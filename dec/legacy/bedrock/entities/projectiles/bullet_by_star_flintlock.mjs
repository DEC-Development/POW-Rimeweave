/** dec:bullet_by_star_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_star_flintlock",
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
        impact_damage: {"damage":12,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 2.5,
      gravity: 0.05,
      inertia: 1.1,
      liquid_inertia: 0.8,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 3.5,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      randomize: [
        {"weight":6,"add":{"component_groups":["minecraft:despawn"]}},
        {
          weight: 4,
          queue_command: {
            command: [
              "damage @e[r=3.5,type=!item] 16 entity_explosion",
              "particle dec:lava_spurt_particle ~~~",
              "particle dec:star_spurt_particle ~~~",
              "playsound random.explode @a ~~~"
            ]
          },
          add: {"component_groups":["minecraft:despawn"]}
        }
      ]
    }
  }
};
