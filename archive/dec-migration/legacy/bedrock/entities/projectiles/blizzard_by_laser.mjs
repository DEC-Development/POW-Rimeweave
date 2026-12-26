/** dec:blizzard_by_laser 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:blizzard_by_laser",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":40,"max_distance":40}},
    collision_box: {"width":0.2,"height":0.2},
    explode: {"fuseLength":10,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        mob_effect: {"effect":"slowness","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":0},
        impact_damage: {"damage":9,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      hit_sound: "bullet.hit",
      power: 0.1,
      gravity: 0.002,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 0,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit_ground","frozen"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
