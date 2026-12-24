/** 结构片段的权重默认为一，投影默认为刚性。 */
export type PoolElement = {
  readonly template: string; readonly processor?: string; readonly projection?: "terrain_matching"; readonly weight?: number;
};
export interface TemplatePool { readonly id: string; readonly file?: string; readonly fallback?: string; readonly elements: readonly PoolElement[] }
export const templatePools: readonly TemplatePool[] = [
  { id: "abyssal_tower_pool", elements: [
    { template: "abyssal_tower" },
  ] },
  { id: "altar_pool", elements: [
    { template: "altar" },
  ] },
  { id: "ash_castle_pool", elements: [
    { template: "ash_castle" },
  ] },
  { id: "bamboo_raft_pool", elements: [
    { template: "bamboo_raft" },
  ] },
  { id: "bat_cave_pool", elements: [
    { template: "bat_cave" },
  ] },
  { id: "camp_fire_pool", elements: [
    { template: "camp_fire" },
  ] },
  { id: "cemetery/building_pool", fallback: "dec:cemetery/street_lamp_pool", elements: [
    { template: "cemetery/cemetery_1", processor: "dec:stone_bricks_processor" },
    { template: "cemetery/cemetery_2", processor: "dec:stone_bricks_processor" },
    { template: "cemetery/cemetery_3", processor: "dec:stone_bricks_processor" },
    { template: "cemetery/cemetery_4", processor: "dec:stone_bricks_processor" },
    { template: "cemetery/cemetery_5", processor: "dec:stone_bricks_processor" },
    { template: "cemetery/cemetery_6", processor: "dec:stone_bricks_processor" },
  ] },
  { id: "cemetery/buried_pool", elements: [
    { template: "cemetery/buried_1" },
    { template: "cemetery/buried_2" },
    { template: "cemetery/buried_3", weight: 2 },
    { template: "cemetery/buried_empty", weight: 15 },
  ] },
  { id: "cemetery/grave_2_pool", elements: [
    { template: "cemetery/grave_2_1" },
    { template: "cemetery/grave_2_2" },
  ] },
  { id: "cemetery/grave_3_pool", elements: [
    { template: "cemetery/grave_3_1" },
    { template: "cemetery/grave_3_2" },
  ] },
  { id: "cemetery/road_pool", elements: [
    { template: "cemetery/road_1", processor: "dec:cemetery_road_processor", projection: "terrain_matching", weight: 2 },
    { template: "cemetery/road_2", processor: "dec:cemetery_road_processor", projection: "terrain_matching", weight: 2 },
    { template: "cemetery/road_3", processor: "dec:cemetery_road_processor", projection: "terrain_matching", weight: 3 },
    { template: "cemetery/road_4", processor: "dec:cemetery_road_processor", projection: "terrain_matching", weight: 2 },
    { template: "cemetery/road_cross_1", processor: "dec:cemetery_road_processor", projection: "terrain_matching" },
  ] },
  { id: "cemetery/street_lamp_pool", elements: [
    { template: "cemetery/street_lamp_1" },
    { template: "cemetery/street_lamp_2" },
  ] },
  { id: "challenger_tower_pool", file: "challenger_tower", elements: [
    { template: "challenger_tower" },
  ] },
  { id: "deep_garden_pool", elements: [
    { template: "deep_garden" },
  ] },
  { id: "enchanted_house_pool", elements: [
    { template: "enchanted_house" },
  ] },
  { id: "end_vestiges_pool", elements: [
    { template: "end_vestiges" },
  ] },
  { id: "end_witch_house_pool", elements: [
    { template: "end_witch_house" },
  ] },
  { id: "entity/random_guard", elements: [
    { template: "entity/soldier", weight: 3 },
    { template: "entity/archer", weight: 3 },
    { template: "entity/doctor" },
  ] },
  { id: "entity/random_villager", elements: [
    { template: "entity/villager", weight: 3 },
    { template: "entity/soldier" },
    { template: "entity/archer" },
    { template: "entity/doctor" },
  ] },
  { id: "everlasting_winter_city/beard_pool", elements: [
    { template: "everlasting_winter_city/beard" },
  ] },
  { id: "everlasting_winter_city/float_pool", elements: [
    { template: "everlasting_winter_city/empty", weight: 40 },
    { template: "everlasting_winter_city/ice_crystal_1", processor: "dec:ice_processor", weight: 10 },
    { template: "everlasting_winter_city/ice_crystal_2", processor: "dec:ice_processor", weight: 10 },
    { template: "everlasting_winter_city/ice_crystal_3", processor: "dec:ice_processor", weight: 10 },
    { template: "everlasting_winter_city/snow_torch", processor: "dec:ice_processor", weight: 5 },
    { template: "everlasting_winter_city/snow_beacon", processor: "dec:ice_processor", weight: 2 },
    { template: "everlasting_winter_city/tower_1", processor: "dec:ice_and_brick_and_shelf_processor", weight: 4 },
    { template: "everlasting_winter_city/tower_2", processor: "dec:ice_and_brick_and_shelf_processor", weight: 4 },
    { template: "everlasting_winter_city/tower_3", processor: "dec:ice_and_brick_and_shelf_processor", weight: 4 },
    { template: "everlasting_winter_city/tower_4", processor: "dec:ice_and_brick_and_shelf_processor", weight: 2 },
  ] },
  { id: "everlasting_winter_city/top_1_pool", elements: [
    { template: "everlasting_winter_city/top_1_monster_1", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_1_monster_2", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_1_reward_1", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_1_reward_2", processor: "dec:ice_and_brick_and_shelf_processor" },
  ] },
  { id: "everlasting_winter_city/top_2_pool", elements: [
    { template: "everlasting_winter_city/top_2_monster_1", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_2_monster_2", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_2_reward_1", processor: "dec:ice_and_brick_and_shelf_processor" },
    { template: "everlasting_winter_city/top_2_reward_2", processor: "dec:ice_and_brick_and_shelf_processor" },
  ] },
  { id: "everlasting_winter_city/tower_pool", elements: [
    { template: "everlasting_winter_city/everlasting_winter_tower", processor: "dec:ice_brick_block_processor" },
  ] },
  { id: "goblin_house_pool", elements: [
    { template: "goblin_house_1" },
  ] },
  { id: "guard_tower_pool", elements: [
    { template: "guard_tower/guard_tower_1" },
    { template: "guard_tower/guard_tower_2" },
    { template: "guard_tower/guard_tower_3" },
  ] },
  { id: "haunted_house_pool", elements: [
    { template: "haunted_house/haunted_house_1" },
    { template: "haunted_house/haunted_house_2" },
  ] },
  { id: "hunter_house_pool", elements: [
    { template: "hunter_house_1" },
  ] },
  { id: "illusioner_house_pool", elements: [
    { template: "illusioner_house_1" },
  ] },
  { id: "magic_forest/magic_tree_pool", elements: [
    { template: "magic_forest/magic_tree" },
  ] },
  { id: "magic_forest/root_pool", elements: [
    { template: "magic_forest/root_1", projection: "terrain_matching" },
    { template: "magic_forest/root_2", projection: "terrain_matching" },
    { template: "magic_forest/root_3", projection: "terrain_matching" },
  ] },
  { id: "magic_forest/tree_pool", elements: [
    { template: "magic_forest/giant_tree" },
  ] },
  { id: "muddy_altar_pool", elements: [
    { template: "muddy_altar" },
  ] },
  { id: "nether_library_pool", elements: [
    { template: "nether_library" },
  ] },
  { id: "pirate_fleet/goods_3x4_pool", elements: [
    { template: "pirate_fleet_oak/goods_3x4_1" },
    { template: "pirate_fleet_oak/goods_3x4_2" },
    { template: "pirate_fleet_oak/goods_3x4_3" },
    { template: "pirate_fleet_oak/goods_3x4_4" },
    { template: "pirate_fleet_oak/goods_3x4_5" },
    { template: "pirate_fleet_oak/goods_3x4_6" },
  ] },
  { id: "pirate_fleet/ship_dark_oak_pool", elements: [
    { template: "pirate_fleet_dark_oak/ship_dark_oak_1" },
    { template: "pirate_fleet_dark_oak/ship_dark_oak_2" },
    { template: "pirate_fleet_dark_oak/empty_dark_oak", weight: 10 },
  ] },
  { id: "pirate_fleet/ship_dark_oak_start_pool", elements: [
    { template: "pirate_fleet_dark_oak/ship_dark_oak_1" },
  ] },
  { id: "pirate_fleet/ship_oak_pool", elements: [
    { template: "pirate_fleet_oak/ship_oak_1" },
    { template: "pirate_fleet_oak/ship_oak_2" },
    { template: "pirate_fleet_oak/empty_oak", weight: 10 },
  ] },
  { id: "pirate_fleet/ship_spruce_pool", elements: [
    { template: "pirate_fleet_spruce/ship_spruce_1", weight: 2 },
    { template: "pirate_fleet_spruce/ship_spruce_2" },
    { template: "pirate_fleet_spruce/ship_spruce_3", weight: 2 },
    { template: "pirate_fleet_spruce/empty_spruce", weight: 15 },
  ] },
  { id: "plain_tower_pool", elements: [
    { template: "plain_tower" },
  ] },
  { id: "ruined_house_pool", elements: [
    { template: "ruined_house/ruined_house_1" },
    { template: "ruined_house/ruined_house_2" },
  ] },
  { id: "ruined_mangrove_pool", elements: [
    { template: "ruined_mangrove/ruined_mangrove_1" },
    { template: "ruined_mangrove/ruined_mangrove_2" },
  ] },
  { id: "ruined_muddy_pool", elements: [
    { template: "ruined_muddy/effigy_1" },
    { template: "ruined_muddy/effigy_2" },
    { template: "ruined_muddy/ruined_muddy_1" },
    { template: "ruined_muddy/ruined_muddy_2" },
    { template: "ruined_muddy/ruined_muddy_3" },
    { template: "ruined_muddy/ruined_muddy_4" },
    { template: "ruined_muddy/ruined_muddy_5" },
    { template: "ruined_muddy/ruined_stonecutter" },
    { template: "ruined_muddy/ruined_enchant_table" },
  ] },
  { id: "ruined_oak_pool", elements: [
    { template: "ruined_oak_1" },
  ] },
  { id: "ruined_stable_pool", elements: [
    { template: "ruined_stable" },
  ] },
  { id: "shadow_altar_pool", elements: [
    { template: "shadow_altar" },
  ] },
  { id: "soul_room/cap_pool", elements: [
    { template: "soul_room/cap", processor: "dec:blackstone_processor" },
  ] },
  { id: "soul_room/room_boss_pool", elements: [
    { template: "soul_room/room_boss", processor: "dec:blackstone_processor" },
  ] },
  { id: "soul_room/room_boss_up_pool", elements: [
    { template: "soul_room/room_boss_up", processor: "dec:blackstone_processor" },
  ] },
  { id: "soul_room/room_pool", fallback: "dec:soul_room/cap_pool", elements: [
    { template: "soul_room/room_nor_1", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_2", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_3", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_4", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_5", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_6", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_7", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_8", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_9", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_nor_10", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_har_1", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_har_2", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_har_3", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_small_1", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_small_2", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_small_3", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_small_4", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_small_5", processor: "dec:blackstone_processor" },
    { template: "soul_room/room_stair_1", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_stair_2", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_stair_3", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_stair_4", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_stair_5", processor: "dec:blackstone_processor", weight: 2 },
    { template: "soul_room/room_ladder_1", processor: "dec:soul_room_way_blocked_processor", weight: 3 },
  ] },
  { id: "soul_room/way_pool", fallback: "dec:soul_room/cap_pool", elements: [
    { template: "soul_room/way_1", processor: "dec:blackstone_processor", weight: 4 },
    { template: "soul_room/way_2", processor: "dec:blackstone_processor" },
    { template: "soul_room/way_3", processor: "dec:blackstone_processor" },
    { template: "soul_room/way_4", processor: "dec:blackstone_processor" },
    { template: "soul_room/way_blocked_1", processor: "dec:soul_room_way_blocked_processor" },
    { template: "soul_room/way_blocked_2", processor: "dec:soul_room_way_blocked_processor" },
  ] },
  { id: "storehouse_plain_pool", elements: [
    { template: "storehouse_plain" },
  ] },
  { id: "tower_of_watcher_pool", elements: [
    { template: "tower_of_watcher" },
  ] },
  { id: "warehouse_of_watcher_pool", elements: [
    { template: "warehouse_of_watcher" },
  ] },
];
