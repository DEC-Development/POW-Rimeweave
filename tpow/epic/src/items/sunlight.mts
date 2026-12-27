import { creative } from "@dec-development/rimeweave/creative";
import {
  item,
  type ItemEquipmentEvent,
  type ItemSnapshot,
} from "@dec-development/rimeweave/item";
import { attributes, events, vec, world, type Player } from "@dec-development/rimeweave/runtime";
import { vanillaEffects, vanillaEntities, vanillaItems } from "@dec-development/rimeweave/vanilla";
import { canHit, withSkillUser } from "./sunlight-blazing-sun.mts";
import { brandish, chargedUse, slash } from "./sunlight-sword.mts";

const iron = [vanillaItems.iron_ingot] as const;

export const sun_worshipping_sword = item("sun_worshipping_sword", {
  creative: creative.vanilla("swords"),
  name: "（预告）祭日圣刃",
  texture: "textures/items/sun_worshipping_sword",
  handEquipped: true,
  canDestroyInCreative: false,
  maxStackSize: 1,
  // RW 计入玩家基础攻击 1，原剑附加 12。
  weapon: { attackDamage: 13 },
  tool: {
    kind: "sword",
    tier: "netherite",
    miningSpeed: 1,
    effectiveAgainst: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
    useEfficiency: false,
    enchantability: 0,
  },
  durability: 300,
  durabilityDamageChance: "default",
  repair: { items: iron, rates: [{ items: iron, fraction: 250 / 300 }] },
  // ex_items 只在 attack1/2/3 中扣耐久，没有 on_hit_block。
  wear: { onHit: 0, onMine: 0 },
  tags: ["minecraft:is_sword", "minecraft:netherite_tier"],
  cooldownCategory: "epic:sun_worshipping_sword",
  cooldown: 55,
  use: { durationTicks: 70, movementModifier: 1 },
  onHitEntity: brandish,
  onUse: slash,
  onUseComplete: chargedUse,
});

function setAttack(player: Player, slot: string, equipped: boolean) {
  if (!attributes.get(player, "attackDamage")?.writable) return;
  const id = `sunlight/${slot}`;
  if (equipped) attributes.setModifier(player, "attackDamage", { id, operation: "add", amount: 1 });
  else attributes.removeModifier(player, "attackDamage", id);
}

const armor = {
  maxStackSize: 1,
  durabilityDamageChance: { min: 50, max: 80 },
  onEquip(_item: ItemSnapshot, player: Player, { slot }: ItemEquipmentEvent) {
    setAttack(player, slot, true);
  },
  onUnequip(_item: ItemSnapshot, player: Player, { slot }: ItemEquipmentEvent) {
    setAttack(player, slot, false);
  },
};

// WPB/items/EPIC/armor 的每组减伤依次为百分比和固定值。
const defense = {
  head: { protection: 5, toughness: 3, physical: [4, 1], magic: [3, 1] },
  chest: { protection: 7, toughness: 5, physical: [7, 2], magic: [6, 1] },
  legs: { protection: 6, toughness: 4, physical: [6, 1], magic: [5, 1] },
  feet: { protection: 4, toughness: 3, physical: [3, 1], magic: [2, 0] },
} as const;

export const sunlight_helmet = item("sunlight_helmet", {
  ...armor,
  tags: [
    "comp:use_data_group:tag_:default:_",
    "comp:armor_type:suit_:sunlight:_",
    "comp:armor_protection:5",
    "comp:armor_resilience:3",
    "comp:armor_physical_protection:4",
    "comp:armor_magic_protection:3",
    "comp:armor_physical_reduction:1",
    "comp:armor_magic_reduction:1",
    "comp:attack_addition:1",
  ],
  equipment: {
    slot: "head",
    protection: defense.head.protection,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
  creative: creative.vanilla("helmets"),
  name: "（试验）日光战盔",
  texture: "textures/items/sunlight_helmet",
  handEquipped: true,
  canDestroyInCreative: false,
  durability: 2500,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2500 }] },
});

export const sunlight_chestplate = item("sunlight_chestplate", {
  ...armor,
  tags: [
    "comp:use_data_group:tag_:default:_",
    "comp:armor_type:suit_:sunlight:_",
    "comp:armor_protection:7",
    "comp:armor_resilience:5",
    "comp:armor_physical_protection:7",
    "comp:armor_magic_protection:6",
    "comp:armor_physical_reduction:2",
    "comp:armor_magic_reduction:1",
    "comp:attack_addition:1",
  ],
  equipment: {
    slot: "chest",
    protection: defense.chest.protection,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
  creative: creative.vanilla("chestplates"),
  name: "（试验）日光板甲",
  texture: "textures/items/sunlight_chestplate",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 3000,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 3000 }] },
});

export const sunlight_leggings = item("sunlight_leggings", {
  ...armor,
  tags: [
    "comp:use_data_group:tag_:default:_",
    "comp:armor_type:suit_:sunlight:_",
    "comp:armor_protection:6",
    "comp:armor_resilience:4",
    "comp:armor_physical_protection:6",
    "comp:armor_magic_protection:5",
    "comp:armor_physical_reduction:1",
    "comp:armor_magic_reduction:1",
    "comp:attack_addition:1",
  ],
  equipment: {
    slot: "legs",
    protection: defense.legs.protection,
    enchantability: 10,
    texture: "textures/armor/sunlight_2",
  },
  creative: creative.vanilla("leggings"),
  name: "（试验）日光护腿",
  texture: "textures/items/sunlight_leggings",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 2800,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2800 }] },
});

export const sunlight_boots = item("sunlight_boots", {
  ...armor,
  tags: [
    "comp:use_data_group:tag_:default:_",
    "comp:armor_type:suit_:sunlight:_",
    "comp:armor_protection:4",
    "comp:armor_resilience:3",
    "comp:armor_physical_protection:3",
    "comp:armor_magic_protection:2",
    "comp:armor_physical_reduction:1",
    "comp:armor_magic_reduction:0",
    "comp:attack_addition:1",
  ],
  equipment: {
    slot: "feet",
    protection: defense.feet.protection,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
  creative: creative.vanilla("boots"),
  name: "（试验）日光战靴",
  texture: "textures/items/sunlight_boots",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 2200,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2200 }] },
});

const pieces = [sunlight_helmet, sunlight_chestplate, sunlight_leggings, sunlight_boots];

function wornBy(player: Player) {
  return pieces.filter((item) => world.matchesType(player.equipment.get(item.equipment!.slot), item));
}

// 重进世界时 RW 只建立装备基线，不触发 onEquip。
if (events.player.join.supported)
  events.player.join.subscribe(({ player }) => {
    const actor = world.getPlayer(player.id);
    if (!actor) return;
    for (const item of pieces) {
      const slot = item.equipment!.slot;
      setAttack(actor, slot, world.matchesType(actor.equipment.get(slot), item));
    }
  });

const magic = new Set([
  "fire",
  "fireTick",
  "inFire",
  "onFire",
  "lava",
  "magic",
  "indirectMagic",
  "freezing",
  "freeze",
  "drowning",
  "drown",
  "temperature",
  "thorns",
  "wither",
]);
const melee = new Set(["entityAttack", "melee", "mob", "player"]);
const physical = new Set([
  ...melee,
  "none",
  "anvil",
  "contact",
  "cactus",
  "magma",
  "hotFloor",
  "lightning",
  "lightningBolt",
  "fireworks",
  "blockExplosion",
  "entityExplosion",
  "explosion",
  "explosion.player",
  "fall",
  "fallingBlock",
  "flyIntoWall",
  "override",
  "projectile",
  "arrow",
  "trident",
  "thrown",
  "piston",
  "stalactite",
  "fallingStalactite",
  "stalagmite",
  "suffocation",
  "inWall",
  "soulCampfire",
  "campfire",
  "ramAttack",
]);

// ArmorPlayerPom.sunlight 的受伤反击。EPIC/armor/sunlight 设为 5，PomMagicSystem 每秒减 1。
function retaliate(player: Player) {
  if (player.tags.includes("wbkjlq") || player.isBusy("wbkjlq")) return;
  player.run((self) => self.waitTicks(5 * 20), { channel: "wbkjlq" });
  withSkillUser(player, () => {
    for (const target of player.nearbyEntities(5, { exclude: [player], predicate: canHit })) {
      const direction = vec.normalize(vec.subtract(target.position, player.position));
      target.damage(15, { cause: "magic", source: player });
      // RW 的 igniteTicks 只适用于投射物，普通实体没有 setOnFire(5, false)。
      if (target.isAlive) target.applyImpulse(vec.of(direction.x, 1.2, direction.z));
    }
    player.addEffect(vanillaEffects.absorption, { duration: 20, amplifier: 0, showParticles: true });
    player.addEffect(vanillaEffects.fire_resistance, { duration: 100, amplifier: 0, showParticles: true });
  });
}

// PomTalentSystem 在原生伤害之后结算。只调整仍存活的目标，不重发伤害事件。
if (events.entity.hurt.after.supported)
  events.entity.hurt.after.subscribe(({ entity, source, cause, amount }) => {
    if (amount <= 0 || amount > 10000000) return;
    let damage = amount;
    // ExClientEvents 的 afterPlayerHitEntity 按 damagingEntity 分发，也包含技能和投射物。
    if (source?.typeId === vanillaEntities.player) {
      const attacker = world.getPlayer(source.id);
      if (attacker && (!melee.has(cause) || !attributes.get(attacker, "attackDamage")?.writable))
        damage += wornBy(attacker).length;
    }
    const player = entity.typeId === vanillaEntities.player ? world.getPlayer(entity.id) : undefined;
    const worn = player ? wornBy(player) : [];
    const kind = magic.has(cause) ? "magic" : physical.has(cause) ? "physical" : undefined;
    if (kind && worn.length) {
      let protection = 0,
        toughness = 0,
        percent = 0,
        flat = 0;
      for (const item of worn) {
        const slot = item.equipment!.slot;
        if (slot === "offhand") continue;
        const piece = defense[slot];
        protection += piece.protection;
        toughness += piece.toughness;
        percent += piece[kind][0];
        flat += piece[kind][1];
      }
      if (kind === "physical")
        damage *= 1 - (4 * protection * toughness) / (toughness + 8) / (125 - protection);
      damage = Math.max(0.2, (damage - flat) * (1 - percent / 100));
    }
    if (damage !== amount) {
      const target = player ?? world.getEntity(entity.id);
      const health = target?.health;
      if (!target || !health) return;
      // 原 ExEntity.removeHealth 的额外扣血保留半点生命。
      target.health = Math.max(Math.min(health, 0.5), health + amount - damage);
    }
    if (player?.isAlive && worn.length === pieces.length) retaliate(player);
  });
