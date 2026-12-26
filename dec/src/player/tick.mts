import { world, type Player } from "@dec-development/rimeweave/runtime";
import { combo, score, setScore, recoveryDelay } from "./stats.mts";
import { reduceEquippedCooldowns } from "./accessories.mts";
import { tickRing, forgetRing } from "../items/magic/rings.mts";
import { stopStrikes } from "../combat/melee.mts";
import { periodicArmor } from "./equipment.mts";
import { setHeartLevel } from "./hearts.mts";
import { stepOn } from "../blocks/contact.mts";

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

  if (below && world.isLocalType(below.typeId)) {
    const key = below.typeId + JSON.stringify(below.position);
    if (clock.step !== key) {
      clock.step = key;
      stepOn(p, below);
    }
  } else clock.step = undefined;
}
