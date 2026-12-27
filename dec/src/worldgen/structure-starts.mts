import * as pools from "./template-pools.mts";
import type { StructureStart } from "@dec-development/rimeweave/worldgen";

const flatPlains: StructureStart["biomes"] = b => b.overworld && b.plains && !b.river && !b.lakes && !b.ocean && !b.mountain && !b.hills;
const dryMesa: StructureStart["biomes"] = b => b.overworld && b.mesa && !b.river && !b.lakes && !b.ocean;
const dryTaiga: StructureStart["biomes"] = b => b.overworld && b.taiga && !b.river && !b.lakes && !b.ocean;
const crimsonForest: StructureStart["biomes"] = b => b.crimsonForest;
const dryJungle: StructureStart["biomes"] = b => b.overworld && b.jungle && !b.river && !b.lakes && !b.ocean;
const theEnd: StructureStart["biomes"] = b => b.end;
const mangrove: StructureStart["biomes"] = b => b.overworld && b.mangroveSwamp && !b.ocean;
const plains: StructureStart["biomes"] = b => b.overworld && b.plains && !b.ocean;

export const structureStarts: readonly StructureStart[] = [
  {
    id: "abyssal_tower",
    biomes: b => b.overworld && b.ocean && !b.frozen,
    pool: pools.abyssalTower, depth: 10, height: -121, terrain: "none", surface: true
  },
  {
    id: "altar",
    biomes: flatPlains,
    pool: pools.altar, depth: 10, height: 1, terrain: "blend", surface: true
  },
  {
    id: "ash_castle",
    biomes: b => b.basaltDeltas,
    pool: pools.ashCastle, depth: 11, height: [4, 8]
  },
  {
    id: "bamboo_raft",
    biomes: b => b.overworld && (b.river || b.lakes) && !b.frozen && !b.beach,
    pool: pools.bambooRaft, depth: 4, height: 1, terrain: "none", surface: true
  },
  {
    id: "bat_cave",
    biomes: dryMesa,
    pool: pools.batCave, depth: 10, height: -24, surface: true
  },
  {
    id: "camp_fire",
    biomes: dryTaiga,
    pool: pools.campFire, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "cemetery",
    biomes: b => b.overworld && b.forest && !b.hill && !b.extremeHills && !b.river && !b.lakes && !b.ocean && !b.mountain && !b.hills,
    pool: pools.cemeteryBuilding, phase: "terrain", depth: 4, height: 0, terrain: "blend", surface: true
  },
  {
    id: "challenger_tower",
    biomes: b => b.overworld && !b.river && !b.lakes && !b.ocean,
    pool: pools.challengerTower, depth: 10, height: -65, surface: true
  },
  {
    id: "deep_garden",
    biomes: crimsonForest,
    pool: pools.deepGarden, depth: 11, height: [18, 86]
  },
  {
    id: "enchanted_house",
    biomes: dryJungle,
    pool: pools.enchantedHouse, depth: 10, height: -2, terrain: "blend", surface: true
  },
  {
    id: "end_vestiges",
    biomes: theEnd,
    pool: pools.endVestiges, phase: "terrain", depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "end_witch_house",
    biomes: theEnd,
    pool: pools.endWitchHouse, phase: "terrain", depth: 10, height: -2, terrain: "blend", surface: true
  },
  {
    id: "everlasting_winter_city",
    biomes: b => b.overworld && ((b.ocean && b.frozen) || (!b.ocean && b.cold) || b.ice) && b.frozen,
    pool: pools.everlastingWinterCityTower, depth: 20, height: 2, surface: true, maxDistance: 128, padding: [0, 0]
  },
  {
    id: "goblin_house",
    biomes: dryMesa,
    pool: pools.goblinHouse, depth: 10, height: -2, terrain: "blend", surface: true
  },
  {
    id: "guard_tower",
    biomes: flatPlains,
    pool: pools.guardTower, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "haunted_house",
    biomes: b => b.overworld && b.forest && !b.river && !b.lakes && !b.ocean && !b.mountain && !b.hills,
    pool: pools.hauntedHouse, depth: 10, height: -1, terrain: "blend", surface: true
  },
  {
    id: "hunter_house",
    biomes: dryTaiga,
    pool: pools.hunterHouse, depth: 10, height: -1, terrain: "blend", surface: true
  },
  {
    id: "illusioner_house",
    biomes: dryJungle,
    pool: pools.illusionerHouse, depth: 10, height: 1, terrain: "blend", surface: true
  },
  {
    id: "magic_forest",
    biomes: b => b.overworld && b.forest && !b.taiga && !b.frozen && !b.darkOak && !b.river && !b.lakes && !b.ocean,
    pool: pools.magicForestMagicTree, phase: "terrain", depth: 4, height: -10, surface: true, maxDistance: 128
  },
  {
    id: "muddy_altar",
    biomes: mangrove,
    pool: pools.muddyAltar, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "nether_library",
    biomes: crimsonForest,
    pool: pools.netherLibrary, depth: 11, height: [-61, -25]
  },
  {
    id: "pirate_fleet_dark_oak",
    biomes: b => b.overworld && b.cold && !b.frozen && b.ocean && !b.river && !b.lakes && !b.beach,
    pool: pools.pirateFleetShipDarkOakStart, depth: 4, height: 1, terrain: "none", surface: true
  },
  {
    id: "pirate_fleet_oak",
    biomes: b => b.overworld && b.warm && !b.frozen && b.ocean && !b.river && !b.lakes && !b.beach,
    pool: pools.pirateFleetShipOak, depth: 4, height: 1, terrain: "none", surface: true
  },
  {
    id: "pirate_fleet_spruce",
    biomes: b => b.overworld && !b.frozen && b.ocean && !b.river && !b.lakes && !b.beach,
    pool: pools.pirateFleetShipSpruce, depth: 4, height: 1, terrain: "none", surface: true
  },
  {
    id: "plain_tower",
    biomes: flatPlains,
    pool: pools.plainTower, depth: 10, height: -13, terrain: "blend", surface: true, padding: [0, 0]
  },
  {
    id: "ruined_house",
    biomes: mangrove,
    pool: pools.ruinedHouse, depth: 10, height: 1, terrain: "blend", surface: true
  },
  {
    id: "ruined_mangrove",
    biomes: mangrove,
    pool: pools.ruinedMangrove, depth: 10, height: -1, terrain: "blend", surface: true
  },
  {
    id: "ruined_muddy",
    biomes: mangrove,
    pool: pools.ruinedMuddy, phase: "underground", depth: 10, height: [-50, -20], terrain: "bury", surface: true
  },
  {
    id: "ruined_oak",
    biomes: plains,
    pool: pools.ruinedOak, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "ruined_stable",
    biomes: plains,
    pool: pools.ruinedStable, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "shadow_altar",
    biomes: theEnd,
    pool: pools.shadowAltar, phase: "terrain", depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "soul_room",
    biomes: b => b.soulsandValley,
    pool: pools.soulRoomRoomBoss, depth: 11, height: 3, maxDistance: 128
  },
  {
    id: "storehouse_plain",
    biomes: flatPlains,
    pool: pools.storehousePlain, depth: 10, height: 0, terrain: "blend", surface: true
  },
  {
    id: "tower_of_watcher",
    biomes: flatPlains,
    pool: pools.towerOfWatcher, depth: 10, height: -12, terrain: "blend", surface: true, padding: [0, 0]
  },
  {
    id: "warehouse_of_watcher",
    biomes: dryMesa,
    pool: pools.warehouseOfWatcher, depth: 10, height: -1, terrain: "blend", surface: true
  },
];
