import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { gunzipSync } from "node:zlib";
import { convertMcstructure } from "../../framework/lib/platforms/java/structure-nbt.mts";

// Decode Java NBT independently of the converter so assertions cover the serialized output.
function decode(data: Buffer, littleEndian = false) {
  let offset = 0;
  const take = (length: number) => {
    const start = offset;
    offset += length;
    assert.ok(offset <= data.length);
    return start;
  };
  const number = (size: number) => littleEndian ? data.readIntLE(take(size), size) : data.readIntBE(take(size), size);
  const string = () => {
    const length = littleEndian ? data.readUInt16LE(take(2)) : data.readUInt16BE(take(2));
    const start = take(length);
    return data.toString("utf8", start, start + length);
  };
  function read(type: number): any {
    switch (type) {
      case 1: return number(1);
      case 2: return number(2);
      case 3: return number(4);
      case 4: return littleEndian ? data.readBigInt64LE(take(8)) : data.readBigInt64BE(take(8));
      case 5: return littleEndian ? data.readFloatLE(take(4)) : data.readFloatBE(take(4));
      case 6: return littleEndian ? data.readDoubleLE(take(8)) : data.readDoubleBE(take(8));
      case 7: { const length = number(4); return [...data.subarray(take(length), offset)]; }
      case 8: return string();
      case 9: { const element = number(1); return Array.from({ length: number(4) }, () => read(element)); }
      case 10: {
        const result: Record<string, unknown> = {};
        for (let tag = number(1); tag; tag = number(1)) result[string()] = read(tag);
        return result;
      }
      case 11: return Array.from({ length: number(4) }, () => read(3));
      case 12: return Array.from({ length: number(4) }, () => read(4));
      default: throw Error(`Unexpected NBT tag ${type}`);
    }
  }
  assert.equal(number(1), 10);
  string();
  const root = read(10);
  if (!littleEndian) assert.equal(offset, data.length);
  return root;
}

type BlockState = { Name: string; Properties?: Record<string, string> };
type JavaStructure = {
  DataVersion: number;
  palette: BlockState[];
  blocks: { pos: number[]; state: number; nbt?: Record<string, any> }[];
  entities: { pos: number[]; blockPos: number[]; nbt: Record<string, any> }[];
};

function fixture(name: string) {
  const source = readFileSync(new URL(`../assets/structures/${name}.mcstructure`, import.meta.url));
  const java: JavaStructure = decode(gunzipSync(convertMcstructure(source, "fixture")));
  const blocks = java.blocks.map(block => ({ ...block, ...java.palette[block.state] }));
  return { source, java, blocks };
}

function blockNamed(blocks: ReturnType<typeof fixture>["blocks"], name: string) {
  const block = blocks.find(block => block.Name === `minecraft:${name}`);
  assert.ok(block, name);
  return block;
}

test("winter tower preserves redstone states, the extended piston pair and dispenser payload", () => {
  const { blocks, java } = fixture("everlasting_winter_city/everlasting_winter_tower");
  assert.equal(java.DataVersion, 3955);
  assert.ok(blocks.some(block => block.Name === "minecraft:repeater" && block.Properties?.powered === "true"));
  assert.ok(blocks.some(block => block.Name === "minecraft:repeater" && block.Properties?.delay === "2"));
  assert.deepEqual(blockNamed(blocks, "observer").Properties, { facing: "down", powered: "false" });
  const piston = blockNamed(blocks, "sticky_piston");
  assert.equal(piston.Properties?.extended, "true");
  assert.equal(piston.nbt, undefined);
  const [x, y, z] = piston.pos;
  const [dx, dz] = ({ east: [1, 0], west: [-1, 0], north: [0, -1], south: [0, 1] } as Record<string, number[]>)[piston.Properties!.facing];
  const head = blocks.find(block => block.pos[0] === x + dx && block.pos[1] === y && block.pos[2] === z + dz);
  assert.equal(head?.Name, "minecraft:piston_head");
  assert.deepEqual(head?.Properties, { type: "sticky", facing: piston.Properties?.facing });
  const trap = blocks.find(block => block.nbt?.id === "minecraft:dispenser" && block.nbt.Items.length);
  assert.equal(trap?.Properties?.triggered, "false");
  assert.deepEqual(trap?.nbt?.Items[0], {
    id: "minecraft:tipped_arrow", count: 2, Slot: 0,
    components: { "minecraft:potion_contents": { potion: "minecraft:strong_harming" } },
  });
  assert.ok(java.palette.some(state => state.Name === "minecraft:smooth_quartz_slab" && state.Properties?.type === "double"));
  assert.ok(java.palette.some(state => state.Name === "minecraft:blue_candle" && state.Properties?.candles === "4" && state.Properties?.lit === "true"));
});

test("container, archaeology and jigsaw references use their Java shapes", () => {
  const grave = fixture("grave_1");
  const halves = grave.blocks.filter(block => block.Name === "minecraft:chest");
  assert.deepEqual(halves.map(block => block.Properties?.type).sort(), ["left", "right"]);
  for (const block of halves) {
    assert.equal(block.nbt?.LootTable, "fixture:rimeweave/l_chests_grave");
    assert.equal(block.nbt?.pairx, undefined);
  }
  assert.equal(blockNamed(fixture("draftsman_camp").blocks, "chest").Properties?.type, "single");
  const brushable = blockNamed(fixture("muddy_altar").blocks, "suspicious_gravel");
  assert.equal(brushable.Properties?.dusted, "0");
  assert.deepEqual(brushable.nbt, { id: "minecraft:brushable_block", LootTable: "fixture:rimeweave/l_entities_ruined_muddy_brushable_block", LootTableSeed: 0n });
  const jigsaw = blockNamed(fixture("cemetery/buried_1").blocks, "jigsaw");
  assert.equal(jigsaw.nbt?.id, "minecraft:jigsaw");
  assert.equal(jigsaw.nbt?.pool, "dec:cemetery/grave_2_pool");
  assert.equal(jigsaw.nbt?.target_pool, undefined);
  const stand = blockNamed(fixture("end_witch_house").blocks, "brewing_stand");
  assert.equal(stand.Properties?.has_bottle_0, "true");
  assert.deepEqual(stand.nbt?.Items, [{ id: "minecraft:potion", count: 1, Slot: 0,
    components: { "minecraft:potion_contents": { potion: "minecraft:strength" } } }]);
});

test("spawners preserve entity IDs and spawn parameters", () => {
  const { source, blocks } = fixture("abyssal_tower");
  const raw = decode(source, true).structure.palette.default.block_position_data;
  const expected = Object.values<{ block_entity_data?: Record<string, any> }>(raw)
    .map(position => position.block_entity_data).find(nbt => nbt?.EntityIdentifier === "dec:murloc");
  assert.ok(expected);
  const spawners = blocks.filter(block => block.Name === "minecraft:spawner");
  const spawner = spawners.find(block => block.nbt?.SpawnData?.entity.id === "dec:murloc");
  assert.equal(spawner?.nbt?.id, "minecraft:mob_spawner");
  for (const key of ["Delay", "MinSpawnDelay", "MaxSpawnDelay", "SpawnCount", "MaxNearbyEntities", "RequiredPlayerRange", "SpawnRange"]) {
    assert.equal(spawner?.nbt?.[key], expected[key], key);
  }
  assert.ok(spawners.some(block => block.nbt?.SpawnData?.entity.id === "minecraft:guardian"));
  assert.ok(spawners.every(block => block.Properties?.waterlogged === undefined));
});

test("villager professions, relative positions and serialized trades survive conversion", () => {
  const { java } = fixture("draftsman_camp");
  const cartographer = java.entities.find(entity => entity.nbt.id === "minecraft:villager");
  assert.ok(cartographer);
  assert.deepEqual(cartographer.pos, [6.5, 1, 8.5]);
  assert.deepEqual(cartographer.blockPos, [6, 1, 8]);
  assert.deepEqual(cartographer.nbt.VillagerData, { type: "minecraft:desert", profession: "minecraft:cartographer", level: 1 });
  const trades = cartographer.nbt.Offers.Recipes;
  assert.equal(trades.length, 8);
  assert.deepEqual(trades[0].buy, { id: "minecraft:paper", count: 24 });
  assert.deepEqual(trades[0].sell, { id: "minecraft:emerald", count: 1 });
  assert.equal(trades[0].maxUses, 6);
  assert.equal(trades[0].xp, 1);
  assert.deepEqual(trades[4].buyB, { id: "minecraft:compass", count: 1 });
  assert.equal(trades[4].sell.id, "minecraft:filled_map");
  const cleric = fixture("entity/villager").java.entities.find(entity => entity.nbt.id === "minecraft:villager");
  assert.equal(cleric?.nbt.VillagerData.profession, "minecraft:cleric");
  assert.equal(cleric?.nbt.Offers.Recipes.length, 10);
  const zombie = fixture("zombie_draftsman_camp").java.entities.find(entity => entity.nbt.id === "minecraft:zombie_villager");
  assert.equal(zombie?.nbt.VillagerData.profession, "minecraft:armorer");
  const entityOnly = fixture("entity/angry_chicken").java;
  assert.deepEqual(entityOnly.blocks, []);
  assert.equal(entityOnly.entities[0].nbt.id, "dec:angry_chicken");
});
