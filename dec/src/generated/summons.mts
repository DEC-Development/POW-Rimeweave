import {
  entity_blackstone_thorn,
  entity_elf_of_deep,
  entity_enchant_armor_by_boss,
  entity_enchant_diamond_armor,
  entity_ender_witch_puppet,
  entity_ghost_diamond_axe,
  entity_ghost_diamond_staff,
  entity_ghost_diamond_sword,
  entity_ghost_iron_axe,
  entity_ghost_iron_sword,
  entity_ghost_wooden_staff,
  entity_illusion_zombie,
  entity_illusioner_blindness,
  entity_illusioner_puppet,
  entity_pillager_by_boss,
  entity_real_soul,
  entity_shadow_of_deep,
  entity_soul,
  entity_soul_soldier,
  entity_vindicator_by_boss,
} from "../content.mts";
export const spells = {
  "enchant_illager": {
    "summons": [
      {
        get entity() { return entity_ghost_iron_sword; },
        "weight": 1,
        "count": 2,
        "cooldown": 100,
        "cast": 40,
        "delay": 20,
        "interval": 20,
        "min": 3,
        "max": 64,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_ghost_wooden_staff; },
        "weight": 2,
        "count": 4,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_enchant_armor_by_boss; },
        "weight": 1,
        "count": 3,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_ghost_iron_axe; },
        "weight": 1,
        "count": 20,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 30,
        "capRadius": 6,
        "size": 6,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ],
    "spawnProtection": 100
  },
  "enchant_illager_1": {
    "summons": [
      {
        get entity() { return entity_ghost_diamond_sword; },
        "weight": 1,
        "count": 2,
        "cooldown": 60,
        "cast": 40,
        "delay": 20,
        "interval": 20,
        "min": 3,
        "max": 64,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_ghost_diamond_staff; },
        "weight": 2,
        "count": 3,
        "cooldown": 60,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_enchant_diamond_armor; },
        "weight": 1,
        "count": 3,
        "cooldown": 60,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_ghost_diamond_axe; },
        "followUp": [
          {
            "count": 3,
            "size": 2,
            "lifetime": 600,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 1,
        "count": 20,
        "cooldown": 100,
        "cast": 100,
        "delay": 6,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 30,
        "capRadius": 6,
        "size": 6,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "entity_soul": {
    "summons": [
      {
        get entity() { return entity_real_soul; },
        "weight": 5,
        "count": 2,
        "cooldown": 40,
        "cast": 20,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 8,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_soul_soldier; },
        "weight": 3,
        "count": 4,
        "cooldown": 20,
        "cast": 20,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 3,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_soul; },
        "weight": 3,
        "count": 3,
        "cooldown": 0,
        "cast": 10,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "entity_soul_1": {
    "summons": [
      {
        get entity() { return entity_real_soul; },
        "weight": 5,
        "count": 2,
        "cooldown": 40,
        "cast": 20,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 8,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_soul_soldier; },
        "weight": 3,
        "count": 4,
        "cooldown": 20,
        "cast": 20,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 3,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_soul; },
        "weight": 3,
        "count": 3,
        "cooldown": 0,
        "cast": 10,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "host_of_deep": {
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_elf_of_deep; },
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 6,
        "capRadius": 16,
        "size": 4,
        "lifetime": 600,
        "shape": "circle",
        "target": true
      }
    ],
    "summonState": "idle"
  },
  "host_of_deep_1": {
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_shadow_of_deep; },
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 1,
        "lifetime": 1200,
        "shape": "circle",
        "target": true
      }
    ],
    "summonState": "idle"
  },
  "host_of_deep_2": {
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_shadow_of_deep; },
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 5,
        "lifetime": 1200,
        "shape": "circle",
        "target": true
      }
    ],
    "summonState": "idle"
  },
  "king_of_pillager": {
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 9,
            "size": 3,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 4,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 13,
            "size": 5,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 6,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 17,
            "size": 7,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 4,
        "count": 5,
        "cooldown": 0,
        "cast": 40,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 3,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 1,
        "lifetime": 22,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "minecraft:evoker_fangs",
        "weight": 5,
        "count": 40,
        "cooldown": 0,
        "cast": 40,
        "delay": 20,
        "interval": 1,
        "min": 3,
        "max": 256,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 40,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        get entity() { return entity_pillager_by_boss; },
        "weight": 2,
        "count": 3,
        "cooldown": 200,
        "cast": 40,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 10,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        get entity() { return entity_vindicator_by_boss; },
        "weight": 2,
        "count": 2,
        "cooldown": 200,
        "cast": 40,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 10,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ],
    "summonState": "summon",
    "spawnProtection": 100,
    "spawnSlowness": 100
  },
  "leaves_golem": {
    "spawnProtection": 100,
    "spawnSlowness": 100
  },
  "ash_bomb": {
    "summons": [
      {
        get entity() { return entity_blackstone_thorn; },
        "weight": 1,
        "count": 10,
        "cooldown": 40,
        "cast": 40,
        "delay": 20,
        "interval": 6,
        "min": 3,
        "max": 64,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 20,
        "lifetime": 100,
        "shape": "line",
        "target": false
      }
    ]
  },
  "ender_witch": {
    "summons": [
      {
        get entity() { return entity_ender_witch_puppet; },
        "weight": 1,
        "count": 2,
        "cooldown": 20,
        "cast": 10,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 4,
        "capRadius": 16,
        "size": 3,
        "lifetime": 320,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "illusioner": {
    "summons": [
      {
        get entity() { return entity_illusioner_blindness; },
        "weight": 3,
        "count": 1,
        "cooldown": 300,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 1,
        "max": 16,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 1,
        "shape": "circle",
        "target": true
      },
      {
        get entity() { return entity_illusioner_puppet; },
        "weight": 2,
        "count": 3,
        "cooldown": 340,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 1,
        "lifetime": 200,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "zombie_summoner": {
    "summons": [
      {
        get entity() { return entity_illusion_zombie; },
        "weight": 1,
        "count": 2,
        "cooldown": 60,
        "cast": 40,
        "delay": 20,
        "interval": 1,
        "min": 3,
        "max": 32,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 4,
        "lifetime": 200,
        "shape": "line",
        "target": false
      }
    ]
  }
};
