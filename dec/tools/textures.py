"""将基岩 TGA 贴图转成 Java 可读取的 RGBA PNG，保留透明通道。"""
from pathlib import Path
import sys
from PIL import Image

source, target = map(Path, sys.argv[1:3])
for path in sorted(source.rglob("*.tga")):
    relative = path.relative_to(source).as_posix().lower().replace(" ", "_")
    output = (target / relative).with_suffix(".png")
    if path.with_suffix(".png").exists():
        continue
    output.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(path) as image:
        image.convert("RGBA").save(output)


# 1.21.1 的原版物品表没有铜装备和铜粒。沿用 Dec 的像素轮廓，替换成铜色。
from PIL import ImageOps
(target / "items").mkdir(parents=True, exist_ok=True)
for name, original in {
    "nugget": "steel_nugget", "sword": "amethyst_sword",
    "helmet": "wood_helmet", "chestplate": "wood_chestplate",
    "leggings": "wood_leggings", "boots": "wood_boots"
}.items():
    with Image.open(source / "items" / (original + ".png")) as sprite:
        rgba = sprite.convert("RGBA")
        result = ImageOps.colorize(ImageOps.grayscale(rgba), "#482119", "#ffdfb7", "#c46a45")
        result.putalpha(rgba.getchannel("A"))
        result.save(target / "items" / ("compat_copper_" + name + ".png"))
