import { events, world, type Player } from "@dec-development/rimeweave/runtime";
import { combo, mana, score, setScore, recoveryDelay } from "./stats.mts";
import { reduceEquippedCooldowns } from "./accessories.mts";
import { tickRing, forgetRing } from "../items/magic/rings.mts";
import { resetDiamondStaff } from "../items/magic/staffs.mts";
import { stopStrikes } from "../combat/melee.mts";
import { periodicArmor } from "./equipment.mts";
import { restoreHeartLevel } from "./hearts.mts";
import { stepOn } from "../blocks/contact.mts";

interface PlayerClock {
  gap: number;
  elapsed: number;
  previous: number;
  step?: string;
  hand?: string;
  mode?: Player["gameMode"];
}
const clocks = new Map<string, PlayerClock>();

export function forgetPlayer(id: string) {
  clocks.delete(id);
  forgetRing(id);
  resetDiamondStaff(id);
  stopStrikes(id);
}

// 即时重生时，玩家列表中可能没有死亡的那一刻。
if (events.entity.death.supported)
  events.entity.death.subscribe(({ entity }) => {
    if (clocks.has(entity.id)) forgetPlayer(entity.id);
  });

export function tickPlayer(p: Player, tick: number) {
  if (p.isAlive === false) {
    if (clocks.has(p.id)) forgetPlayer(p.id);
    return;
  }
  const initial = mana(p);
  let clock = clocks.get(p.id);
  if (!clock) {
    clock = { gap: 60, elapsed: 0, previous: initial };
    clocks.set(p.id, clock);
    for (const tag of ["dead_wood_rapier_skill", "thunder_rapier_skill"])
      if (p.tags.includes(tag)) p.removeTag(tag);
    restoreHeartLevel(p);
  }
  // 归档中的追击、传送和监测器都以 gaming 选取实际参与游戏的玩家。
  const mode = p.gameMode;
  if (clock.mode !== mode) {
    const active = mode === "survival" || mode === "adventure";
    if (active && !p.tags.includes("gaming")) p.addTag("gaming");
    if (!active && p.tags.includes("gaming")) p.removeTag("gaming");
    clock.mode = mode;
  }
  const hand = p.selectedSlot + "/" + (p.equipment.get("mainhand")?.typeId ?? "air");
  if (clock.hand !== hand) {
    resetDiamondStaff(p.id);
    if (combo(p) !== 0) setScore(p, "skill_count", 0);
  }
  clock.hand = hand;
  tickRing(p.id);
  if (tick % 20 === 0) reduceEquippedCooldowns(p);

  // 用上刻结算值和本刻穿戴回魔前的值比较，避免补回的 1 点掩盖扣费。
  const spent = initial < clock.previous;
  if (spent) clock.elapsed = 0;
  let current = periodicArmor(p, tick, initial);
  const max = score(p, "maxmagic");
  if (current < max) {
    if (clock.gap <= 0) {
      current++;
      clock.gap = recoveryDelay(score(p, "magicgain"), clock.elapsed);
    } else clock.gap--;
    if (!spent) clock.elapsed++;
  }
  if (current >= max) {
    clock.elapsed = 0;
    clock.gap = 60;
  }
  if (current !== initial) setScore(p, "magicpoint", current);
  clock.previous = current;

  const feet = p.position;
  const pos = { ...feet, y: feet.y - 0.05 };
  const below = p.dimension.getBlock(pos);

  if (below && world.isLocalType(below.typeId)) {
    const key = below.typeId + JSON.stringify(below.position);
    if (clock.step !== key) {
      clock.step = key;
      stepOn(p, below);
    }
  } else clock.step = undefined;
}
