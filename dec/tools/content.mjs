import { join } from "node:path";
import { root, write, json } from "./source.mjs";
import { items, blocks, armor, icon, texture, geometry, short, note } from "./catalog.mjs";
import {
  loadItemGeometry,
  javaArmorMesh,
  javaItemElements,
} from "../../framework/lib/compiler/models/item-geometry.mts";

// 原包的衣服和面具复用全身模型。每个 Java 装备槽只渲染相应的骨骼及其子树。
const anchors = {
  head: ["head"],
  chest: ["body", "rightArm", "leftArm"],
  legs: ["body", "rightLeg", "leftLeg"],
  feet: ["rightLeg", "leftLeg"],
};
const humanoid = new Set(Object.values(anchors).flat());
function fittedMesh(mesh, slot) {
  const doc = json(join(root, "assets", mesh)),
    model = doc["minecraft:geometry"][0];
  // 一部分帽子在头部局部坐标系中导出，另一些沿用人体坐标。
  if (slot === "head" && model.bones[0]?.name === "hat") {
    if (model.bones[0].pivot[1] < 0)
      for (const bone of model.bones) {
        if (bone.pivot) bone.pivot[1] += 32;
        for (const cube of bone.cubes ?? []) {
          cube.origin[1] += 32;
          if (cube.pivot) cube.pivot[1] += 32;
        }
      }
    model.bones[0].parent = "head";
    model.bones.unshift({ name: "head", pivot: [0, 24, 0] });
  }
  const bones = new Map(model.bones.map((b) => [b.name, b]));
  const keep = new Set();
  for (const part of model.bones) {
    if (!part.cubes?.length) continue;
    const chain = new Set();
    let bone = part;
    while (bone && !chain.has(bone)) {
      chain.add(bone);
      if (humanoid.has(bone.name)) {
        if (anchors[slot]?.includes(bone.name)) for (const node of chain) keep.add(node);
        break;
      }
      bone = bones.get(bone.parent);
    }
  }
  model.bones = model.bones.filter((b) => keep.has(b));
  for (const bone of model.bones) {
    if (humanoid.has(bone.name)) delete bone.parent;
    for (const cube of bone.cubes ?? []) cube.size = cube.size.map((n) => (n === 0 ? 0.001 : n));
  }
  if (!model.bones.length) throw Error("非立方体装备模型，需要单独适配 " + mesh);
  const name = mesh.replace("models/dec/", "models/armor/" + slot + "_");
  write("assets/" + name, JSON.stringify(doc, null, 2));
  javaArmorMesh(loadItemGeometry({ root }, { geometry: name }), slot);
  return name;
}
function gear(x, slot) {
  const a = armor.get(x.id);
  const path = texture(a?.textures?.default);
  if (!path) note(x.path, "缺少穿戴纹理");
  const mesh = geometry(a?.geometry?.default);
  let model;
  if (mesh) {
    try {
      model = fittedMesh(mesh, slot);
    } catch (error) {
      note(x.path, error.message);
    }
  }
  return {
    slot,
    protection: x.c["minecraft:wearable"].protection ?? 0,
    enchantability: x.c["minecraft:enchantable"]?.value,
    knockbackResistance: x.c["minecraft:knockback_resistance"]?.protection,
    texture: path ?? icon(x),
    geometry: model,
  };
}

export const plants = {};
// 模型和贴图可以从原包刷新。物品与方块的属性、回调由 src 下的分类模块维护。
export function prepareModels() {
  for (const x of items) {
    const wear = x.c["minecraft:wearable"];
    if (wear) gear(x, short(wear.slot).split(".").at(-1));
  }
  for (const x of blocks) {
    for (const c of [x.c, ...(x.data.permutations ?? []).map((p) => p.components)]) {
      const id = c["minecraft:geometry"]?.identifier ?? c["minecraft:geometry"];
      if (id?.startsWith("geometry.crop."))
        plants[x.local] = id.includes(".hash") ? "crop" : "cross";
      else if (geometry(id)) {
        try {
          javaItemElements(loadItemGeometry({ root }, { geometry: geometry(id) }), [8, 0, 8]);
        } catch (error) {
          note(x.path, error.message);
        }
      }
    }
  }
}
