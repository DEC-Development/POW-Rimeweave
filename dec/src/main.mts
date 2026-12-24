// 所有注册均通过 SDK 静态声明，资源 ID 保持 dec 命名空间。
import "./content.mts";
import "./recipes/index.mts";
import { events, system, world } from "@dec-development/rimeweave/runtime";
import { heldTotems } from "./items/magic/totems.mts";
import { tickNight } from "./items/supplies/night_event_items.mts";
import { hurtArmor } from "./equipment.mts";
import { tickPlayer, forgetPlayer } from "./player.mts";
import { orientBlock } from "./blocks/contact.mts";
import { bossBarriers, isBarrierBoss } from "./boss-barrier.mts";
import { onDeath, onMeleeHit } from "./entity-life.mts";

const barriers = bossBarriers(world);
const pendingBosses = new Map<string, number>();
const watchBoss = ({ entity }: { entity: { id: string; typeId: string } }) => {
  // 某些加载器先通知加载，再把实体放进世界注册表。
  if (isBarrierBoss(entity.typeId)) pendingBosses.set(entity.id, 20);
};
if (events.entity.load.supported) events.entity.load.subscribe(watchBoss);
else if (events.entity.spawn.supported) events.entity.spawn.subscribe(watchBoss);
if (events.entity.death.supported)
  events.entity.death.subscribe(({ entity, cause }) =>
    barriers.death(entity.id, entity.typeId, cause),
  );
if (events.entity.death.supported) events.entity.death.subscribe(onDeath);
if (events.entity.hurt.after.supported) events.entity.hurt.after.subscribe(onMeleeHit);
if (events.player.join.supported)
  events.player.join.subscribe(({ player }) => {
    const joined = world.getPlayer(player.id);
    if (joined) barriers.join(joined);
  });

// 放置事件携带真正的玩家，朝向计算不会选到旁观者。
events.block.place.after.subscribe(({ player, block }) => {
  if (block.typeId.startsWith("dec:")) orientBlock(block, world.getPlayer(player.id));
});
events.player.leave.subscribe(({ player }) => forgetPlayer(player.id));
events.entity.hurt.after.subscribe(({ entity }) => {
  const player = world.getPlayer(entity.id);
  if (player) hurtArmor(player);
});
let tick = 0;
system.runInterval(() => {
  tick++;
  if (tick % 5 === 0) {
    for (const [id, left] of pendingBosses) {
      const loaded = world.getEntity(id);
      if (loaded) {
        barriers.load(loaded);
        pendingBosses.delete(id);
      } else if (left <= 1) pendingBosses.delete(id);
      else pendingBosses.set(id, left - 1);
    }
    barriers.tick(tick);
  }
  if (tick % 100 === 0) tickNight(tick);
  for (const player of world.getPlayers()) {
    tickPlayer(player, tick);
    if (tick % 20 === 0) heldTotems(player, tick);
  }
}, 1);
