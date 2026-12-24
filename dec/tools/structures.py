"""基岩 .mcstructure（小端）转 Java 1.21.1 结构（大端压缩 NBT）。

逐模板读取，块列表流式写入。大塔有接近一百万个格子，不为每格构造 NBT 对象树。
"""
import gzip
import json
import math
import struct
import sys
from collections import Counter
from pathlib import Path

import pynbt


def plain(tag):
    if isinstance(tag, pynbt.TAG_Compound):
        return {key: plain(v) for key, v in tag.items()}
    if isinstance(tag, pynbt.TAG_List):
        return [plain(v) for v in tag]
    return tag.value


def string(value):
    raw = value.encode("utf8")
    return struct.pack(">H", len(raw)) + raw


def payload(value):
    if isinstance(value, str):
        return 8, string(value)
    if isinstance(value, int):
        return 3, struct.pack(">i", value)
    if isinstance(value, float):
        return 6, struct.pack(">d", value)
    if isinstance(value, tuple):
        return value
    if isinstance(value, list):
        values = [payload(v) for v in value]
        kind = values[0][0] if values else 10
        assert all(tag == kind for tag, _ in values)
        return 9, struct.pack(">Bi", kind, len(values)) + b"".join(raw for _, raw in values)
    return 10, b"".join(named(k, v) for k, v in value.items()) + b"\0"


def named(key, value):
    tag, raw = payload(value)
    return bytes([tag]) + string(key) + raw


def byte(n):
    return 1, struct.pack(">b", n)


def short(n):
    return 2, struct.pack(">h", n)


def rotation(angles):
    return 9, struct.pack(">Biff", 5, 2, *angles)


ALIASES = {
    "mob_spawner": "spawner", "magma": "magma_block", "portal": "nether_portal",
    "deadbush": "dead_bush", "grass": "grass_block", "red_nether_brick": "red_nether_bricks",
    "yellow_flower": "dandelion", "wooden_door": "oak_door", "end_bricks": "end_stone_bricks",
    "end_brick_stairs": "end_stone_brick_stairs", "noteblock": "note_block",
    "stonecutter_block": "stonecutter", "dirt_with_roots": "rooted_dirt", "nether_brick": "nether_bricks",
    "darkoak_wall_sign": "dark_oak_wall_sign", "grass_path": "dirt_path", "melon_block": "melon",
    "brick_block": "bricks", "trapdoor": "oak_trapdoor", "reeds": "sugar_cane",
    "wooden_pressure_plate": "oak_pressure_plate", "web": "cobweb", "snow_layer": "snow",
    "snow": "snow_block", "trip_wire": "tripwire", "normal_stone_stairs": "stone_stairs",
    "normal_stone_slab": "stone_slab", "lit_pumpkin": "jack_o_lantern",
    "coral_fan_dead": "dead_fire_coral_fan", "sticky_piston_arm_collision": "piston_head",
    "frame": "air", "glow_frame": "air", "stone_stairs": "cobblestone_stairs",
    "double_stone_slab": "stone_slab", "slime": "slime_block", "waterlily": "lily_pad",
    "brick": "bricks", "quartz_ore": "nether_quartz_ore", "stone_block_slab": "smooth_stone_slab",
}
COLORS = "white orange magenta light_blue yellow lime pink gray light_gray cyan purple blue brown green red black".split()
FACES = "down up north south west east".split()
CARDINAL = "south west north east".split()
OPPOSITE = dict(zip(FACES, "up down south north east west".split()))


def state(block, tile=None, water=False):
    """两版方向枚举因方块种类而异。先恢复旧数据值决定的 ID，再转换状态。"""
    src = block["name"]
    s = block.get("states", {})
    tile = tile or {}
    if src.startswith("dec:"):
        if src == "dec:crate_locked":
            return {"Name": "dec:crate", "Properties": {"is_unlocked": "0"}}
        props = {k[4:]: str(v).lower() for k, v in s.items() if k.startswith("dec:")}
        return {"Name": src, **({"Properties": props} if props else {})}
    old = src.split(":")[-1]
    name = ALIASES.get(old, old)
    props = {}
    wood = s.get("wood_type", "oak")
    color = s.get("color", "white").replace("silver", "light_gray")
    direction = s.get("direction", 0)
    face = FACES[s.get("facing_direction", 1)]
    if old in ("planks", "fence", "wooden_slab", "double_wooden_slab", "wood"):
        name = wood + "_" + (old if "slab" not in old else "slab")
        if s.get("stripped_bit"):
            name = "stripped_" + name
    elif old in ("log", "leaves"):
        name = s.get("old_log_type", s.get("old_leaf_type", "oak")) + "_" + old
    elif old in ("wool", "stained_hardened_clay", "stained_glass_pane", "stained_glass", "carpet", "concrete", "concrete_powder"):
        name = color + "_" + ("terracotta" if old == "stained_hardened_clay" else old)
    elif old == "stone":
        name = s.get("stone_type", old)
        if name.endswith("_smooth"):
            name = "polished_" + name[:-7]
    elif old == "stonebrick":
        prefix = s.get("stone_brick_type", "default")
        name = ("" if prefix == "default" else prefix + "_") + "stone_bricks"
    elif old == "bed":
        name = COLORS[tile.get("color", 14)] + "_bed"
        props["part"] = "head" if s.get("head_piece_bit") else "foot"
    elif old in ("standing_banner", "wall_banner"):
        name = COLORS[15 - tile.get("Base", 0)] + ("_wall_banner" if old == "wall_banner" else "_banner")
    elif old == "skull":
        name = ["skeleton_skull", "wither_skeleton_skull", "zombie_head", "player_head", "creeper_head", "dragon_head", "piglin_head"][tile.get("SkullType", 0)]
        if face in CARDINAL:
            name = name.replace("_skull", "_wall_skull").replace("_head", "_wall_head")
        else:
            props["rotation"] = round(tile.get("Rotation", 0) / 22.5) % 16
    elif old == "red_flower":
        kind = s.get("flower_type", "poppy")
        name = {"orchid": "blue_orchid", "houstonia": "azure_bluet", "oxeye": "oxeye_daisy"}.get(kind, kind)
    elif old == "sapling":
        name = s.get("sapling_type", "oak") + "_sapling"
    elif old == "tallgrass":
        name = "fern" if s.get("tall_grass_type") == "fern" else "short_grass"
    elif old == "double_plant":
        name = {"fern": "large_fern", "grass": "tall_grass", "paeonia": "peony",
                "rose": "rose_bush", "syringa": "lilac"}.get(s.get("double_plant_type"), "sunflower")
    elif old == "flower_pot" and tile.get("PlantBlock"):
        plant = state(tile["PlantBlock"])["Name"].split(":")[-1]
        if plant != "air":
            name = "potted_" + plant
    elif old == "sandstone":
        name = {"cut": "cut_sandstone", "heiroglyphs": "chiseled_sandstone", "smooth": "smooth_sandstone"}.get(s.get("sand_stone_type"), old)
    elif "stone_block_slab" in old:
        name = next((v for k, v in s.items() if k.startswith("stone_slab_type")), "smooth_stone") + "_slab"
    elif "double_" in old and old.endswith("_slab"):
        name = old.replace("double_", "")
    elif old == "cobblestone_wall":
        kind = s.get("wall_block_type", "cobblestone")
        name = ("end_stone_brick" if kind == "end_brick" else kind) + "_wall"
    elif old in ("powered_repeater", "unpowered_repeater"):
        name = "repeater"
        props.update(powered=old == "powered_repeater", delay=1 + s.get("repeater_delay", 0))
    elif old == "jigsaw":
        top = "up" if face in CARDINAL else ["north", "east", "south", "west"][s.get("rotation", 0) % 4]
        props["orientation"] = face + "_" + top
    elif old == "cauldron" and s.get("fill_level"):
        name = s.get("cauldron_liquid", "water") + "_cauldron"
        if name != "lava_cauldron":
            props["level"] = min(3, (s["fill_level"] + 1) // 2)

    if name.endswith("_slab"):
        props["type"] = "double" if "double_" in old else ("top" if s.get("top_slot_bit") else s.get("minecraft:vertical_half", "bottom"))
    if "pillar_axis" in s or "portal_axis" in s:
        props["axis"] = s.get("pillar_axis", s.get("portal_axis"))
    if "ground_sign_direction" in s:
        props["rotation"] = s["ground_sign_direction"]
    if name.endswith("_stairs"):
        props["facing"] = ["east", "west", "south", "north"][s.get("weirdo_direction", 0)]
        props["half"] = "top" if s.get("upside_down_bit") else "bottom"
    elif name.endswith("_trapdoor"):
        props["facing"] = ["east", "west", "south", "north"][direction]
        props["half"] = "top" if s.get("upside_down_bit") else "bottom"
    elif name.endswith("_door"):
        props.update(facing=["east", "south", "west", "north"][direction],
                     hinge="right" if s.get("door_hinge_bit") else "left")
    elif "torch_facing_direction" in s:
        side = s["torch_facing_direction"]
        if side in CARDINAL:
            name = name.replace("torch", "wall_torch")
            props["facing"] = OPPOSITE[side]
    elif "facing_direction" in s and old not in ("jigsaw", "frame", "glow_frame", "skull"):
        props["facing"] = face
    elif "direction" in s:
        props["facing"] = CARDINAL[direction]
    if "minecraft:cardinal_direction" in s or "minecraft:facing_direction" in s:
        props["facing"] = s.get("minecraft:cardinal_direction", s.get("minecraft:facing_direction"))
    if "upper_block_bit" in s:
        props["half"] = "upper" if s["upper_block_bit"] else "lower"
    if name.endswith("_wall"):
        for side in CARDINAL:
            conn = s.get("wall_connection_type_" + side, "none")
            props[side] = "low" if conn == "short" else conn
        props["up"] = bool(s.get("wall_post_bit", 1))
    if "vine_direction_bits" in s:
        for bit, side in enumerate(CARDINAL):
            props[side] = bool(s["vine_direction_bits"] & (1 << bit))
    for source, target in [("open_bit", "open"), ("persistent_bit", "persistent"),
                           ("hanging", "hanging"), ("lit", "lit"), ("powered_bit", "powered")]:
        if source in s:
            props[target] = bool(s[source])
    for source, target in [("growth", "age"), ("moisturized_amount", "moisture"),
                           ("liquid_depth", "level"), ("composter_fill_level", "level"),
                           ("honey_level", "honey_level"), ("redstone_signal", "power")]:
        if source in s:
            props[target] = s[source]
    if "height" in s and name == "snow":
        props["layers"] = s["height"] + 1
    if name in ("quartz_block", "smooth_quartz", "chiseled_quartz_block", "purpur_block"):
        if name == "purpur_block" and s.get("chisel_type") == "lines":
            name = "purpur_pillar"
        else:
            props.pop("axis", None)
    if name.endswith(("_head", "_skull")) and not name.endswith(("piston_head", "_wall_head", "_wall_skull")):
        props.pop("facing", None)
        if face in CARDINAL:
            name = name.replace("_skull", "_wall_skull").replace("_head", "_wall_head")
            props["facing"] = face
        else:
            props["rotation"] = round(tile.get("Rotation", 0) / 22.5) % 16
    if name == "pumpkin":
        props.pop("facing", None)
    if name == "lever":
        side = s.get("lever_direction", "up_north_south")
        props = {"powered": bool(s.get("open_bit")),
                 "face": "wall" if side in CARDINAL else "floor" if side.startswith("up") else "ceiling",
                 "facing": side if side in CARDINAL else "north" if "north" in side else "east"}
    if name.endswith("_pressure_plate") and "weighted" not in name:
        props["powered"] = bool(props.pop("power", 0))
    if name in ("suspicious_gravel", "suspicious_sand"):
        props.pop("hanging", None)
    if water and name != "spawner":
        props["waterlogged"] = True
    result = {"Name": "minecraft:" + name}
    if props:
        result["Properties"] = {k: str(v).lower() for k, v in props.items()}
    return result

def stack(raw):
    item = {"id": raw["Name"], "count": int(raw.get("Count", 1))}
    if "Slot" in raw:
        item["Slot"] = byte(raw["Slot"])
    return item


def block_entity(t, loot, report):
    kind = t.get("id")
    if kind == "JigsawBlock":
        # 空连接端必须使用合法的资源 ID，否则 Java 装载模板时会拒绝整个拼图池。
        final = t["final_state"]
        if final == "minecraft:planks":
            final = "minecraft:oak_planks"
        elif final == "minecraft:smooth_stone_double_slab":
            final = "minecraft:smooth_stone_slab[type=double]"
        target = t["target"] or "minecraft:empty"
        # 塔底连接指向原池中不存在的 tower_buttom，实际主塔的反向端口名为 tower。
        if target == "dec:everlasting_winter_city/tower_buttom":
            target = "dec:everlasting_winter_city/tower"
        return {"id": "minecraft:jigsaw", "name": t["name"] or "minecraft:empty",
                "target": target, "pool": t["target_pool"] or "minecraft:empty",
                "final_state": final, "joint": t["joint"], "placement_priority": t.get("placement_priority", 0),
                "selection_priority": t.get("selection_priority", 0)}
    if kind == "MobSpawner":
        data = {"id": "minecraft:mob_spawner"}
        if t.get("EntityIdentifier"):
            data["SpawnData"] = {"entity": {"id": t["EntityIdentifier"]}}
        for key in ("Delay", "MinSpawnDelay", "MaxSpawnDelay", "SpawnCount",
                    "MaxNearbyEntities", "RequiredPlayerRange", "SpawnRange"):
            if key in t:
                data[key] = short(int(str(t[key]).removesuffix("s")))
        return data
    if kind == "Sign":
        lines = t.get("FrontText", t).get("Text", "").split("\n")
        return {"id": "minecraft:sign", "front_text": {"messages": [json.dumps({"text": text})
                                                                      for text in (lines + [""] * 4)[:4]]}}
    if kind == "BrushableBlock" or "LootTable" in t or t.get("Items"):
        data = {"id": "minecraft:" + {"BrushableBlock": "brushable_block", "BlastFurnace": "blast_furnace",
                "BrewingStand": "brewing_stand", "ShulkerBox": "shulker_box"}.get(kind, kind.lower())}
        if t.get("LootTable"):
            key = t["LootTable"].removeprefix("loot_tables/").removesuffix(".json")
            if key not in loot:
                report["missing_loot"][key] += 1
            else:
                data["LootTable"] = "dec:rimeweave/" + loot[key]
                report["loot"] += 1
        elif t.get("Items"):
            data["Items"] = [stack(item) for item in t["Items"] if item.get("Name")]
        return data
    if kind not in ("Bed", "Skull", "FlowerPot", "ItemFrame", "GlowItemFrame", None):
        report["basic_tiles"][kind] += 1
    return None


def entity_record(pos, nbt):
    return {"pos": list(map(float, pos)), "blockPos": list(map(math.floor, pos)), "nbt": nbt}


def convert(path, dest, loot, report, key):
    with path.open("rb") as stream:
        source = pynbt.NBTFile(stream, little_endian=True)
    size = plain(source["size"])
    origin = plain(source["structure_world_origin"])
    structure = source["structure"]
    entities = []
    for tag in structure["entities"]:
        row = plain(tag)
        pos = [v - a for v, a in zip(row["Pos"], origin)]
        nbt = {"id": row["identifier"].removesuffix("_v2"), "Rotation": rotation(row.get("Rotation", [0, 0]))}
        if row.get("CustomName"):
            nbt["CustomName"] = json.dumps({"text": row["CustomName"]})
        entities.append(entity_record(pos, nbt))

    # 实体模板的 palette 可完全为空。基岩格子从 z 到 y 再到 x 递增。
    base = structure["palette"].get("default", {})
    entries = [plain(t) for t in base.get("block_palette", [])]
    tiles = {int(key): plain(t["block_entity_data"]) for key, t in base.get("block_position_data", {}).items()
             if "block_entity_data" in t}
    layers = structure["block_indices"]
    water = {i for i, cell in enumerate(layers[1]) if cell.value >= 0} if len(layers) > 1 else set()
    palette, lookup = [], {}

    def register(value):
        key = json.dumps(value, sort_keys=True)
        if key not in lookup:
            lookup[key] = len(palette)
            palette.append(value)
        return lookup[key]

    indices = [register(state(t)) for t in entries]
    if not indices:
        register({"Name": "minecraft:air"})
    # 只为携带附加数据的格子重新计算状态，避免百万次字典、字符串分配。
    overrides, tags = {}, {}
    for i in sorted(set(tiles) | water):
        t = tiles.get(i, {})
        cell = layers[0][i].value
        if cell < 0:
            continue
        block = entries[cell]
        overrides[i] = register(state(block, t, i in water))
        if t.get("id") in ("ItemFrame", "GlowItemFrame"):
            face = block["states"]["facing_direction"]
            x, yz = divmod(i, size[1] * size[2])
            y, z = divmod(yz, size[2])
            nbt = {"id": "minecraft:" + ("glow_" if t["id"] == "GlowItemFrame" else "") + "item_frame",
                   "Facing": byte(face), "ItemRotation": byte(round(t.get("ItemRotation", 0) / 45) % 8)}
            if t.get("Item", {}).get("Name"):
                nbt["Item"] = stack(t["Item"])
            entities.append(entity_record((x + 0.5, y + 0.5, z + 0.5), nbt))
        extra = block_entity(t, loot, report)
        if extra and extra["id"] == "minecraft:jigsaw":
            report["jigsaws"].append([key, extra["pool"], extra["target"], extra["name"], extra["final_state"]])
        if extra and "SpawnData" in extra:
            report["spawners"][extra["SpawnData"]["entity"]["id"]] += 1
        if extra:
            tags[i] = named("nbt", extra)
        if t.get("id"):
            report["tiles"][t["id"]] += 1
    cells = layers[0] if entries else []
    count = sum(cell.value >= 0 for cell in cells)
    for entry in palette:
        report["blocks"][entry["Name"]] += 1
    dest.parent.mkdir(parents=True, exist_ok=True)
    prefix = b"\x09" + string("pos") + struct.pack(">Bi", 3, 3)
    middle = b"\x03" + string("state")
    pack = struct.Struct(">iii").pack
    codes = [middle + struct.pack(">i", i) for i in range(len(palette))]
    with gzip.GzipFile(str(dest), "wb", compresslevel=5, mtime=0) as out:
        out.write(b"\x0a\x00\x00" + named("DataVersion", 3955) + named("size", size)
                  + named("palette", palette) + named("entities", entities))
        out.write(b"\x09" + string("blocks") + struct.pack(">Bi", 10, count))
        batch = bytearray()
        for i, cell in enumerate(cells):
            if cell.value < 0:
                continue
            x, yz = divmod(i, size[1] * size[2])
            y, z = divmod(yz, size[2])
            index = overrides.get(i, indices[cell.value])
            batch.extend(prefix + pack(x, y, z) + codes[index] + tags.get(i, b"") + b"\0")
            if len(batch) >= 65536:
                out.write(batch)
                batch.clear()
        out.write(batch + b"\0")
    return {"size": size, "blocks": count, "entities": len(entities), "palette": len(palette)}


if __name__ == "__main__":
    src, out = map(Path, sys.argv[1:3])
    loot = json.load(sys.stdin)
    report = {"jigsaws": [], "spawners": Counter(), "blocks": Counter(), "templates": {}, "tiles": Counter(), "basic_tiles": Counter(), "missing_loot": Counter(), "loot": 0}
    for path in sorted(src.rglob("*.mcstructure")):
        key = path.relative_to(src).with_suffix("").as_posix()
        report["templates"][key] = convert(path, out / (key + ".nbt"), loot, report, key)
    print(json.dumps(report))

