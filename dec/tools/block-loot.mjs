// 基岩版由原生 permutations 决定破坏掉落。Java 按状态筛选独立的原生掉落池。
// 每个匹配的池只调用一次原表，保留该表的数量、权重和子表。未匹配时没有掉落。
export function writeBlockLoot(files) {
  function drops(block, ...rules) {
    const pools = rules.map(([properties, name = block]) => {
      const table = "rimeweave/l_blocks_" + name;
      if (!files["data/dec/loot_table/" + table + ".json"]) throw Error("缺少方块掉落表 " + table);
      return {
        rolls: 1,
        conditions: [
          { condition: "minecraft:block_state_property", block: "dec:" + block, properties },
        ],
        entries: [{ type: "minecraft:loot_table", value: "dec:" + table }],
      };
    });
    files["data/dec/loot_table/blocks/" + block + ".json"] = JSON.stringify({
      type: "minecraft:block",
      pools,
    });
  }
  for (const box of ["crate", "cave_crate", "frozen_crate"]) drops(box, [{ is_unlocked: "1" }]);

  for (const [crop, stage] of Object.entries({
    bizarre_chilli: 6,
    experience_flower: 2,
    fritillary: 4,
    lava_flower: 4,
    leek: 2,
    mooli: 3,
    rice: 5,
    soybean: 4,
  }))
    drops(crop + "_crop", [{ growth_stage: String(stage) }]);

  // 上半株的最大生长阶段是 3。阶段 4 仅能通过编辑状态得到，按原包继承基础表。
  drops(
    "corn_crop",
    [{ crop_location: "0", growth_stage: "4" }],
    [{ crop_location: "1", growth_stage: "3" }],
    [{ crop_location: "1", growth_stage: "4" }],
  );
  // 鱼腥草第二阶段没有显式覆盖，原包此时沿用经验花的基础表。
  drops(
    "houttuynia_crop",
    [{ growth_stage: "2" }, "experience_flower_crop"],
    [{ growth_stage: "3" }],
  );
}
