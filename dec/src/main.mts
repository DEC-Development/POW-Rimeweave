// 所有注册均通过 SDK 静态声明，资源 ID 保持 dec 命名空间。
import "./content.mts";
import { events, hud, system, world } from "@dec-development/rimeweave/runtime";
import { heldTotems } from "./items/magic/totems.mts";
import { tickMist, forgetMist } from "./events/mistvale.mts";
import { tickNight } from "./events/night.mts";
import { hurtArmor } from "./player/equipment.mts";
import { magicHud } from "./player/hud.mts";
import { tickPlayer, forgetPlayer } from "./player/tick.mts";
import { orientBlock } from "./blocks/contact.mts";
import { useMistGate } from "./blocks/mist-portal.mts";
import { bossBarriers } from "./entities/boss-barrier.mts";
import { onDeath, onMeleeHit } from "./entities/combat.mts";

hud.mount(magicHud);
const barriers = bossBarriers(world);
if (events.entity.load.supported) events.entity.load.subscribe(barriers.watch);
if (events.entity.spawn.supported) events.entity.spawn.subscribe(barriers.watch);
if (events.entity.death.supported) {
  events.entity.death.subscribe(({ entity, cause }) =>
    barriers.death(entity.id, entity.typeId, cause),
  );
  events.entity.death.subscribe(onDeath);
}
if (events.entity.hurt.after.supported) events.entity.hurt.after.subscribe(onMeleeHit);
if (events.player.join.supported)
  events.player.join.subscribe(({ player }) => {
    const joined = world.getPlayer(player.id);
    if (joined) barriers.join(joined);
  });

if (events.block.interact.before.supported) events.block.interact.before.subscribe(useMistGate);

// 放置事件携带真正的玩家，朝向计算不会选到旁观者。
events.block.place.after.subscribe(({ player, block }) => {
  if (world.isLocalType(block.typeId)) orientBlock(block, world.getPlayer(player.id));
});
events.player.leave.subscribe(({ player }) => {
  forgetPlayer(player.id);
  forgetMist(player.id);
});
events.entity.hurt.after.subscribe(({ entity }) => {
  const player = world.getPlayer(entity.id);
  if (player) hurtArmor(player);
});

let tick = 0;
system.runInterval(() => {
  tick++;
  if (tick % 5 === 0) barriers.tick(tick);
  if (tick % 100 === 0) tickNight(tick);
  for (const player of world.getPlayers()) {
    tickPlayer(player, tick);
    if (tick % 10 === 0) tickMist(player);
    if (tick % 20 === 0) heldTotems(player, tick);
  }
}, 1);
