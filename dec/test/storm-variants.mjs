/** 将风暴能量的四档发射参数编译成独立实体，避免运行时依赖旧版实体事件参数。 */
export function writeStormVariants(output, behaviorPrefix, resourcePrefix, projectiles) {
  const suffixes = ["a", "b", "d", "e"];
  for (const suffix of suffixes) {
    const id = `storm_energy_${suffix}`;
    const plan = projectiles.find(projectile => projectile.id === id);
    if (!plan) throw Error("缺少风暴能量声明: " + id);
    const projectile = {
      onHit: { impact_damage: { damage: plan.damage, knockback: true, catchFire: false, semirandomdiffdamage: false } },
      power: plan.speed, gravity: plan.gravity, inertia: plan.inertia, liquid_inertia: plan.liquidInertia,
      anchor: 1, offset: [0, 0, 0], semirandomdiffdamage: true,
      uncertaintyBase: 0, uncertaintyMultiplier: 0, reflectOnHurt: true,
    };
    const behavior = {
      format_version: "1.12.0",
      "minecraft:entity": {
        description: { identifier: "dec:" + id, runtime_identifier: "minecraft:egg", is_spawnable: false,
          is_summonable: true, is_experimental: false },
        components: {
          "minecraft:collision_box": { width: 0.31, height: 0.31 },
          "minecraft:explode": { fuseLength: 5, fuseLit: true, power: 0, causesFire: false },
          "minecraft:pushable": { is_pushable: false, is_pushable_by_piston: true },
          "minecraft:projectile": projectile,
        },
      },
    };
    const client = {
      format_version: "1.10.0",
      "minecraft:client_entity": { description: {
        identifier: "dec:" + id,
        textures: { default: "textures/entity/empty" }, geometry: { default: "geometry.energy_ball_v2" },
        particle_effects: { wake: "dec:wave_wake_particle" }, scripts: { animate: ["wake"] },
        animations: { wake: "animation.energy_ball.wake" },
        render_controllers: ["controller.render.spots"], materials: { default: "husk" },
      } },
    };
    output[behaviorPrefix + "entities/" + id + ".json"] = JSON.stringify(behavior, null, 2);
    output[resourcePrefix + "entity/" + id + ".entity.json"] = JSON.stringify(client, null, 2);
  }
}
