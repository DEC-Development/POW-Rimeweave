/** 客户端 attachables。资源标识、渲染参数与动画绑定。 */
export default {
  "attachables/abyssal_controller_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:abyssal_controller_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/abyssal_controller_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/agent_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:agent_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/agent_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/alex_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:alex_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/alex_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/allay_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:allay_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/allay_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/amethyst_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:amethyst_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/amethyst_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/amethyst_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:amethyst_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/amethyst_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/amethyst_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:amethyst_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/amethyst_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/amethyst_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:amethyst_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/amethyst_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/archer_hat.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:archer_hat",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/archer_hat","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;","animate":["hat_scale"]},
      animations: {"hat_scale":"animation.humanoid.armor.hat.scale"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/arctic_fox_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:arctic_fox_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/arctic_fox_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ash_blaze_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ash_blaze_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ash_blaze_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ash_knight_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ash_knight_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ash_knight_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ash_pufferfish_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ash_pufferfish_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ash_pufferfish_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/axolotl_blue_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:axolotl_blue_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/axolotl_blue_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/axolotl_cyan_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:axolotl_cyan_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/axolotl_cyan_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/axolotl_gold_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:axolotl_gold_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/axolotl_gold_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/axolotl_lucy_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:axolotl_lucy_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/axolotl_lucy_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/axolotl_wild_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:axolotl_wild_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/axolotl_wild_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/bat_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:bat_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/bat_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/bee_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:bee_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/bee_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/black_courtesy.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:black_courtesy",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/black_courtesy","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;","animate":["hat_scale"]},
      animations: {"hat_scale":"animation.humanoid.armor.hat.scale"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/black_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:black_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/black_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/black_shorts.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:black_shorts",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/black_shorts","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/blaze_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:blaze_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/blaze_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/blue_cat_ears.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:blue_cat_ears",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/blue_cat_ears","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/blue_gem_hat.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:blue_gem_hat",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/blue_gem_hat","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;","animate":["hat_scale"]},
      animations: {"hat_scale":"animation.humanoid.armor.hat.scale"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/boomber_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:boomber_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/boomber_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/brown_bear_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:brown_bear_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/brown_bear_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/brown_mooshroom_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:brown_mooshroom_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/brown_mooshroom_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/camouflage_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:camouflage_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/camouflage_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/cave_spider_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:cave_spider_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/cave_spider_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/chicken_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:chicken_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/chicken_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/christmas_cap.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:christmas_cap",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/christmas_cap","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.christmas_cap"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/cow_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:cow_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/cow_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/creeper_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:creeper_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/creeper_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/crimson_slime_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:crimson_slime_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/crimson_slime_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/crying_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:crying_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/crying_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/crying_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:crying_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/crying_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/crying_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:crying_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/crying_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/crying_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:crying_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/crying_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dark_blue_jacket.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dark_blue_jacket",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dark_blue_jacket","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes_with_hood"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dark_snow_man_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dark_snow_man_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dark_snow_man_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dark_werewolf_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dark_werewolf_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dark_werewolf_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dark_zombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dark_zombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dark_zombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dirt_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dirt_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dirt_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dirt_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dirt_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dirt_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dirt_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dirt_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dirt_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dirt_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dirt_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dirt_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/dolphin_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:dolphin_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/dolphin_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/drowned_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:drowned_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/drowned_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/elf_of_ash_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:elf_of_ash_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/elf_of_ash_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/elf_of_chaos_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:elf_of_chaos_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/elf_of_chaos_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/elf_of_deep_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:elf_of_deep_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/elf_of_deep_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/elf_of_leaves_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:elf_of_leaves_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/elf_of_leaves_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/emerald_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:emerald_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/emerald_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/emerald_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:emerald_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/emerald_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/emerald_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:emerald_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/emerald_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/emerald_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:emerald_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/emerald_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/end_stone_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:end_stone_golem_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/end_stone_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ender_witch_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ender_witch_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ender_witch_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/enderman_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:enderman_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/enderman_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/entity_soul_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:entity_soul_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/entity_soul_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/es_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:es_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/es_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/es_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:es_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/es_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/es_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:es_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/es_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/everlasting_winter_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:everlasting_winter_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/everlasting_winter_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/everlasting_winter_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:everlasting_winter_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/everlasting_winter_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/everlasting_winter_ghast_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:everlasting_winter_ghast_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/everlasting_winter_ghast_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/everlasting_winter_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:everlasting_winter_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/everlasting_winter_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/everlasting_winter_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:everlasting_winter_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/everlasting_winter_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/evil_snow_man_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:evil_snow_man_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/evil_snow_man_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/farmer_hat.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:farmer_hat",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/farmer_hat","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;","animate":["hat_scale"]},
      animations: {"hat_scale":"animation.humanoid.armor.hat.scale"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/following_particle.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:following_particle",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/following_particle","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.player.armor.following_particle"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/formal_style_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:formal_style_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/formal_style_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/formal_style_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:formal_style_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/formal_style_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/fox_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:fox_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/fox_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frank_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frank_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frank_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frozen_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frozen_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frozen_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frozen_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frozen_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frozen_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frozen_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frozen_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frozen_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frozen_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frozen_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frozen_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/frozen_spider_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:frozen_spider_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/frozen_spider_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/gargoyle_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:gargoyle_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/gargoyle_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ghast_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ghast_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ghast_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/giant_bat_wings.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:giant_bat_wings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/giant_bat_wings","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.giant_bat_wings"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;","animate":["flip"]},
      animations: {"flip":"animation.humanoid.armor.giant_bat_wings.flap"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/gingerbread_man_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:gingerbread_man_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/gingerbread_man_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/glamor_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:glamor_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/glamor_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/glamor_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:glamor_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/glamor_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/glamor_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:glamor_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/glamor_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/glass_tank.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:glass_tank",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/glass_tank","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/goblin_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:goblin_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/goblin_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/gray_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:gray_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/grey_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/guardian_elder_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:guardian_elder_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/guardian_elder_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/guardian_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:guardian_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/guardian_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/hanyi_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:hanyi_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/hanyi_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/hanyi_hair_accessories.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:hanyi_hair_accessories",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/hanyi_hair_accessories","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/hanyi_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:hanyi_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/hanyi_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/hanyi_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:hanyi_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/hanyi_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/host_of_deep_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:host_of_deep_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/host_of_deep_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/husk_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:husk_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/husk_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ice_blaze_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ice_blaze_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ice_blaze_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/ice_zombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:ice_zombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/ice_zombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/illager_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:illager_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/illager_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/iron_bow.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:iron_bow",
    settings: {
      materials: {"default":"entity_alphatest","enchanted":"entity_alphatest_glint"},
      textures: {
        default: "textures/items/iron_bow_standby",
        bow_pulling_0: "textures/items/iron_bow_pulling_0",
        bow_pulling_1: "textures/items/iron_bow_pulling_1",
        bow_pulling_2: "textures/items/iron_bow_pulling_2",
        enchanted: "textures/misc/enchanted_item_glint"
      },
      geometry: {
        default: "geometry.bow_standby",
        bow_pulling_0: "geometry.bow_pulling_0",
        bow_pulling_1: "geometry.bow_pulling_1",
        bow_pulling_2: "geometry.bow_pulling_2"
      },
      animations: {"wield":"animation.bow.wield","wield_first_person_pull":"animation.bow.wield_first_person_pull"},
      scripts: {
        pre_animation: [
          "variable.charge_amount = math.clamp((query.main_hand_item_max_duration - (query.main_hand_item_use_duration - query.frame_alpha + 1.0)) / 10.0, 0.0, 1.0f);"
        ],
        animate: ["wield",{"wield_first_person_pull":"query.main_hand_item_use_duration > 0.0f && c.is_first_person"}]
      },
      render_controllers: ["controller.render.bow"]
    },
    body: {}
  },
  "attachables/iron_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:iron_golem_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/iron_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/jacket.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:jacket",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/jacket","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/jiuzhi_jacket.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:jiuzhi_jacket",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/jiuzhi_jacket","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/jiuzhi_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:jiuzhi_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/jiuzhi_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/jiuzhi_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:jiuzhi_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/jiuzhi_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/knight_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:knight_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/knight_helmet","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lava_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lava_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lava_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lava_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lava_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lava_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lava_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lava_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lava_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lava_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lava_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lava_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/leaves_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:leaves_golem_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/leaves_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lester_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lester_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lester_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes_with_hood"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lester_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lester_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lester_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/lester_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:lester_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/lester_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/magma_cube_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:magma_cube_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/magma_cube_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/mooshroom_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:mooshroom_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/mooshroom_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/mummy_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:mummy_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/mummy_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/mummy_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:mummy_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/mummy_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/mushroom_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:mushroom_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/mushroom_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/mystical_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:mystical_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/mystical_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/nether_creeper_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:nether_creeper_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/nether_creeper_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/nether_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:nether_golem_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/nether_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/nether_phantom_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:nether_phantom_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/nether_phantom_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/nether_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:nether_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/nether_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/nether_skeleton_wizard_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:nether_skeleton_wizard_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/nether_skeleton_wizard_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/obsidian_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:obsidian_golem_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/obsidian_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/old_monster_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:old_monster_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/old_monster_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/phantom_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:phantom_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/phantom_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/pig_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:pig_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/pig_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/piglin_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:piglin_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/piglin_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/piglin_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:piglin_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/piglin_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/pigzombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:pigzombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/pigzombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/player_ghost_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:player_ghost_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/player_ghost_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/polar_wolf_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:polar_wolf_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/polar_wolf_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/polarbear_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:polarbear_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/polarbear_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/predators_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:predators_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/predators_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/prehistoric_monster_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:prehistoric_monster_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/prehistoric_monster_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/pufferfish_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:pufferfish_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/pufferfish_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/radiate_creeper_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:radiate_creeper_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/radiate_creeper_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/radiate_enderman_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:radiate_enderman_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/radiate_enderman_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/red_gem_hat.json": {
    version: "1.10.0",
    kind: "minecraft:attachable",
    id: "dec:red_gem_hat",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/red_gem_hat","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;","animate":["hat_scale"]},
      animations: {"hat_scale":"animation.humanoid.armor.hat.scale"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/rumorer_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:rumorer_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/rumorer_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/rupert_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:rupert_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/rupert_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/rupert_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:rupert_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/rupert_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/rupert_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:rupert_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/rupert_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/rupert_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:rupert_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/rupert_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/sea_turtle_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:sea_turtle_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/sea_turtle_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shadow_creeper_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shadow_creeper_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shadow_creeper_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shadow_of_sea_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shadow_of_sea_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shadow_of_sea_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shadow_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shadow_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shadow_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shadow_zombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shadow_zombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shadow_zombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shulker_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shulker_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shulker_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/shulker_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:shulker_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/shulker_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/skeleton_assassin_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:skeleton_assassin_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/skeleton_assassin_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/skeleton_knight_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:skeleton_knight_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/skeleton_knight_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/slime_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:slime_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/slime_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/soul_blaze_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:soul_blaze_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/soul_blaze_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/soul_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:soul_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/soul_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/soul_zombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:soul_zombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/soul_zombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/spider_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:spider_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/spider_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/squid_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:squid_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/squid_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/steel_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:steel_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/steel_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/steel_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:steel_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/steel_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/steel_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:steel_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/steel_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/steel_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:steel_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/steel_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/steve_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:steve_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/steve_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stone_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stone_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stone_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stone_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stone_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stone_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stone_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stone_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stone_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stone_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stone_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stone_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stray_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stray_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stray_chestplate","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stray_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stray_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stray_helmet","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stray_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stray_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stray_leggings","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/stray_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:stray_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/stray_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/strider_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:strider_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/strider_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/striped_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:striped_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/striped_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/swamp_drowned_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:swamp_drowned_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/swamp_drowned_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/swamp_golem_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:swamp_golem_mask",
    settings: {
      materials: {"default":"enderman","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/swamp_golem_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/tnt_creeper_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:tnt_creeper_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/tnt_creeper_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/turtle_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:turtle_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/turtle_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/turtle_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:turtle_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/turtle_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/turtle_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:turtle_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/turtle_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/uniform_clothes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:uniform_clothes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/uniform_clothes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/uniform_pants.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:uniform_pants",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/uniform_pants","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/vengeful_ghost_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:vengeful_ghost_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/vengeful_ghost_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/vex_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:vex_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/vex_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/villager_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:villager_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/villager_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wandering_trader_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wandering_trader_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wandering_trader_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/warped_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:warped_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/warped_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/werewolf_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:werewolf_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/werewolf_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/white_shoes.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:white_shoes",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/white_shoes","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/white_t_shirt.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:white_t_shirt",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/white_t_shirt","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wings_from_deep.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wings_from_deep",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wings_from_deep","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.wings_from_deep"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/witch_hat.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:witch_hat",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/witch_hat","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.witch_hat"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/witch_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:witch_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/witch_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wither_invulnerable_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wither_invulnerable_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wither_invulnerable_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wither_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wither_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wither_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wither_skeleton_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wither_skeleton_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wither_skeleton_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wolf_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wolf_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wolf_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wood_boots.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wood_boots",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wood_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.boots"},
      scripts: {"parent_setup":"variable.boot_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wood_chestplate.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wood_chestplate",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wood_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.chestplate"},
      scripts: {"parent_setup":"variable.chest_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wood_helmet.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wood_helmet",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wood_1","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.helmet"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/wood_leggings.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:wood_leggings",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/wood_2","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.humanoid.armor.leggings"},
      scripts: {"parent_setup":"variable.leg_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/zombie_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:zombie_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/zombie_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/zombie_summoner_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:zombie_summoner_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/zombie_summoner_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/zombie_villager_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:zombie_villager_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/zombie_villager_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  },
  "attachables/zombie_warrior_mask.json": {
    version: "1.8.0",
    kind: "minecraft:attachable",
    id: "dec:zombie_warrior_mask",
    settings: {
      materials: {"default":"armor","enchanted":"armor_enchanted"},
      textures: {"default":"textures/models/armor/zombie_warrior_mask","enchanted":"textures/misc/enchanted_item_glint"},
      geometry: {"default":"geometry.clothes"},
      scripts: {"parent_setup":"variable.helmet_layer_visible = 0.0;"},
      render_controllers: ["controller.render.armor"]
    },
    body: {}
  }
};
