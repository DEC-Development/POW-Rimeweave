/** minecraft:fishing_hook 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:fishing_hook",
  version: "1.12.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {},
  base: {
    collision_box: {"width":0.15,"height":0.15},
    projectile: {"on_hit":{"stick_in_ground":{}}},
    loot: {"table":"loot_tables/gameplay/fishing.json"},
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    loot_jungle: {"loot":{"table":"loot_tables/gameplay/jungle_fishing.json"}},
    loot_desert: {"loot":{"table":"loot_tables/gameplay/desert_fishing.json"}},
    loot_end: {"loot":{"table":"loot_tables/gameplay/end_fishing.json"}},
    loot_ocean: {"loot":{"table":"loot_tables/gameplay/ocean_fishing.json"}},
    loot_ice: {"loot":{"table":"loot_tables/gameplay/ice_fishing.json"}},
    loot_mangrove_swamp: {"loot":{"table":"loot_tables/gameplay/mangrove_swamp_fishing.json"}}
  },
  events: {
    "minecraft:entity_spawned": {
      sequence: [
        {"filters":{"test":"is_biome","value":"jungle"},"add":{"component_groups":["loot_jungle"]}},
        {"filters":{"test":"is_biome","value":"desert"},"add":{"component_groups":["loot_desert"]}},
        {"filters":{"test":"is_biome","value":"the_end"},"add":{"component_groups":["loot_end"]}},
        {"filters":{"test":"is_biome","value":"ocean"},"add":{"component_groups":["loot_ocean"]}},
        {"filters":{"test":"is_biome","value":"ice"},"add":{"component_groups":["loot_ice"]}},
        {"filters":{"test":"has_biome_tag","value":"mangrove_swamp"},"add":{"component_groups":["loot_mangrove_swamp"]}}
      ]
    }
  }
};
