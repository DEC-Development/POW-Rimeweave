import { creative } from "@dec-development/rimeweave/creative";
import {
  defineItem,
  type ItemEquipmentEvent,
  type ItemSnapshot,
} from "@dec-development/rimeweave/item";
import { attributes, events, world, type Player } from "@dec-development/rimeweave/runtime";
import { vanillaEntities, vanillaItems } from "@dec-development/rimeweave/vanilla";
import { brandish, chargedUse, slash } from "./sunlight-sword.mts";

const iron = [vanillaItems.iron_ingot] as const;

export const sun_worshipping_sword = defineItem({
  id: "sun_worshipping_sword",
  creative: creative.vanilla("swords"),
  displayName: "（预告）祭日圣刃",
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
  // 命中消耗由近战技能结算，防止重复扣耐久。
  wear: { onHit: 0 },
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

export const sunlight_helmet = defineItem({
  ...armor,
  id: "sunlight_helmet",
  creative: creative.vanilla("helmets"),
  displayName: "（试验）日光战盔",
  texture: "textures/items/sunlight_helmet",
  handEquipped: true,
  canDestroyInCreative: false,
  durability: 2500,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2500 }] },
  equipment: {
    slot: "head",
    protection: 5,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
});

export const sunlight_chestplate = defineItem({
  ...armor,
  id: "sunlight_chestplate",
  creative: creative.vanilla("chestplates"),
  displayName: "（试验）日光板甲",
  texture: "textures/items/sunlight_chestplate",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 3000,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 3000 }] },
  equipment: {
    slot: "chest",
    protection: 7,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
});

export const sunlight_leggings = defineItem({
  ...armor,
  id: "sunlight_leggings",
  creative: creative.vanilla("leggings"),
  displayName: "（试验）日光护腿",
  texture: "textures/items/sunlight_leggings",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 2800,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2800 }] },
  equipment: {
    slot: "legs",
    protection: 6,
    enchantability: 10,
    texture: "textures/armor/sunlight_2",
  },
});

export const sunlight_boots = defineItem({
  ...armor,
  id: "sunlight_boots",
  creative: creative.vanilla("boots"),
  displayName: "（试验）日光战靴",
  texture: "textures/items/sunlight_boots",
  handEquipped: false,
  canDestroyInCreative: true,
  durability: 2200,
  repair: { items: iron, rates: [{ items: iron, fraction: 10 / 2200 }] },
  equipment: {
    slot: "feet",
    protection: 4,
    enchantability: 10,
    texture: "textures/armor/sunlight_1",
  },
});

// WPB 的额外属性按穿着件数累加。每组依次为百分比保护和固定减伤。
const pieces = [
  { item: sunlight_helmet, toughness: 3, physical: [4, 1], magic: [3, 1] },
  { item: sunlight_chestplate, toughness: 5, physical: [7, 2], magic: [6, 1] },
  { item: sunlight_leggings, toughness: 4, physical: [6, 1], magic: [5, 1] },
  { item: sunlight_boots, toughness: 3, physical: [3, 1], magic: [2, 0] },
] as const;

// 重进世界时 RW 只建立装备基线，不触发 onEquip。
if (events.player.join.supported)
  events.player.join.subscribe(({ player }) => {
    const actor = world.getPlayer(player.id);
    if (!actor) return;
    for (const { item } of pieces) {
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

// PomTalentSystem 在原生伤害之后结算。只调整仍存活的目标，不重发伤害事件。
if (events.entity.hurt.after.supported)
  events.entity.hurt.after.subscribe(({ entity, source, cause, amount }) => {
    if (amount <= 0) return;
    let damage = amount;
    if (source?.typeId === vanillaEntities.player && melee.has(cause)) {
      const attacker = world.getPlayer(source.id);
      if (attacker && !attributes.get(attacker, "attackDamage")?.writable) {
        for (const { item } of pieces) {
          if (world.matchesType(attacker.equipment.get(item.equipment!.slot), item)) damage += 1;
        }
      }
    }
    const kind = magic.has(cause) ? "magic" : physical.has(cause) ? "physical" : undefined;
    if (kind && entity.typeId === vanillaEntities.player) {
      const player = world.getPlayer(entity.id);
      if (!player) return;
      let protection = 0,
        toughness = 0,
        percent = 0,
        flat = 0;
      for (const piece of pieces) {
        const gear = piece.item.equipment!;
        if (
          gear.slot === "offhand" ||
          !world.matchesType(player.equipment.get(gear.slot), piece.item)
        )
          continue;
        protection += gear.protection;
        toughness += piece.toughness;
        percent += piece[kind][0];
        flat += piece[kind][1];
      }
      if (protection) {
        if (kind === "physical")
          damage *= 1 - (4 * protection * toughness) / (toughness + 8) / (125 - protection);
        damage = Math.max(0.2, (damage - flat) * (1 - percent / 100));
      }
    }
    if (damage === amount) return;
    const target = world.getEntity(entity.id);
    const health = target?.health;
    if (!target || !health) return;
    // 原 ExEntity.removeHealth 的额外扣血保留半点生命。
    target.health = Math.max(Math.min(health, 0.5), health + amount - damage);
  });
