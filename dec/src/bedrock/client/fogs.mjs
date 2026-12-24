/** 客户端 fogs。资源标识、渲染参数与动画绑定。 */
export default {
  "fogs/event_cold_wave_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_cold_wave",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":15,"fog_end":64,"fog_color":"#FFFFFF","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#CEFCFF",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#CEFCFF","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":4,"fog_end":32,"fog_color":"#CEFCFF","render_distance_type":"fixed"}
      }
    }
  },
  "fogs/event_halloween_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_halloween",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":15,"fog_end":32,"fog_color":"#A05A0B","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#A05A0B",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#A05A0B","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":10,"fog_end":24,"fog_color":"#A05A0B","render_distance_type":"fixed"}
      }
    }
  },
  "fogs/event_shadow_night_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_shadow_night",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":0,"fog_end":64,"fog_color":"#3E1A77","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#3E1A77",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#3E1A77","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":16,"fog_end":64,"fog_color":"#3E1A77","render_distance_type":"fixed"}
      }
    }
  },
  "fogs/event_silent_night_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_silent_night",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":32,"fog_end":64,"fog_color":"#000000","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#000000",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#000000","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":24,"fog_end":64,"fog_color":"#000000","render_distance_type":"fixed"}
      }
    }
  },
  "fogs/event_skeleton_wave_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_skeleton_wave",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":15,"fog_end":64,"fog_color":"#C6C6C6","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#C6C6C6",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#C6C6C6","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":15,"fog_end":64,"fog_color":"#C6C6C6","render_distance_type":"fixed"}
      }
    }
  },
  "fogs/event_zombie_wave_setting.json": {
    version: "1.16.100",
    kind: "minecraft:fog_settings",
    id: "dec:event_zombie_wave",
    settings: {},
    body: {
      distance: {
        air: {"fog_start":15,"fog_end":32,"fog_color":"#820200","render_distance_type":"fixed"},
        water: {
          fog_start: 0,
          fog_end: 15,
          fog_color: "#820200",
          render_distance_type: "fixed",
          transition_fog: {
            init_fog: {"fog_start":0,"fog_end":0.01,"fog_color":"#820200","render_distance_type":"fixed"},
            min_percent: 0.25,
            mid_seconds: 20,
            mid_percent: 0.6,
            max_seconds: 40
          }
        },
        weather: {"fog_start":22,"fog_end":34,"fog_color":"#820200","render_distance_type":"fixed"}
      }
    }
  }
};
