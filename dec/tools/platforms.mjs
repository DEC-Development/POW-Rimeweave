import { writeJavaLoot } from "./java-loot.mjs";
import { writeBlockLoot } from "./block-loot.mjs";
import { javaDeclarations, copperResources } from "./copper.mjs";
import { builtinBackends } from "@dec-development/rimeweave/compiler";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { json, root } from "./project.mjs";

// 不在 Java 构建时访问外部基岩版目录。所有转换结果由 import.mjs 固定在项目中。
export default builtinBackends.map((base) => ({
  ...base,
  id: "dec-" + base.target,
  replaces: [base.id],
  async compile(context) {
    if (base.target === "netease") {
      const { compileRules } = await import("./netease.mjs");
      return compileRules(base, context);
    }
    if (["bedrock", "levilamina"].includes(base.target)) {
      const { compilePack } = await import("./bedrock.mjs");
      return compilePack(base, context);
    }
    const { templates, resources, features } = json(join(root, "worldgen-report.json"));
    const declarations = javaDeclarations(context.declarations);
    const {itemRules}=json(join(root,"java.json"));
    declarations.items=declarations.items.map(item=>{
      const javaRules=itemRules[item.id];
      if(!javaRules)return item;
      const materials=Object.keys(javaRules.repair??{});
      return {...item,javaRules,...(materials.length?{repair:{items:materials}}:{})};
    });
    declarations.blocks = declarations.blocks.map((b) => ({
      ...b,
      javaFeatures: features.filter((f) => f.block === "dec:" + b.id),
    }));
    const artifact = await base.compile({ ...context, declarations });
    for (const path of [
      ...resources,
      ...Object.keys(templates).map((key) => "structure/" + key + ".nbt"),
    ])
      artifact.files["data/dec/" + path] = readFileSync(
        join(root, path.startsWith("structure/") ? "worldgen" : "", path),
      );
    if (base.target !== "fabric")
      for (const f of features) {
        artifact.files["data/dec/" + base.target + "/biome_modifier/" + f.tag.slice(4) + ".json"] =
          JSON.stringify({
            type: base.target + ":add_features",
            biomes: "#" + f.tag,
            features: [f.id],
            step: f.step,
          });
      }
    const { tags, languages, plants, mineable, lootExtras, vanillaDrops, nestedLoot } = json(
      join(root, "java.json"),
    );
    for (const [kind, values] of Object.entries(mineable)) {
      const path = "data/minecraft/tags/block/mineable/" + kind + ".json";
      const previous = artifact.files[path] ? JSON.parse(artifact.files[path]).values : [];
      artifact.files[path] = JSON.stringify({
        replace: false,
        values: [...new Set([...previous, ...values])],
      });
    }
    copperResources(artifact.files, languages);
    writeJavaLoot(artifact.files, lootExtras, declarations, vanillaDrops, nestedLoot);
    writeBlockLoot(artifact.files);
    // 基岩的零厚度植株平面分别对应井字形 crop 和交叉形 cross。
    // 遍历 blockstate 引用，保留每个生长阶段各自的贴图。
    for (const [id, parent] of Object.entries(plants)) {
      const state = JSON.parse(artifact.files["assets/dec/blockstates/" + id + ".json"]);
      const models = new Set(Object.values(state.variants).map((v) => v.model));
      for (const name of models) {
        const path = "assets/dec/models/" + name.slice(4) + ".json";
        const block = JSON.parse(artifact.files[path]);
        if (!block.textures?.all) continue;
        artifact.files[path] = JSON.stringify({
          parent: "minecraft:block/" + parent,
          render_type: "minecraft:cutout",
          textures: { [parent]: block.textures.all },
        });
      }
    }
    for (const [key, values] of Object.entries(tags)) {
      artifact.files["data/dec/tags/worldgen/biome/" + key + ".json"] = JSON.stringify({ values });
    }
    // 框架默认只写 en_us。中文页签也使用声明中的原名，英文页签提供翻译。
    const tabs = Object.fromEntries(
      Object.entries(JSON.parse(String(artifact.files["assets/dec/lang/en_us.json"]))).filter(
        ([key]) => key.startsWith("itemGroup.dec."),
      ),
    );
    const titles = {
      melee: "Melee",
      ranged: "Ranged",
      magic: "Magic",
      armor: "Armor",
      fashion: "Outfits",
      food: "Food and Farming",
      supplies: "Tools and Materials",
      building: "Blocks",
    };
    Object.assign(languages.zh_cn, tabs);
    for (const [id, title] of Object.entries(titles))
      languages.en_us["itemGroup.dec.dec_" + id] = "Dec · " + title;
    for (const [locale, lang] of Object.entries(languages)) {
      const path = "assets/dec/lang/" + locale + ".json";
      artifact.files[path] = JSON.stringify({
        ...JSON.parse(String(artifact.files[path] ?? "{}")),
        ...lang,
      });
    }
    if (base.target !== "fabric") {
      for (const entity of context.declarations.entities) {
        for (const group of entity.java?.spawn?.groups ?? []) {
          const path =
            "data/dec/" + base.target + "/biome_modifier/" + group.tag.slice(4) + ".json";
          artifact.files[path] = JSON.stringify({
            type: base.target + ":add_spawns",
            biomes: "#" + group.tag,
            spawners: {
              type: "dec:" + entity.id,
              weight: group.weight,
              minCount: group.min,
              maxCount: group.max,
            },
          });
        }
      }
    }
    return artifact;
  },
}));
