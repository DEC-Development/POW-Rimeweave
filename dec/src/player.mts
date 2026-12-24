import {
  world,
  vec,
  type Player,
  type BlockSnapshot,
  type ItemSnapshot,
  type Dimension,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import { reduceEquippedCooldowns } from "./accessories.mts";
import { tickRing, forgetRing } from "./items/magic/rings.mts";
import { stopStrikes } from "./combat.mts";
import { periodicArmor } from "./equipment.mts";
import { recoveryDelay } from "./logic.mts";
import { setHeartLevel } from "./hearts.mts";
import { stepOn } from "./blocks/contact.mts";

const qualified = (id: string) => (id.includes(":") ? id : "minecraft:" + id);
const javaSounds: Record<string, string> = {
  "mob.warden.roar": "entity.warden.roar",
  "random.eat": "entity.generic.eat",
  "dig.snow": "block.snow.break",
  "break.amethyst_block": "block.amethyst_block.break",
  "game.player.attack.strong": "entity.player.attack.strong",
  "conduit.activate": "block.conduit.activate",
  "vault.insert_item": "block.vault.insert_item",
  "fire.fire": "block.fire.ambient",
  "mob.blaze.shoot": "entity.blaze.shoot",
  "mob.snowgolem.shoot": "entity.snow_golem.shoot",
  "liquid.water": "block.water.ambient",
  "random.anvil_break": "block.anvil.destroy",
  "random.anvil_land": "block.anvil.land",
  "dig.gravel": "block.gravel.break",
  "random.fuse": "entity.tnt.primed",
  "mob.sheep.shear": "entity.sheep.shear",
  "random.explode": "entity.generic.explode",
  "mob.drowned.say": "entity.drowned.ambient",
};

export function sound(dim: Dimension, pos: Vector3, id: string, volume = 1) {
  const name = javaSounds[id];
  if (name) dim.playSound({ java: qualified(name), bedrock: id }, pos, { volume });
}
export function particle(dim: Dimension, pos: Vector3, id: `${string}:${string}`) {
  // Java 端可能没有基岩资源包中的发射器。缺失特效不能中断扣费和命中结算。
  try {
    world.spawnParticle(id, { ...pos, dimension: dim.id });
  } catch {
    /* 资源由客户端提供，玩法可独立执行。 */
  }
}
export function consume(player: Player, id: string) {
  if (player.gameMode !== "creative") player.inventory?.take(id, 1);
}
export function mana(player: Player) {
  return score(player, "magicpoint");
}
export function combo(player: Player) {
  return score(player, "skill_count");
}
export function wet(player: Player) {
  return (
    player.movement.swimming ||
    ["minecraft:water", "minecraft:flowing_water"].includes(
      player.dimension.getBlock(player.position)?.typeId ?? "",
    ) ||
    player.dimension.isRainingAt?.(player.position) === true
  );
}
export function place(
  item: ItemSnapshot,
  p: Player,
  block: BlockSnapshot,
  id: string,
  substrates: string[],
  entity = false,
) {
  const ground = block.typeId === "minecraft:grass_block" ? "minecraft:grass" : block.typeId;
  if (
    substrates.length &&
    !substrates.some((v) => qualified(v) === ground || qualified(v) === block.typeId)
  )
    return;
  const pos = vec.of(block.x, block.y + 1, block.z);
  if (p.dimension.getBlock(pos)?.typeId !== "minecraft:air") return;
  if (entity) p.dimension.spawnEntity(id, pos);
  else p.dimension.setBlock(pos, id);
  consume(p, item.typeId);
}
const defaults: Record<string, number> = {
  magicpoint: 20,
  maxmagic: 20,
  magicgain: 0,
  skill_count: 0,
};
export function score(p: Player, key: string) {
  return p.data.get<number>("dec." + key) ?? defaults[key] ?? 0;
}
export function setScore(p: Player, key: string, n: number) {
  p.data.set("dec." + key, n);
}
interface PlayerClock {
  gap: number;
  elapsed: number;
  previous: number;
  step?: string;
  hand?: string;
}
const clocks = new Map<string, PlayerClock>();

export function forgetPlayer(id: string) {
  clocks.delete(id);
  forgetRing(id);
  stopStrikes(id);
}
export function tickPlayer(p: Player, tick: number) {
  const initial = score(p, "magicpoint"),
    mana = periodicArmor(p, tick, initial),
    max = score(p, "maxmagic");
  if (initial !== mana) setScore(p, "magicpoint", mana);
  const clock: PlayerClock = clocks.get(p.id) ?? { gap: 60, elapsed: 0, previous: mana };
  if (!clocks.has(p.id)) {
    clocks.set(p.id, clock);
    for (const tag of ["dead_wood_rapier_skill", "thunder_rapier_skill"])
      if (p.tags.includes(tag)) p.removeTag(tag);
    const tag = p.tags.find((t) => /^hpl[1-8]$/.test(t));
    setHeartLevel(p, p.data.get<number>("dec.heartLevel") ?? (tag ? Number(tag.slice(3)) : 1));
  }
  const hand = p.selectedSlot + "/" + (p.equipment.get("mainhand")?.typeId ?? "air");
  if (clock.hand !== undefined && clock.hand !== hand && combo(p) !== 0)
    setScore(p, "skill_count", 0);
  clock.hand = hand;
  tickRing(p.id);
  if (tick % 20 === 0) reduceEquippedCooldowns(p);
  if (mana < max) {
    if (clock.gap <= 0) {
      setScore(p, "magicpoint", mana + 1);
      clock.gap = recoveryDelay(score(p, "magicgain"), clock.elapsed);
    } else clock.gap--;
    clock.elapsed++;
  } else {
    clock.elapsed = 0;
    clock.gap = 60;
  }
  if (clock.previous > mana) clock.elapsed = 0;
  clock.previous = mana;
  const feet = p.position;
  const pos = { ...feet, y: feet.y - 0.05 };
  const below = p.dimension.getBlock(pos);

  if (below && below.typeId.startsWith("dec:")) {
    const key = below.typeId + JSON.stringify(below.position);
    if (clock.step !== key) {
      clock.step = key;
      stepOn(p, below);
    }
  } else clock.step = undefined;
}
