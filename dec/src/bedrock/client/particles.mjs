/** 客户端 particles。资源标识、渲染参数与动画绑定。 */
export default {
  "particles/absolute_zero.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:absolute_zero_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/absolute_zero_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/absolute_zero_smoke.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:absolute_zero_smoke_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      curves: {
        "variable.size": {"type":"bezier","input":"v.particle_age","horizontal_range":"v.particle_lifetime","nodes":[-0.05,2.09,0.69,0]}
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":5,"direction":["math.random(-1,1)",5,"math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_spin": {"rotation":"math.Random(0,360)","rotation_rate":"math.Random(-30,30)"},
        "minecraft:particle_initial_speed": 0.1,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-0.2,0]},
        "minecraft:particle_appearance_billboard": {
          size: ["0.3 * variable.size","0.3 * variable.size"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.01}
      }
    }
  },
  "particles/absolute_zero_smoke_small.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:absolute_zero_smoke_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      curves: {
        "variable.size": {"type":"bezier","input":"v.particle_age","horizontal_range":"v.particle_lifetime","nodes":[-0.05,2.09,0.69,0]}
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":3,"direction":["math.random(-1,1)",5,"math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_spin": {"rotation":"math.Random(0,360)","rotation_rate":"math.Random(-30,30)"},
        "minecraft:particle_initial_speed": 0.1,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-0.2,0]},
        "minecraft:particle_appearance_billboard": {
          size: ["0.3 * variable.size","0.3 * variable.size"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.01}
      }
    }
  },
  "particles/abyssal_controller_spawn.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:abyssal_controller_spawn_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/wave_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {
          offset: [0,2,0],
          half_dimensions: [1.5,2.5,1.5],
          direction: ["math.Random(-180,180)","math.Random(-5,175)","math.Random(-180,180)"]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": "math.Random(3,12)",
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":1.5},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.07)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.07)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/abyssal_shadow_disappear.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:abyssal_shadow_disappear_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.1,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":7},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.1)","(0.05 + variable.particle_random_1*0.1)"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/amethyst_armor_magic_increase.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:amethyst_armor_magic_increase_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.7,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0.5,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":-2.4},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[0.70196,0.55686,0.95294,1]}
      }
    }
  },
  "particles/amethyst_energy_ball_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:amethyst_energy_ball_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFA95DD0","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/amethyst_energy_ball_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:amethyst_energy_ball_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFA95DD0","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/amethyst_energy_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:amethyst_energy_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_add","texture":"textures/particle/amethyst_energy_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_cage_huge.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_cage_huge_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":70,"max_particles":1000},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_sphere": {"offset":[0,10,0],"radius":40,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_cage_small.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_cage_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":5,"max_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_box": {"offset":[0,0.3,0],"half_dimensions":[1.3,1.3,1.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_energy_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_energy_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1.5},
        "minecraft:particle_initial_speed": 10,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF7D3E34","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/ash_energy_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_energy_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1.5},
        "minecraft:particle_initial_speed": 1.3,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF7D3E34","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/ash_horse_head_teleport.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_horse_head_teleport_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.3,0],"radius":7,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_horse_head_tp_success.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_horse_head_tp_success_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":200},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.3,0],"radius":3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0],"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_knight_head_teleport.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_knight_head_teleport_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_box": {"offset":[0,0.3,0],"half_dimensions":[0.5,0.5,0.5],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_spawn.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_spawn_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":400},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_box": {"offset":[0,2,0],"half_dimensions":[3,3,3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.06 - variable.particle_age*0.06)",
            "(0.07 + variable.particle_random_1*0.06 - variable.particle_age*0.06)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ash_sword_phantom.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ash_sword_phantom_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.75,0.75,0.75],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/bamboo_katana.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bamboo_katana_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bamboo_katana_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/bat_dust_rising.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bat_dust_rising_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bat_dust_spurt_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,5,0],"half_dimensions":[0,5,0],"direction":["math.Random(-0.1,0.1)",1,"math.Random(-0.1,0.1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": "math.Random(0.3,2)",
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 64,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8}
          }
        }
      }
    }
  },
  "particles/bat_dust_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bat_dust_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bat_dust_spurt_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.particle_random_3 * 3 + 1"},
        "minecraft:particle_initial_speed": "variable.particle_random_2 * 30",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-3,0],"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_2 * 0.5 + 0.2","variable.particle_random_2 * 0.5 + 0.2"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 64,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8}
          }
        },
        "minecraft:particle_motion_collision": {"collision_drag":0.5,"coefficient_of_restitution":2,"collision_radius":0.5}
      }
    }
  },
  "particles/bat_dust_spurt_big.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bat_dust_spurt_big_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bat_dust_spurt_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.particle_random_3 * 3 + 1"},
        "minecraft:particle_initial_speed": "variable.particle_random_2 * 40",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-3,0],"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_2 * 0.5 + 0.2","variable.particle_random_2 * 0.5 + 0.2"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 64,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8}
          }
        },
        "minecraft:particle_motion_collision": {"collision_drag":0.5,"coefficient_of_restitution":2,"collision_radius":0.5}
      }
    }
  },
  "particles/bat_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bat_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bat_spurt_particle"}},
    body: {
      curves: {
        "variable.size": {
          type: "bezier_chain",
          input: "v.particle_age",
          horizontal_range: "v.particle_lifetime",
          nodes: {
            "0.0": {"value":0,"slope":0},
            "1.0": {"value":0,"slope":0},
            "0.18": {"value":0.46,"slope":0},
            "0.54": {"value":0.46,"slope":0}
          }
        }
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"direction":["math.random(-1,1)","math.random(-0.5,0)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"math.Random(1,3)"},
        "minecraft:particle_initial_speed": "math.Random(1,4)",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0],"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.size","variable.size"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 32,
            flipbook: {"base_UV":[0,0],"size_UV":[16,16],"step_UV":[0,16],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        }
      }
    }
  },
  "particles/blizzard_big_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blizzard_big_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_box": {"offset":[0,1,0],"half_dimensions":[1.5,2.5,1.5],"direction":[0,-1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,"- math.exp(variable.particle_lifetime * 0.5) + 1",0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/blizzard_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blizzard_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"radius":0.2},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/blood_mare.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_mare_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_mare_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/blood_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/blood_spore_ball.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_spore_ball_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_spore_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":10,"max_particles":100},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":4,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 40,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":5,"max_frame":5}
          }
        }
      }
    }
  },
  "particles/blood_spore_parasitic.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_spore_parasitic_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_spore_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":1,"direction":[0,-1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": "math.random(1,5)",
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 40,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":5,"max_frame":5}
          }
        }
      }
    }
  },
  "particles/blood_spore_seep.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_spore_seep_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_spore_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":2,"max_particles":100},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1,0],"direction":["math.random(-1,1)","math.random(-0.1,1)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 3,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 40,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":5,"max_frame":5}
          }
        }
      }
    }
  },
  "particles/blood_spore_sweep.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:blood_spore_sweep_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blood_spore_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_disc": {"offset":[0,1,0],"radius":2,"direction":["math.random(-1,1)","math.random(-0.1,1)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 5,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 40,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":5,"max_frame":5}
          }
        }
      }
    }
  },
  "particles/boss_barrier.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "wb:boss_barrier",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/wb_par/meltdown_par"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {"creation_expression":"v.r = 32;v.p = 1;v.t = 1;"},
        "minecraft:emitter_rate_instant": {"num_particles":64},
        "minecraft:emitter_lifetime_once": {"active_time":0.25},
        "minecraft:emitter_shape_point": {
          offset: [
            "v.dic = Math.floor(variable.particle_random_2*6);return v.dic == 0?(v.r):(v.dic == 1?(-v.r):(Math.floor((variable.particle_random_1-0.5)*v.r/v.p*2)*v.p + v.t));",
            "v.dic == 2?(v.r):(v.dic == 3?(-v.r):(Math.floor((variable.particle_random_3-0.5)*v.r/v.p*2)*v.p+v.t))",
            "v.dic == 4?(v.r):(v.dic == 5?(-v.r):(Math.floor((variable.particle_random_4-0.5)*v.r/v.p*2)*v.p+v.t))"
          ],
          direction: [
            "v.dic = Math.floor(variable.particle_random_2*6);return v.dic == 0?(v.r):(v.dic == 1?(-v.r):0);",
            "v.dic == 3?(v.r):(v.dic == 2?(-v.r):0)",
            "v.dic == 4?(v.r):(v.dic == 5?(-v.r):0)"
          ]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":6},
        "minecraft:particle_initial_spin": {"rotation":"variable.particle_random_1 * 180","rotation_rate":"variable.particle_random_2 * 60"},
        "minecraft:particle_initial_speed": -0.1,
        "minecraft:particle_motion_dynamic": {"rotation_acceleration":"variable.particle_random_3 * 30","rotation_drag_coefficient":0.5},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "direction_z",
          uv: {
            texture_width: 64,
            texture_height: 8,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[8,0],"frames_per_second":16,"max_frame":16,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[0.92941,0.92941,0.92941,0.34902]}
      }
    }
  },
  "particles/bubble_line.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_line_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      components: {
        "minecraft:emitter_shape_custom": {"offset":[0,0,0],"direction":[0,1,0]},
        "minecraft:emitter_shape_sphere": {"radius":3,"direction":[0,0,0]},
        "minecraft:emitter_rate_manual": {"max_particles":1000},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1,"expiration_expression":0},
        "minecraft:particle_initial_speed": "Math.random(0.5, 1.0)",
        "minecraft:particle_lifetime_expression": {"max_lifetime":"9"},
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0]},
        "minecraft:particle_initialization": {
          per_render_expression: "variable.size = 0.75 * math.pow(1.0-(variable.particle_age / variable.particle_lifetime), 0.08);"
        },
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.1)","(0.05 + variable.particle_random_1*0.1)"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/bubble_ring.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_ring_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {
          creation_expression: "variable.radius = Math.random(1.5,4);variable.start = Math.random(0,360);;variable.height = Math.random(0,1.3);"
        },
        "minecraft:emitter_rate_steady": {"spawn_rate":40,"max_particles":200},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {
          offset: [
            "variable.radius * math.cos(variable.start + variable.emitter_age * 360)",
            "variable.height",
            "variable.radius * math.sin(variable.start + variable.emitter_age * 360)"
          ]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.4},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["2 * (0.4-variable.particle_age)","2 * (0.4-variable.particle_age)"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/bubble_spurt_middle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_spurt_middle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      curves: {
        "variable.size": {
          type: "bezier_chain",
          input: "v.particle_age",
          nodes: {
            "0.0": {"value":0,"slope":0},
            "0.98": {"value":0,"slope":0},
            "0.23": {"value":0.59,"slope":0.1},
            "0.46": {"value":0.58,"slope":-0.05},
            "0.1": {"value":0.36,"slope":0.4}
          }
        }
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":7},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"2 + variable.particle_random_1 * 2"},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.1)","(0.05 + variable.particle_random_1*0.1)"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/bubble_spurt_particle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":15},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[2,0,2],"direction":["Math.random(-1, 1)",7,"Math.random(-1, 1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_speed": "Math.random(12, 15)",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-18,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.3)*(1.0-(variable.particle_age / variable.particle_lifetime))",
            "(0.05 + variable.particle_random_1*0.3)*(1.0-(variable.particle_age / variable.particle_lifetime))"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_motion_collision": {"collision_drag":9,"coefficient_of_restitution":0.5,"collision_radius":0.1}
      }
    }
  },
  "particles/bubble_spurt_small.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_spurt_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      curves: {
        "variable.size": {
          type: "bezier_chain",
          input: "v.particle_age",
          nodes: {
            "0.0": {"value":0,"slope":0},
            "0.98": {"value":0,"slope":0},
            "0.23": {"value":0.59,"slope":0.1},
            "0.46": {"value":0.58,"slope":-0.05},
            "0.1": {"value":0.36,"slope":0.4}
          }
        }
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":4},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"2 + variable.particle_random_1 * 2"},
        "minecraft:particle_initial_speed": 12,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.1)","(0.05 + variable.particle_random_1*0.1)"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/bubble_vortex.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:bubble_vortex_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/bubble"}},
    body: {
      curves: {
        "variable.size": {"type":"linear","input":"v.particle_lifetime","horizontal_range":"v.particle_age","nodes":[0.5,0]}
      },
      components: {
        "minecraft:emitter_initialization": {
          creation_expression: "variable.a = math.random(0,360);variable.r = math.random(1.5,3.3);variable.w = 10;variable.l = math.random(1,2);"
        },
        "minecraft:emitter_rate_steady": {"spawn_rate":10,"max_particles":100},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {
          offset: [
            "math.cos(variable.a + variable.emitter_age * 240) * variable.r",
            "variable.emitter_age * ( 3 - math.random(-1,1))",
            "math.sin(variable.a + variable.emitter_age * 240) * variable.r"
          ]
        },
        "minecraft:particle_initialization": {
          per_render_expression: "variable.size = 0.75 * math.pow(1.0-(variable.particle_age / variable.particle_lifetime), 0.08);"
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.l"},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.size * 0.2","variable.size * 0.2"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/concentrated_soul_bullet_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:concentrated_soul_bullet_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFA3A3A3","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/concentrated_soul_bullet_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:concentrated_soul_bullet_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFA3A3A3","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/copper_battleaxe_ring.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:copper_battleaxe_ring_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/copper_battleaxe_ring_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_initialization": {
          creation_expression: "variable.radius = Math.random(1.1,2.8);variable.start = Math.random(0,360);variable.height = Math.random(0,1.3);"
        },
        "minecraft:emitter_rate_steady": {"spawn_rate":40,"max_particles":200},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {
          offset: [
            "variable.radius * math.cos(variable.start + variable.emitter_age * 360)",
            "variable.height",
            "variable.radius * math.sin(variable.start + variable.emitter_age * 360)"
          ]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.4},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["1.5 * (0.4-0.6*variable.particle_age)","1.5 * (0.4-0.6*variable.particle_age)"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 32,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":4,"max_frame":4,"stretch_to_lifetime":true}
          }
        }
      }
    }
  },
  "particles/copper_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:copper_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/copper_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/damp_explosion.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:damp_explosion_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/damp_explosion_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,1,0],"half_dimensions":[1.5,3,1.5],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 3,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":3},
        "minecraft:particle_appearance_billboard": {
          size: ["0.2 - variable.particle_age * 0.2","0.2 - variable.particle_age * 0.2"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/dead_wood_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:dead_wood_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/dead_wood_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"radius":0.6,"direction":[0,1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 8,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-5,0],"linear_drag_coefficient":2},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.1 + variable.particle_random_1*0.5 - variable.particle_age*0.1)",
            "(0.1 + variable.particle_random_1*0.5 - variable.particle_age*0.1)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/deep_energy_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:deep_energy_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF781B1B","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/deep_energy_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:deep_energy_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF781B1B","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/deep_range.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:deep_range_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/deep_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":4,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/deep_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:deep_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/deep_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.9,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/diamond_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:diamond_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/diamond_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/enchant_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:enchant_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_once": {},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_initial_speed": ["15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)"],
        "minecraft:particle_lifetime_expression": {"max_lifetime":"20 / Math.random(1, 5) + 0.1"},
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0],"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.1 + 0.04","variable.particle_random_1 * 0.1 + 0.04"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {
          color: [
            "variable.particle_random_3 * 0.54 + 0.36",
            "variable.particle_random_3 * 0.54 + 0.36",
            "variable.particle_random_3 * 0.6 + 0.4"
          ]
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ender_bomb.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_bomb_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ender_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":60},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":2,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_spin": {"rotation_rate":"(variable.particle_random_1 - 0.5) * 90"},
        "minecraft:particle_initial_speed": 14,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5,"rotation_acceleration":11},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.1 - variable.particle_age*0.04)",
            "(0.05 + variable.particle_random_1*0.1 - variable.particle_age*0.04)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ender_breath.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_breath_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/ender_breath_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":5,"max_particles":50},
        "minecraft:emitter_lifetime_expression": {},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":8},
        "minecraft:particle_initial_spin": {"rotation_rate":320},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true,
              loop: false
            }
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[1,1,1,0.6]}
      }
    }
  },
  "particles/ender_fireball.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_breath_fireball_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/ender_breath_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":20,"max_particles":256},
        "minecraft:emitter_lifetime_expression": {},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.5},
        "minecraft:particle_initial_spin": {"rotation_rate":320},
        "minecraft:particle_appearance_billboard": {
          size: [0.3,0.3],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true,
              loop: false
            }
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[1,1,1,0.6]}
      }
    }
  },
  "particles/ender_fuse.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_fuse_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ender_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,1,0],"half_dimensions":[1,2,1],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ender_spot_particle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_spot_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ender_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,1.2,0],"half_dimensions":[2,2.5,2],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ender_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ender_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":40},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_box": {"offset":[0,1,0],"half_dimensions":[1,2,1],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/ender_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ender_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ender_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"radius":1.3,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/energy_ball_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:energy_ball_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF967441","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/energy_ball_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:energy_ball_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF967441","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/energy_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:energy_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_add","texture":"textures/particle/energy_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/everlasting_winter_big_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_big_wake_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,0.5,0],"half_dimensions":[1.2,2,1.2],"direction":[0,1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_spin": {"rotation_rate":"math.random_integer(-1,1)*180"},
        "minecraft:particle_initial_speed": 10,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5,"rotation_drag_coefficient":0.8},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_box.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_box_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":100},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[6,6,6],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_explode.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_explode_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 20,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_gather.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_gather_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 30,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_seep.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_seep_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":3},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 30,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_sickle_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_sickle_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_spurt_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 30,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/everlasting_winter_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:everlasting_winter_wake_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/everlasting_winter_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.5,0.5],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 128,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/eye_of_nature_watching.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:eye_of_nature_watching_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/eye_of_nature_watching"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":6,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(5,7)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.3 + variable.particle_random_1*0.05 - variable.particle_age*0.02)",
            "(0.3 + variable.particle_random_1*0.05 - variable.particle_age*0.02)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[1,1],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/fire_powering.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:fire_powering_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.5,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0.001,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":-11.3},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.5 + 0.05","variable.particle_random_1 * 0.5 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":128,"texture_height":128,"uv":[0,24],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/fire_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:fire_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/fire_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":40},
        "minecraft:emitter_lifetime_once": {},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_initial_speed": ["15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)"],
        "minecraft:particle_lifetime_expression": {"max_lifetime":"4 / Math.random(1, 5) + 0.1"},
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0],"linear_drag_coefficient":4},
        "minecraft:particle_appearance_billboard": {
          size: [
            "variable.particle_random_1 * variable.particle_random_2 * 0.6 + 0.1",
            "variable.particle_random_1 * variable.particle_random_2 * 0.6 + 0.1"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_tinting": {
          color: [
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            0
          ]
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/fire_spurt_small.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:fire_spurt_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/fire_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_once": {},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_initial_speed": ["15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)","15 * Math.random(-1.0, 1.0)"],
        "minecraft:particle_lifetime_expression": {"max_lifetime":"3 / Math.random(1, 3) + 0.1"},
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0],"linear_drag_coefficient":7},
        "minecraft:particle_appearance_billboard": {
          size: [
            "variable.particle_random_1 * variable.particle_random_2 * 0.3 + 0.1",
            "variable.particle_random_1 * variable.particle_random_2 * 0.3 + 0.1"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_tinting": {
          color: [
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            0
          ]
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/fire_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:fire_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/fire_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":2},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0,0],"radius":1,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/flintlock_smoke.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:flintlock_smoke_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/flintlock_smoke_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":15},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.5,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"1 + variable.particle_random_1"},
        "minecraft:particle_initial_speed": 1,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,2,0],"linear_drag_coefficient":2},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 64,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1}
      }
    }
  },
  "particles/flower_ghost_block.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:flower_ghost_block_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/flower_ghost_block"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_speed": 1,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":2},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.017)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.017)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/frozen_attack.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_attack_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":25},
        "minecraft:emitter_lifetime_once": {"active_time":0.15},
        "minecraft:emitter_shape_sphere": {"offset":[0,1,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"4.0 + Math.random(0.0, 0.6)"},
        "minecraft:particle_initial_speed": "Math.random(35.0, 45.0)",
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.05)","(0.05 + variable.particle_random_1*0.05)"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            flipbook: {"base_UV":[0,88],"size_UV":[8,8],"step_UV":[8,0],"frames_per_second":8,"max_frame":8,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_appearance_lighting": {},
        "minecraft:particle_appearance_tinting": {
          color: {
            interpolant: "variable.particle_random_2",
            gradient: {"0.0":"#ff40803b","0.25":"#ff459999","0.5":"#ff6ebab5","0.75":"#ffa8fafc","1.0":"#ffa8e3fc"}
          }
        }
      }
    }
  },
  "particles/frozen_cage_huge.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_cage_huge_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {
          per_update_expression: "variable.a = math.Random(0,359);variable.h = math.Random(0,384);variable.r = math.Random(0,35);"
        },
        "minecraft:emitter_rate_steady": {"spawn_rate":100,"max_particles":1000},
        "minecraft:emitter_lifetime_looping": {"active_time":5},
        "minecraft:emitter_shape_point": {"offset":["variable.r * math.cos(variable.a)","variable.h","variable.r * math.sin(variable.a)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/frozen_cage_small.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_cage_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/blizzard_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":5,"max_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":5},
        "minecraft:emitter_shape_box": {"offset":[0,0.3,0],"half_dimensions":[1.3,1.3,1.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,-1.5,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/frozen_laser.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_laser_small_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/frozen_laser_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":3},
        "minecraft:emitter_shape_point": {"offset":[0,"-3 + variable.emitter_age*10",0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.5},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.7,800],
          facing_camera_mode: "rotate_y",
          uv: {
            texture_width: 16,
            texture_height: 48,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 3,
              max_frame: 3,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/frozen_shield.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_shield_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":48},
        "minecraft:emitter_lifetime_once": {"active_time":0.15},
        "minecraft:emitter_shape_point": {"offset":[0,1,0],"direction":["Math.random(-1.0, 1.0)","Math.random(-1.0, 1.0)","Math.random(-1.0, 1.0)"]},
        "minecraft:particle_initial_speed": "Math.random(10.0, 35.0)",
        "minecraft:particle_lifetime_expression": {"max_lifetime":"4.0 + Math.random(0.0, 0.6)"},
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.05)","(0.05 + variable.particle_random_1*0.05)"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            flipbook: {
              base_UV: [0,88],
              size_UV: [8,8],
              step_UV: [8,0],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true,
              loop: false
            }
          }
        },
        "minecraft:particle_appearance_tinting": {
          color: {
            gradient: [[0.25,0.5,0.23,1],[0.27,0.6,0.6,1],[0.43,0.73,0.71,1],[0.66,0.98,0.99,1],[0.66,0.89,0.99,1]],
            interpolant: "variable.particle_random_2"
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/frozen_shield_slow.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_shield_slow_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_manual": {"max_particles":50},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1,"expiration_expression":0},
        "minecraft:emitter_shape_point": {"offset":[0,1,0],"direction":["Math.random(-1.0, 1.0)","Math.random(-1.0, 1.0)","Math.random(-1.0, 1.0)"]},
        "minecraft:particle_initial_speed": "Math.random(10.0, 35.0)",
        "minecraft:particle_lifetime_expression": {"max_lifetime":"3.0 + Math.random(0.0, 0.6)"},
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":10},
        "minecraft:particle_appearance_billboard": {
          size: ["(0.05 + variable.particle_random_1*0.05)","(0.05 + variable.particle_random_1*0.05)"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            flipbook: {
              base_UV: [0,88],
              size_UV: [8,8],
              step_UV: [8,0],
              frames_per_second: 8,
              max_frame: 8,
              stretch_to_lifetime: true,
              loop: false
            }
          }
        },
        "minecraft:particle_appearance_tinting": {
          color: {
            gradient: [[0.25,0.5,0.23,1],[0.27,0.6,0.6,1],[0.43,0.73,0.71,1],[0.66,0.98,0.99,1],[0.66,0.89,0.99,1]],
            interpolant: "variable.particle_random_2"
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/frozen_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:frozen_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_add","texture":"textures/particle/frozen_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/gas_bomb.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:gas_bomb_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/gas_bomb_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":250},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.5,0],"radius":2,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"10 + variable.particle_random_4 * 7"},
        "minecraft:particle_initial_speed": "variable.particle_random_3 * 6",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.1,0],"linear_drag_coefficient":2.2},
        "minecraft:particle_appearance_billboard": {
          size: ["0.7 + variable.particle_random_1 * 0.5","0.7 + variable.particle_random_1 * 0.5"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 256,
            flipbook: {"base_UV":[0,0],"size_UV":[16,16],"step_UV":[0,16],"max_frame":16,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_motion_collision": {"coefficient_of_restitution":0.1,"collision_radius":0.5}
      }
    }
  },
  "particles/ghost_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ghost_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ghost_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/ghost_slow.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ghost_spurt_slow_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ghost"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {"creation_expression":"variable.size = math.random(0.1,0.5);variable.life = math.random(1,4);"},
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,0.5,0],"direction":["math.random(-1,1)","math.random(-1,1)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.particle_random_2 * 5"},
        "minecraft:particle_initial_speed": 1,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.2,0],"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)",
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/ghost_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ghost_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ghost"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {"creation_expression":"variable.size = math.random(0.1,0.5);variable.life = math.random(1,4);"},
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,0.5,0],"direction":["math.random(-1,1)","math.random(-1,1)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.particle_random_2 * 5"},
        "minecraft:particle_initial_speed": 1,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.2,0],"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)",
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/ghost_spurt_big.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:ghost_spurt_big_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ghost"}},
    body: {
      components: {
        "minecraft:emitter_initialization": {"creation_expression":"variable.size = math.random(0.1,0.5);variable.life = math.random(1,4);"},
        "minecraft:emitter_rate_instant": {"num_particles":40},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,0.5,0],"direction":["math.random(-1,1)","math.random(-1,1)","math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"variable.particle_random_2 * 5"},
        "minecraft:particle_initial_speed": 1.5,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.2,0],"linear_drag_coefficient":1},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)",
            "(0.05 + variable.particle_random_1 *0.05)*(variable.particle_lifetime - 0.5 * variable.particle_age)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/gold_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:gold_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/gold_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/golden_energy_ball_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:golden_energy_ball_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFFFCC00","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/golden_energy_ball_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:golden_energy_ball_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FFFFCC00","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/hard_bamboo_katana.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:hard_bamboo_katana_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/hard_bamboo_katana_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/host_of_deep_spawn.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:host_of_deep_spawn_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/deep_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":300},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,2,0],"half_dimensions":[1.5,2.5,1.5],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1.5},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["0.2 - variable.particle_age * 0.12","0.2 - variable.particle_age * 0.12"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/host_of_deep_tip.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:host_of_deep_tip_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/deep_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_box": {"offset":[0,2,0],"half_dimensions":[1.5,2.5,1.5],"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1.5},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["0.2 - variable.particle_age * 0.12","0.2 - variable.particle_age * 0.12"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/illager_sword.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:illager_sword_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/illager_sword_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/iron_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:iron_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/iron_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/lapis_bullet_boom_particle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:lapis_bullet_boom_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/lapis_bullet_boom"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.2},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["0.2+variable.particle_age*5","0.2+variable.particle_age*5"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 64,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 4,
              max_frame: 4,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/lava_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:lava_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/lava_spurt_particle"}},
    body: {
      curves: {
        "variable.size": {
          type: "bezier_chain",
          input: "v.particle_age",
          nodes: {
            "0.0": {"value":0,"slope":0},
            "0.98": {"value":0,"slope":0},
            "0.23": {"value":0.59,"slope":0.1},
            "0.46": {"value":0.58,"slope":-0.05},
            "0.1": {"value":0.36,"slope":0.4}
          }
        }
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"2 + variable.particle_random_1 * 2"},
        "minecraft:particle_initial_speed": 12,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.size","variable.size"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 32,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8,"stretch_to_lifetime":true}
          }
        }
      }
    }
  },
  "particles/leaves_essence.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:leaves_essence_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/leaves_essence"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"radius":0.01,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["0.14 - variable.particle_age*0.04","0.14 - variable.particle_age*0.04"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":3,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/magic_decrease.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:magic_decrease_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":2},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.7,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0.5,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":-2.4},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[0,0,0,1]}
      }
    }
  },
  "particles/magic_increase.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:magic_increase_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":2},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.7,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0.5,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":-2.4},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        }
      }
    }
  },
  "particles/netherite_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:netherite_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/netherite_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/nightmare_block.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:nightmare_block_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/nightmare_block"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":2},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_speed": 3,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":2},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        }
      }
    }
  },
  "particles/nightmare_block_spawn.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:nightmare_block_spawn_particle",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/nightmare_block"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":2},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":3},
        "minecraft:particle_initial_speed": 3,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":2},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        }
      }
    }
  },
  "particles/nightmare_ray.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:nightmare_ray_particle",
    settings: {"basic_render_parameters":{"material":"particles_add","texture":"textures/particle/nightmare_block"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/nightmare_spore.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:nightmare_spore_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/nightmare_block"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.6},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)",
            "(0.07 + variable.particle_random_1*0.05 - variable.particle_age*0.017)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/particles_flyiceblock.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:particles_flyiceblock",
    settings: {"basic_render_parameters":{"material":"particles_blend","texture":"textures/particle/particles_ice"}},
    body: {
      components: {
        "minecraft:emitter_rate_steady": {"spawn_rate":5,"max_particles":10},
        "minecraft:emitter_lifetime_once": {"active_time":10},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(5, 5)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [0.2,0.2],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            flipbook: {
              base_UV: [64,16],
              size_UV: [8,8],
              step_UV: [-8,0],
              frames_per_second: 64,
              max_frame: 64,
              stretch_to_lifetime: true,
              loop: true
            }
          }
        },
        "minecraft:particle_appearance_lighting": {},
        "minecraft:particle_appearance_tinting": {"color":[1,1,1,0.43922]}
      }
    }
  },
  "particles/poison_spit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:poison_spit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/poison_spit"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {},
        "minecraft:emitter_shape_point": {"direction":["Math.random(-0.05, 0.05)","Math.random(-0.05, 0.05)","Math.random(-0.05, 0.05)"]},
        "minecraft:particle_initial_speed": ["Math.random(-0.25, 0.25)",0.6,"Math.random(-0.25, 0.25)"],
        "minecraft:particle_lifetime_expression": {"max_lifetime":"4 / Math.Random(1, 5) + 0.1"},
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_motion_collision": {"coefficient_of_restitution":0.1,"collision_drag":10,"collision_radius":0.1},
        "minecraft:particle_appearance_billboard": {
          size: [
            "variable.particle_random_1 * variable.particle_random_2 * 0.6 + 0.1",
            "variable.particle_random_1 * variable.particle_random_2 * 0.6 + 0.1"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_tinting": {
          color: [
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            "variable.particle_random_1 * 0.3 + 0.7",
            0
          ]
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/pure_energy_ball_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:pure_energy_ball_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF82F6AD","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/pure_energy_ball_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:pure_energy_ball_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF82F6AD","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/radiate_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:radiate_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/radiate_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.4,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/radiate_wake_big.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:radiate_wake_big_particle",
    settings: {"basic_render_parameters":{"material":"particles_add","texture":"textures/particle/radiate_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.7,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/saucer_ray_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:saucer_ray_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/saucer_ray_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/small_fire_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:small_fire_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.5 + 0.05","variable.particle_random_1 * 0.5 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":128,"texture_height":128,"uv":[0,24],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/smoke_bomb.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:smoke_bomb_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/smoke_bomb_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":250},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.5,0],"radius":2,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"10 + variable.particle_random_4 * 7"},
        "minecraft:particle_initial_speed": "variable.particle_random_3 * 6",
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.1,0],"linear_drag_coefficient":2.2},
        "minecraft:particle_appearance_billboard": {
          size: ["0.7 + variable.particle_random_1 * 0.5","0.7 + variable.particle_random_1 * 0.5"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 256,
            flipbook: {"base_UV":[0,0],"size_UV":[16,16],"step_UV":[0,16],"max_frame":16,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_motion_collision": {"coefficient_of_restitution":0.1,"collision_radius":0.5}
      }
    }
  },
  "particles/star_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:star_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/star_spurt_particle"}},
    body: {
      curves: {
        "variable.size": {
          type: "bezier_chain",
          input: "v.particle_age",
          nodes: {
            "0.0": {"value":0,"slope":0},
            "0.98": {"value":0,"slope":0},
            "0.23": {"value":0.59,"slope":0.1},
            "0.46": {"value":0.58,"slope":-0.05},
            "0.1": {"value":0.36,"slope":0.4}
          }
        }
      },
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_point": {},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"2.3 + variable.particle_random_1 * 2"},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":5},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.size","variable.size"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 32,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":8,"max_frame":8,"stretch_to_lifetime":true}
          }
        }
      }
    }
  },
  "particles/steel_battleaxe_ring.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:steel_battleaxe_ring_particle",
    settings: {
      basic_render_parameters: {"material":"particles_alpha","texture":"textures/particle/steel_battleaxe_ring_particle"}
    },
    body: {
      components: {
        "minecraft:emitter_initialization": {
          creation_expression: "variable.radius = Math.random(1.1,2.8);variable.start = Math.random(0,360);variable.height = Math.random(0,1.3);"
        },
        "minecraft:emitter_rate_steady": {"spawn_rate":40,"max_particles":200},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {
          offset: [
            "variable.radius * math.cos(variable.start + variable.emitter_age * 360)",
            "variable.height",
            "variable.radius * math.sin(variable.start + variable.emitter_age * 360)"
          ]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.4},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["1.5 * (0.4-0.6*variable.particle_age)","1.5 * (0.4-0.6*variable.particle_age)"],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 8,
            texture_height: 32,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":4,"max_frame":4,"stretch_to_lifetime":true}
          }
        }
      }
    }
  },
  "particles/steel_sickle.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:steel_sickle_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/steel_sickle_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1.2,1.2],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/sticky_ash.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:sticky_ash_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/sticky_ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":10},
        "minecraft:emitter_shape_sphere": {"radius":2.5,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.2,0],"linear_drag_coefficient":3},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":2,"max_frame":2,"stretch_to_lifetime":true}
          }
        },
        "minecraft:particle_motion_collision": {"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/stream_energy_ball_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:stream_energy_ball_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF70FBF0","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/stream_energy_ball_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:stream_energy_ball_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.3,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 2,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1.6,0],"linear_drag_coefficient":1.6},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF70FBF0","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/summon_staff_spawn.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:summon_staff_spawn",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":4,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 30,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":7},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        }
      }
    }
  },
  "particles/summon_staff_spawn_disappear.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:summon_staff_spawn_disappear",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":10},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.1,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 15,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":7},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        }
      }
    }
  },
  "particles/tear_from_rupert.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:tear_from_rupert",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/tear_from_rupert"}},
    body: {
      events: {"splash":{"particle_effect":{"effect":"minecraft:rain_splash_particle","type":"particle"}}},
      components: {
        "minecraft:emitter_shape_sphere": {"radius":3,"direction":[0,0,0]},
        "minecraft:emitter_rate_instant": {"num_particles":4},
        "minecraft:emitter_rate_manual": {"max_particles":50},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1,"expiration_expression":0},
        "minecraft:emitter_shape_point": {"offset":[0,0.1,0]},
        "minecraft:particle_initialization": {"per_update_expression":"variable.stuck_time = 2.0;","per_render_expression":"variable.stuck_time = 2.0;"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_lifetime_expression": {"max_lifetime":5},
        "minecraft:particle_motion_dynamic": {
          linear_acceleration: [0,-19.6,0],
          linear_drag_coefficient: "variable.stuck_time = 2.0; return variable.particle_age < variable.stuck_time ? 277 : 0.01;"
        },
        "minecraft:particle_motion_collision": {
          expire_on_contact: true,
          collision_radius: 0.01,
          events: [{"event":"splash","min_speed":0.5},{"event":"splash","min_speed":0.5},{"event":"splash","min_speed":0.5}]
        },
        "minecraft:particle_appearance_billboard": {
          size: [0.15,0.15],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/the_blade.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:the_blade_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/the_blade_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1.7,0]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":0.3},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [1,1],
          facing_camera_mode: "rotate_xyz",
          uv: {
            texture_width: 16,
            texture_height: 160,
            flipbook: {
              base_UV: [0,0],
              size_UV: [16,16],
              step_UV: [0,16],
              frames_per_second: 10,
              max_frame: 10,
              stretch_to_lifetime: true
            }
          }
        }
      }
    }
  },
  "particles/thunder_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:thunder_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/thunder_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":5},
        "minecraft:emitter_lifetime_expression": {"activation_expression":1},
        "minecraft:emitter_shape_sphere": {"radius":0.6,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/village_portal_seep.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:village_portal_seep_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":4},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"offset":[0,1,0],"direction":["Math.random(-1,1)","Math.random(-1,-0.1)","Math.random(-1,1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(1, 5)"},
        "minecraft:particle_initial_speed": 4,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,1,0],"linear_drag_coefficient":3},
        "minecraft:particle_appearance_billboard": {
          size: [0.14,0.14],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":128,"texture_height":128,"uv":[16,40],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/village_portal_spurt.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:village_portal_spurt_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {
          offset: [0,3,0],
          half_dimensions: [1.5,3,1.5],
          direction: ["Math.random(0, 0.02)","Math.random(0, 0.02)","Math.random(0, 0.02)"]
        },
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(1, 5)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":["Math.random(-0.02, 0.02)","Math.random(-0.02, 0.02)","Math.random(-0.02, 0.02)"]},
        "minecraft:particle_appearance_billboard": {
          size: [0.14,0.14],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":128,"texture_height":128,"uv":[16,40],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/wave_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:wave_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/wave_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":1,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/white_star.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:white_star_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/white_star"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_point": {"direction":["Math.random(-0.1, 0.1)","Math.random(0.1, 1.0)","Math.random(-0.1, 0.1)"]},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.5, 2.0)"},
        "minecraft:particle_initial_speed": "Math.random(5.0, 10.0)",
        "minecraft:particle_motion_dynamic": {
          linear_acceleration: ["(variable.particle_random_1 * 5.0 - 2.5)",-15,"(variable.particle_random_2 * 5.0 - 2.5)"]
        },
        "minecraft:particle_appearance_billboard": {
          size: [
            "(variable.particle_random_3 * 0.15 + 0.025) * (1 - Math.pow((variable.particle_age + query.frame_alpha) / variable.particle_lifetime, 2))",
            "(variable.particle_random_3 * 0.15 + 0.025) * (1 - Math.pow((variable.particle_age + query.frame_alpha) / variable.particle_lifetime, 2))"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {"texture_width":16,"texture_height":16,"uv":[0,0],"uv_size":[16,16]}
        },
        "minecraft:particle_motion_collision": {"collision_drag":50,"coefficient_of_restitution":0.1,"collision_radius":0.1},
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/winter_energy_hit.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:winter_energy_hit_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":30},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_box": {"half_dimensions":[0.3,0.3,0.3],"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":2},
        "minecraft:particle_initial_speed": 20,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":12},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":{"interpolant":"v.particle_age / v.particle_lifetime","gradient":{"0.0":"#FF92B9FE","1.0":"#FFFFFFFF"}}}
      }
    }
  },
  "particles/wither_cloud_wake.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:wither_cloud_wake_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/ash_particle"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":1},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":0.6,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.6, 2.0)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {"linear_acceleration":[0,0.15,0]},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 8,
            texture_height: 16,
            flipbook: {"base_UV":[0,0],"size_UV":[8,8],"step_UV":[0,8],"frames_per_second":4,"max_frame":2,"loop":true}
          }
        },
        "minecraft:particle_appearance_lighting": {}
      }
    }
  },
  "particles/wither_wake_ball.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:wither_wake_ball_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/deep_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":20},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":4,"surface_only":true,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"Math.random(0.2, 0.6)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: [
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)",
            "(0.05 + variable.particle_random_1*0.05 - variable.particle_age*0.05)"
          ],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[1,1],"uv_size":[8,8]}
        }
      }
    }
  },
  "particles/wood_armor_magic_increase.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:wood_armor_magic_increase_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/particles"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_looping": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"offset":[0,0.7,0],"radius":3,"surface_only":true,"direction":"inwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":1},
        "minecraft:particle_initial_speed": 0.5,
        "minecraft:particle_motion_dynamic": {"linear_drag_coefficient":-2.4},
        "minecraft:particle_appearance_billboard": {
          size: ["variable.particle_random_1 * 0.05 + 0.05","variable.particle_random_1 * 0.05 + 0.05"],
          facing_camera_mode: "lookat_xyz",
          uv: {
            texture_width: 128,
            texture_height: 128,
            uv: [
              "variable.particle_random_3 < 0.5 ? Math.round(variable.particle_random_2 * 14) * 8 + 8 : Math.round(variable.particle_random_2 * 10) * 8",
              "variable.particle_random_3 < 0.5 ? 112 : 120"
            ],
            uv_size: [8,8]
          }
        },
        "minecraft:particle_appearance_tinting": {"color":[0.56863,0.44314,0.25882,1]}
      }
    }
  },
  "particles/zombie_fish_cloud.particle.json": {
    version: "1.10.0",
    kind: "particle_effect",
    id: "dec:zombie_fish_cloud_particle",
    settings: {"basic_render_parameters":{"material":"particles_alpha","texture":"textures/particle/radiate_wake"}},
    body: {
      components: {
        "minecraft:emitter_rate_instant": {"num_particles":50},
        "minecraft:emitter_lifetime_once": {"active_time":1},
        "minecraft:emitter_shape_sphere": {"radius":3,"direction":"outwards"},
        "minecraft:particle_lifetime_expression": {"max_lifetime":"math.Random(1,2)"},
        "minecraft:particle_initial_speed": 0,
        "minecraft:particle_motion_dynamic": {},
        "minecraft:particle_appearance_billboard": {
          size: ["(2 - variable.particle_age)/5","(2 - variable.particle_age)/5"],
          facing_camera_mode: "rotate_xyz",
          uv: {"texture_width":8,"texture_height":8,"uv":[0,0],"uv_size":[8,8]}
        }
      }
    }
  }
};
