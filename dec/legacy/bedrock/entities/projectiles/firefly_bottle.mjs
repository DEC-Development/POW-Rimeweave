/** dec:firefly_bottle 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:firefly_bottle",
  version: "1.8.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.1,"height":0.1},
    projectile: {
      onHit: {
        impact_damage: {"damage":1,"knockback":true,"semirandomdiffdamage":false,"destroyonhit":false},
        definition_event: {"affectProjectile":true,"eventTrigger":{"event":"minecraft:explode","target":"self"}},
        grant_xp: {"minXP":6,"maxXP":18}
      },
      power: 0.5,
      gravity: 0.05,
      angle_offset: -20,
      hit_sound: "glass"
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:exploding":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      add: {"component_groups":["minecraft:exploding"]},
      queue_command: {
        command: [
          "fill ~-2 ~-2 ~-2 ~2 ~2 ~2 firefly_bush replace deadbush",
          "fill ~-2 ~-2 ~-2 ~2 ~2 ~2 firefly_bush replace bush",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~",
          "particle minecraft:firefly_particle ~~~"
        ]
      }
    }
  }
};
