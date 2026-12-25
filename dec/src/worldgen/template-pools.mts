import * as processors from "./processors.mts";
import type { TemplatePool } from "@dec-development/rimeweave/worldgen";

export const abyssalTower: TemplatePool = { id: "abyssal_tower_pool", elements: [
    { template: "abyssal_tower" },
  ] };

export const altar: TemplatePool = { id: "altar_pool", elements: [
    { template: "altar" },
  ] };

export const ashCastle: TemplatePool = { id: "ash_castle_pool", elements: [
    { template: "ash_castle" },
  ] };

export const bambooRaft: TemplatePool = { id: "bamboo_raft_pool", elements: [
    { template: "bamboo_raft" },
  ] };

export const batCave: TemplatePool = { id: "bat_cave_pool", elements: [
    { template: "bat_cave" },
  ] };

export const campFire: TemplatePool = { id: "camp_fire_pool", elements: [
    { template: "camp_fire" },
  ] };

export const cemeteryStreetLamp: TemplatePool = { id: "cemetery/street_lamp_pool", elements: [
    { template: "cemetery/street_lamp_1" },
    { template: "cemetery/street_lamp_2" },
  ] };

export const cemeteryBuilding: TemplatePool = { id: "cemetery/building_pool", fallback: cemeteryStreetLamp, elements: [
    { template: "cemetery/cemetery_1", processor: processors.stoneBricksProcessor },
    { template: "cemetery/cemetery_2", processor: processors.stoneBricksProcessor },
    { template: "cemetery/cemetery_3", processor: processors.stoneBricksProcessor },
    { template: "cemetery/cemetery_4", processor: processors.stoneBricksProcessor },
    { template: "cemetery/cemetery_5", processor: processors.stoneBricksProcessor },
    { template: "cemetery/cemetery_6", processor: processors.stoneBricksProcessor },
  ] };

export const cemeteryBuried: TemplatePool = { id: "cemetery/buried_pool", elements: [
    { template: "cemetery/buried_1" },
    { template: "cemetery/buried_2" },
    { template: "cemetery/buried_3", weight: 2 },
    { template: "cemetery/buried_empty", weight: 15 },
  ] };

export const cemeteryGrave_2: TemplatePool = { id: "cemetery/grave_2_pool", elements: [
    { template: "cemetery/grave_2_1" },
    { template: "cemetery/grave_2_2" },
  ] };

export const cemeteryGrave_3: TemplatePool = { id: "cemetery/grave_3_pool", elements: [
    { template: "cemetery/grave_3_1" },
    { template: "cemetery/grave_3_2" },
  ] };

export const cemeteryRoad: TemplatePool = { id: "cemetery/road_pool", elements: [
    { template: "cemetery/road_1", processor: processors.cemeteryRoadProcessor, followTerrain: true, weight: 2 },
    { template: "cemetery/road_2", processor: processors.cemeteryRoadProcessor, followTerrain: true, weight: 2 },
    { template: "cemetery/road_3", processor: processors.cemeteryRoadProcessor, followTerrain: true, weight: 3 },
    { template: "cemetery/road_4", processor: processors.cemeteryRoadProcessor, followTerrain: true, weight: 2 },
    { template: "cemetery/road_cross_1", processor: processors.cemeteryRoadProcessor, followTerrain: true },
  ] };

export const challengerTower: TemplatePool = { id: "challenger_tower_pool", elements: [
    { template: "challenger_tower" },
  ] };

export const deepGarden: TemplatePool = { id: "deep_garden_pool", elements: [
    { template: "deep_garden" },
  ] };

export const enchantedHouse: TemplatePool = { id: "enchanted_house_pool", elements: [
    { template: "enchanted_house" },
  ] };

export const endVestiges: TemplatePool = { id: "end_vestiges_pool", elements: [
    { template: "end_vestiges" },
  ] };

export const endWitchHouse: TemplatePool = { id: "end_witch_house_pool", elements: [
    { template: "end_witch_house" },
  ] };

export const entityRandomGuard: TemplatePool = { id: "entity/random_guard", elements: [
    { template: "entity/soldier", weight: 3 },
    { template: "entity/archer", weight: 3 },
    { template: "entity/doctor" },
  ] };

export const entityRandomVillager: TemplatePool = { id: "entity/random_villager", elements: [
    { template: "entity/villager", weight: 3 },
    { template: "entity/soldier" },
    { template: "entity/archer" },
    { template: "entity/doctor" },
  ] };

export const everlastingWinterCityBeard: TemplatePool = { id: "everlasting_winter_city/beard_pool", elements: [
    { template: "everlasting_winter_city/beard" },
  ] };

export const everlastingWinterCityFloat: TemplatePool = { id: "everlasting_winter_city/float_pool", elements: [
    { template: "everlasting_winter_city/empty", weight: 40 },
    { template: "everlasting_winter_city/ice_crystal_1", processor: processors.iceProcessor, weight: 10 },
    { template: "everlasting_winter_city/ice_crystal_2", processor: processors.iceProcessor, weight: 10 },
    { template: "everlasting_winter_city/ice_crystal_3", processor: processors.iceProcessor, weight: 10 },
    { template: "everlasting_winter_city/snow_torch", processor: processors.iceProcessor, weight: 5 },
    { template: "everlasting_winter_city/snow_beacon", processor: processors.iceProcessor, weight: 2 },
    { template: "everlasting_winter_city/tower_1", processor: processors.iceAndBrickAndShelfProcessor, weight: 4 },
    { template: "everlasting_winter_city/tower_2", processor: processors.iceAndBrickAndShelfProcessor, weight: 4 },
    { template: "everlasting_winter_city/tower_3", processor: processors.iceAndBrickAndShelfProcessor, weight: 4 },
    { template: "everlasting_winter_city/tower_4", processor: processors.iceAndBrickAndShelfProcessor, weight: 2 },
  ] };

export const everlastingWinterCityTop_1: TemplatePool = { id: "everlasting_winter_city/top_1_pool", elements: [
    { template: "everlasting_winter_city/top_1_monster_1", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_1_monster_2", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_1_reward_1", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_1_reward_2", processor: processors.iceAndBrickAndShelfProcessor },
  ] };

export const everlastingWinterCityTop_2: TemplatePool = { id: "everlasting_winter_city/top_2_pool", elements: [
    { template: "everlasting_winter_city/top_2_monster_1", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_2_monster_2", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_2_reward_1", processor: processors.iceAndBrickAndShelfProcessor },
    { template: "everlasting_winter_city/top_2_reward_2", processor: processors.iceAndBrickAndShelfProcessor },
  ] };

export const everlastingWinterCityTower: TemplatePool = { id: "everlasting_winter_city/tower_pool", elements: [
    { template: "everlasting_winter_city/everlasting_winter_tower", processor: processors.iceBrickBlockProcessor },
  ] };

export const goblinHouse: TemplatePool = { id: "goblin_house_pool", elements: [
    { template: "goblin_house_1" },
  ] };

export const guardTower: TemplatePool = { id: "guard_tower_pool", elements: [
    { template: "guard_tower/guard_tower_1" },
    { template: "guard_tower/guard_tower_2" },
    { template: "guard_tower/guard_tower_3" },
  ] };

export const hauntedHouse: TemplatePool = { id: "haunted_house_pool", elements: [
    { template: "haunted_house/haunted_house_1" },
    { template: "haunted_house/haunted_house_2" },
  ] };

export const hunterHouse: TemplatePool = { id: "hunter_house_pool", elements: [
    { template: "hunter_house_1" },
  ] };

export const illusionerHouse: TemplatePool = { id: "illusioner_house_pool", elements: [
    { template: "illusioner_house_1" },
  ] };

export const magicForestMagicTree: TemplatePool = { id: "magic_forest/magic_tree_pool", elements: [
    { template: "magic_forest/magic_tree" },
  ] };

export const magicForestRoot: TemplatePool = { id: "magic_forest/root_pool", elements: [
    { template: "magic_forest/root_1", followTerrain: true },
    { template: "magic_forest/root_2", followTerrain: true },
    { template: "magic_forest/root_3", followTerrain: true },
  ] };

export const magicForestTree: TemplatePool = { id: "magic_forest/tree_pool", elements: [
    { template: "magic_forest/giant_tree" },
  ] };

export const muddyAltar: TemplatePool = { id: "muddy_altar_pool", elements: [
    { template: "muddy_altar" },
  ] };

export const netherLibrary: TemplatePool = { id: "nether_library_pool", elements: [
    { template: "nether_library" },
  ] };

export const pirateFleetGoods_3x4: TemplatePool = { id: "pirate_fleet/goods_3x4_pool", elements: [
    { template: "pirate_fleet_oak/goods_3x4_1" },
    { template: "pirate_fleet_oak/goods_3x4_2" },
    { template: "pirate_fleet_oak/goods_3x4_3" },
    { template: "pirate_fleet_oak/goods_3x4_4" },
    { template: "pirate_fleet_oak/goods_3x4_5" },
    { template: "pirate_fleet_oak/goods_3x4_6" },
  ] };

export const pirateFleetShipDarkOak: TemplatePool = { id: "pirate_fleet/ship_dark_oak_pool", elements: [
    { template: "pirate_fleet_dark_oak/ship_dark_oak_1" },
    { template: "pirate_fleet_dark_oak/ship_dark_oak_2" },
    { template: "pirate_fleet_dark_oak/empty_dark_oak", weight: 10 },
  ] };

export const pirateFleetShipDarkOakStart: TemplatePool = { id: "pirate_fleet/ship_dark_oak_start_pool", elements: [
    { template: "pirate_fleet_dark_oak/ship_dark_oak_1" },
  ] };

export const pirateFleetShipOak: TemplatePool = { id: "pirate_fleet/ship_oak_pool", elements: [
    { template: "pirate_fleet_oak/ship_oak_1" },
    { template: "pirate_fleet_oak/ship_oak_2" },
    { template: "pirate_fleet_oak/empty_oak", weight: 10 },
  ] };

export const pirateFleetShipSpruce: TemplatePool = { id: "pirate_fleet/ship_spruce_pool", elements: [
    { template: "pirate_fleet_spruce/ship_spruce_1", weight: 2 },
    { template: "pirate_fleet_spruce/ship_spruce_2" },
    { template: "pirate_fleet_spruce/ship_spruce_3", weight: 2 },
    { template: "pirate_fleet_spruce/empty_spruce", weight: 15 },
  ] };

export const plainTower: TemplatePool = { id: "plain_tower_pool", elements: [
    { template: "plain_tower" },
  ] };

export const ruinedHouse: TemplatePool = { id: "ruined_house_pool", elements: [
    { template: "ruined_house/ruined_house_1" },
    { template: "ruined_house/ruined_house_2" },
  ] };

export const ruinedMangrove: TemplatePool = { id: "ruined_mangrove_pool", elements: [
    { template: "ruined_mangrove/ruined_mangrove_1" },
    { template: "ruined_mangrove/ruined_mangrove_2" },
  ] };

export const ruinedMuddy: TemplatePool = { id: "ruined_muddy_pool", elements: [
    { template: "ruined_muddy/effigy_1" },
    { template: "ruined_muddy/effigy_2" },
    { template: "ruined_muddy/ruined_muddy_1" },
    { template: "ruined_muddy/ruined_muddy_2" },
    { template: "ruined_muddy/ruined_muddy_3" },
    { template: "ruined_muddy/ruined_muddy_4" },
    { template: "ruined_muddy/ruined_muddy_5" },
    { template: "ruined_muddy/ruined_stonecutter" },
    { template: "ruined_muddy/ruined_enchant_table" },
  ] };

export const ruinedOak: TemplatePool = { id: "ruined_oak_pool", elements: [
    { template: "ruined_oak_1" },
  ] };

export const ruinedStable: TemplatePool = { id: "ruined_stable_pool", elements: [
    { template: "ruined_stable" },
  ] };

export const shadowAltar: TemplatePool = { id: "shadow_altar_pool", elements: [
    { template: "shadow_altar" },
  ] };

export const soulRoomCap: TemplatePool = { id: "soul_room/cap_pool", elements: [
    { template: "soul_room/cap", processor: processors.blackstoneProcessor },
  ] };

export const soulRoomRoomBoss: TemplatePool = { id: "soul_room/room_boss_pool", elements: [
    { template: "soul_room/room_boss", processor: processors.blackstoneProcessor },
  ] };

export const soulRoomRoomBossUp: TemplatePool = { id: "soul_room/room_boss_up_pool", elements: [
    { template: "soul_room/room_boss_up", processor: processors.blackstoneProcessor },
  ] };

export const soulRoomRoom: TemplatePool = { id: "soul_room/room_pool", fallback: soulRoomCap, elements: [
    { template: "soul_room/room_nor_1", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_2", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_3", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_4", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_5", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_6", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_7", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_8", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_9", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_nor_10", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_har_1", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_har_2", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_har_3", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_small_1", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_small_2", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_small_3", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_small_4", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_small_5", processor: processors.blackstoneProcessor },
    { template: "soul_room/room_stair_1", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_stair_2", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_stair_3", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_stair_4", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_stair_5", processor: processors.blackstoneProcessor, weight: 2 },
    { template: "soul_room/room_ladder_1", processor: processors.soulRoomWayBlockedProcessor, weight: 3 },
  ] };

export const soulRoomWay: TemplatePool = { id: "soul_room/way_pool", fallback: soulRoomCap, elements: [
    { template: "soul_room/way_1", processor: processors.blackstoneProcessor, weight: 4 },
    { template: "soul_room/way_2", processor: processors.blackstoneProcessor },
    { template: "soul_room/way_3", processor: processors.blackstoneProcessor },
    { template: "soul_room/way_4", processor: processors.blackstoneProcessor },
    { template: "soul_room/way_blocked_1", processor: processors.soulRoomWayBlockedProcessor },
    { template: "soul_room/way_blocked_2", processor: processors.soulRoomWayBlockedProcessor },
  ] };

export const storehousePlain: TemplatePool = { id: "storehouse_plain_pool", elements: [
    { template: "storehouse_plain" },
  ] };

export const towerOfWatcher: TemplatePool = { id: "tower_of_watcher_pool", elements: [
    { template: "tower_of_watcher" },
  ] };

export const warehouseOfWatcher: TemplatePool = { id: "warehouse_of_watcher_pool", elements: [
    { template: "warehouse_of_watcher" },
  ] };

export const templatePools: readonly TemplatePool[] = [
  abyssalTower,
  altar,
  ashCastle,
  bambooRaft,
  batCave,
  campFire,
  cemeteryBuilding,
  cemeteryBuried,
  cemeteryGrave_2,
  cemeteryGrave_3,
  cemeteryRoad,
  cemeteryStreetLamp,
  challengerTower,
  deepGarden,
  enchantedHouse,
  endVestiges,
  endWitchHouse,
  entityRandomGuard,
  entityRandomVillager,
  everlastingWinterCityBeard,
  everlastingWinterCityFloat,
  everlastingWinterCityTop_1,
  everlastingWinterCityTop_2,
  everlastingWinterCityTower,
  goblinHouse,
  guardTower,
  hauntedHouse,
  hunterHouse,
  illusionerHouse,
  magicForestMagicTree,
  magicForestRoot,
  magicForestTree,
  muddyAltar,
  netherLibrary,
  pirateFleetGoods_3x4,
  pirateFleetShipDarkOak,
  pirateFleetShipDarkOakStart,
  pirateFleetShipOak,
  pirateFleetShipSpruce,
  plainTower,
  ruinedHouse,
  ruinedMangrove,
  ruinedMuddy,
  ruinedOak,
  ruinedStable,
  shadowAltar,
  soulRoomCap,
  soulRoomRoomBoss,
  soulRoomRoomBossUp,
  soulRoomRoom,
  soulRoomWay,
  storehousePlain,
  towerOfWatcher,
  warehouseOfWatcher,
];
