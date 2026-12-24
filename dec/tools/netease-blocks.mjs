import blocks from "../src/bedrock/netease/blocks.mjs";
import textures from "../src/bedrock/client/textures.mjs";
import { components } from "./native-content.mjs";
const emit = value => JSON.stringify(value, null, 2);
// 1.19.50 使用 properties 和 block_property。仅在打包时改写字段名，
// 条件求值、生长、随机刻和掉落仍交给旧版引擎自身的方块组件。
function properties(value) {
  return JSON.parse(
    JSON.stringify(value)
      .replaceAll("query.block_state(", "query.block_property(")
      .replaceAll('"set_block_state":', '"set_block_property":'),
  );
}
function legacyComponents(source) {
  const out = {};
  for (const [key, v] of Object.entries(source)) {
    const name = key.slice(10);
    if (
      [
        "on_step_on",
        "on_player_placing",
        "on_player_destroyed",
        "on_interact",
        "random_ticking",
        "ticking",
        "placement_filter",
        "light_dampening",
        "light_emission",
        "loot",
        "friction",
        "material_instances",
        "selection_box",
        "collision_box",
        "destructible_by_mining",
        "destructible_by_explosion",
      ].includes(name)
    )
      out[key] = name === "light_emission" && v === 0.3 ? 5 : v;
    if (name === "flammable")
      out[key] = {
        catch_chance_modifier: v.catch_chance_modifier ?? v.flame_odds,
        destroy_chance_modifier: v.destroy_chance_modifier ?? v.burn_odds,
      };
  }
  return out;
}

// 旧版没有脚本消息接收端。保留藤架本身的状态变更，去掉没有接收者的跨格通知。
function trellis(value) {
  if (!value || typeof value !== "object") return;
  if (value.run_command) {
    const commands = value.run_command.command.filter(
      (s) => !s.startsWith("scriptevent dec:trellis "),
    );
    if (commands.length) value.run_command.command = commands;
    else delete value.run_command;
  }
  for (const child of Object.values(value)) trellis(child);
}
function spread() {
  // 肉块向六面随机尝试扩展，替换目标严格限制为空气。
  const directions = ["~1~~", "~-1~~", "~~1~", "~~-1~", "~~~1", "~~~-1"];
  return {
    sequence: Array.from({ length: 16 }, (_, age) => ({
      condition: "query.block_property('dec:age') == " + age,
      ...(age === 15
        ? { set_block: { block_type: "minecraft:air" } }
        : {
            randomize: directions.map((at) => ({
              weight: 1,
              run_command: {
                command: [
                  "execute if block " +
                    at +
                    " air run setblock " +
                    at +
                    ' dec:flesh_block ["dec:age"=' +
                    (age + 1) +
                    "]",
                ],
              },
            })),
          }),
    })),
  };
}
export function nativeBlocks(out) {
  const terrain = "resource_pack/textures/terrain_texture.json";
  const atlas = JSON.parse(out[terrain]);
  Object.assign(atlas.texture_data, textures["textures/terrain_texture.json"].data.texture_data);
  out[terrain] = emit(atlas);
  for (const [local, x] of Object.entries(blocks)) {
    const path = "behavior_pack/netease_blocks/dec_" + local + ".json";
    const doc = JSON.parse(out[path]),
      b = doc["minecraft:block"];
    const c = legacyComponents(components(x.base));
    // 碰撞箱由框架换算到网易坐标，保留生成的 netease:aabb。
    delete c["minecraft:collision_box"];
    delete c["minecraft:selection_box"];
    delete c["minecraft:material_instances"];
    Object.assign(b.components, c);
    if (!c["minecraft:loot"]) {
      const key = "loot_tables/blocks/" + local + ".json";
      if (!out["behavior_pack/" + key])
        out["behavior_pack/" + key] = emit({
          pools: [{ rolls: 1, entries: [{ type: "item", name: "dec:" + local, weight: 1 }] }],
        });
      b.components["minecraft:loot"] = key;
    }
    if (x.states) b.description.properties = x.states;
    if (x.variants)
      b.permutations = x.variants
        .map((p) => ({ condition: p.if, components: legacyComponents(components(p.set)) }))
        .filter((p) => Object.keys(p.components).length);
    if (x.events) {
      b.events = structuredClone(x.events);
      if (local === "flesh_block") b.events.spread = spread();
      if (local.startsWith("trellis")) trellis(b.events);
    }
    out[path] = emit(properties(doc));
  }
}
