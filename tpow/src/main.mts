import { events, system, world } from "@dec-development/rimeweave/runtime";
import { createBossBarriers } from "../../shared/boss-barrier.mts";
import { ruinStages } from "./ruin-summoners.mts";
import "./worldgen/mistvale-endgame.mts";
import "./entities/magic-puppet.mts";
import "./items/supplies/minerals.mts";

// TPOW 原结界由全队共享三次死亡，切换阶段保留参战者和已用次数。
const nextStage = new Map<string, string | undefined>();
for (const stages of Object.values(ruinStages)) {
  const ids = stages.map(stage => world.typeId(stage));
  ids.forEach((id, index) => nextStage.set(id, ids[index + 1]));
}
const barriers = createBossBarriers(world, nextStage, { namespace: "wb", teamDeathLimit: 3 });
if (events.entity.load.supported) events.entity.load.subscribe(barriers.watch);
if (events.entity.spawn.supported) events.entity.spawn.subscribe(barriers.watch);
if (events.entity.death.supported) events.entity.death.subscribe(({ entity, cause }) =>
  barriers.death(entity.id, entity.typeId, cause),
);
let tick = 0;
system.runInterval(() => barriers.tick(tick += 5), 5);
