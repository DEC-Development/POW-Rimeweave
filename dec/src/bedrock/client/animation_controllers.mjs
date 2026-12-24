/** 客户端 animation_controllers。资源标识、渲染参数与动画绑定。 */
export default {
  "animation_controllers/crab.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.crab.default": {"initial_state":"default","states":{"default":{"animations":[{"move":"query.modified_move_speed"}]}}}
    }
  },
  "animation_controllers/ender_snake.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ender_snake.base_pose": {
        initial_state: "default",
        states: {
          default: {
            animations: ["ender_snake_base_pose"],
            particle_effects: [{"effect":"snake_body","locator":"head_bone"},{"effect":"snake_body","locator":"body"}]
          }
        }
      },
      "controller.animation.ender_snake.move": {
        initial_state: "default",
        states: {
          default: {"animations":[{"move":"query.modified_move_speed"},{"angry":"query.has_target"},"move","look_at_target"]}
        }
      }
    }
  },
  "animation_controllers/ender_snake_ball.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ender_snake_ball.moving": {
        initial_state: "default",
        states: {
          default: {
            animations: ["moving"],
            particle_effects: [{"effect":"snake_ball","locator":"head_bone"},{"effect":"snake_ball","locator":"body"}]
          }
        }
      }
    }
  },
  "animation_controllers/energy_ball.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ender_snake_ball.moving": {
        initial_state: "default",
        states: {
          default: {
            animations: ["moving"],
            particle_effects: [{"effect":"snake_ball","locator":"head_bone"},{"effect":"snake_ball","locator":"body"}]
          }
        }
      }
    }
  },
  "animation_controllers/entity_spin_up.controller.animation.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {"controller.animation.entity_spin_up":{"states":{"default":{"animations":["spinning"]}}}}
  },
  "animation_controllers/ice_monster.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ice_monster.root": {
        initial_state: "default",
        states: {
          default: {
            animations: ["default",{"move":"query.ground_speed>0"},{"attack":"variable.attack_time > 0.0"}],
            particle_effects: [{"effect":"particle","locator":"body"}]
          }
        }
      },
      "controller.animation.ice_monster.look": {
        initial_state: "default",
        states: {"default":{"animations":[{"move":"query.modified_move_speed"},"look_at_target"]}}
      },
      "controller.animation.ice_monster.summon": {
        initial_state: "default",
        states: {
          default: {"animations":["default"],"transitions":[{"summon":"query.is_casting"}]},
          summon: {"animations":["summon"],"transitions":[{"default":"!query.is_casting"}]}
        }
      },
      "controller.animation.ice_monster.shoot": {
        states: {
          default: {"animations":["default"],"transitions":[{"shoot":"query.is_charged"}]},
          shoot: {"transitions":[{"default":"!query.is_charged"}],"animations":["shoot"]}
        }
      }
    }
  },
  "animation_controllers/ice_spirit.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ice_spirit.root": {
        initial_state: "default",
        states: {
          default: {
            animations: ["default",{"move":"query.ground_speed>0"},{"attack":"variable.attack_time > 0.0"}],
            particle_effects: [{"effect":"particle","locator":"body"}]
          }
        }
      },
      "controller.animation.ice_spirit.look": {
        initial_state: "default",
        states: {"default":{"animations":[{"move":"query.modified_move_speed"},"look_at_target"]}}
      },
      "controller.animation.ice_spirit.jump": {
        initial_state: "default",
        states: {
          default: {"animations":["default"],"transitions":[{"jump":"query.is_jumping"}]},
          jump: {"animations":["jump"],"transitions":[{"default":"!query.is_jumping"}]}
        }
      },
      "controller.animation.ice_spirit.shoot": {
        states: {
          default: {"animations":["default"],"transitions":[{"shoot":"query.is_charged"}]},
          shoot: {"transitions":[{"default":"!query.is_charged"}],"animations":["shoot"]}
        }
      }
    }
  },
  "animation_controllers/ice_wizard.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.ice_wizard.root": {
        initial_state: "default",
        states: {
          default: {
            animations: ["default",{"move":"query.ground_speed>0"},{"attack":"variable.attack_time > 0.0"}],
            particle_effects: [{"effect":"flyiceblock","locator":"leftblock"},{"effect":"flyiceblock","locator":"rightblock"}]
          }
        }
      },
      "controller.animation.ice_wizard.look": {
        initial_state: "default",
        states: {
          default: {
            animations: [{"move":"query.modified_move_speed"},"look_at_target"],
            particle_effects: [{"effect":"flyiceblock","locator":"leftblock"},{"effect":"flyiceblock","locator":"rightblock"}]
          }
        }
      },
      "controller.animation.ice_wizard.summon": {
        initial_state: "default",
        states: {
          default: {
            animations: ["default"],
            particle_effects: [{"effect":"flyiceblock","locator":"leftblock"},{"effect":"flyiceblock","locator":"rightblock"}],
            transitions: [{"summon":"query.is_casting"}]
          },
          summon: {
            animations: ["summon"],
            particle_effects: [
              {"effect":"spell","locator":"left_hand"},
              {"effect":"spell","locator":"right_hand"},
              {"effect":"flyiceblock","locator":"leftblock"},
              {"effect":"flyiceblock","locator":"rightblock"}
            ],
            transitions: [{"default":"!query.is_casting"}]
          }
        }
      },
      "controller.animation.ice_wizard.shoot": {
        states: {
          default: {
            animations: ["default"],
            particle_effects: [{"effect":"flyiceblock","locator":"leftblock"},{"effect":"flyiceblock","locator":"rightblock"}],
            transitions: [{"shoot":"query.is_charged"}]
          },
          shoot: {
            transitions: [{"default":"!query.is_charged"}],
            animations: ["shoot"],
            particle_effects: [{"effect":"flyiceblock","locator":"leftblock"},{"effect":"flyiceblock","locator":"rightblock"}]
          }
        }
      }
    }
  },
  "animation_controllers/illusioner.controller.animation.json": {
    version: "1.8.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.illusioner.base": {
        states: {
          default: {
            animations: [{"vindicator_base":[]},{"vindicator_attack":[]},{"vindicator_walk":[]},{"look_at_target":[]},{"general":[]}],
            transitions: [{"casting":"query.is_casting"}]
          },
          casting: {
            animations: [{"look_at_target":[]},{"casting":[]}],
            particle_effects: [{"effect":"spell","locator":"leftArm"},{"effect":"spell","locator":"rightArm"}],
            transitions: [{"default":"!query.is_casting"}]
          }
        }
      }
    }
  },
  "animation_controllers/nautilus.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.nautilus.default": {"initial_state":"default","states":{"default":{"animations":[{"move":"query.modified_move_speed"}]}}}
    }
  },
  "animation_controllers/player.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.player.bomber": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='bomber'"}]},
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='bomber'"}]
          }
        }
      },
      "controller.animation.player.catapult_explode": {
        states: {
          default: {
            blend_transition: 0.2,
            transitions: [{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='catapult_explode'"}]
          },
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='catapult_explode'"}]
          }
        }
      },
      "controller.animation.player.catapult_normal": {
        states: {
          default: {
            blend_transition: 0.2,
            transitions: [{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='catapult_normal'"}]
          },
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='catapult_normal'"}]
          }
        }
      },
      "controller.animation.player.diamond_staff": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"hold":"query.get_equipped_item_name=='diamond_staff'"}]},
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.get_equipped_item_name!='diamond_staff'"}]
          }
        }
      },
      "controller.animation.player.flintlock": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='flintlock'"}]},
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='flintlock'"}]
          }
        }
      },
      "controller.animation.player.flintlock_pro": {
        states: {
          default: {
            blend_transition: 0.2,
            transitions: [{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='flintlock_pro'"}]
          },
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='flintlock_pro'"}]
          }
        }
      },
      "controller.animation.player.frozen_staff": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"hold":"query.get_equipped_item_name=='frozen_staff'"}]},
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.get_equipped_item_name!='frozen_staff'"}]
          }
        }
      },
      "controller.animation.player.lapis_magic_book": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"hold":"query.get_equipped_item_name=='lapis_magic_book'"}]},
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.get_equipped_item_name!='lapis_magic_book'"}]
          }
        }
      },
      "controller.animation.player.short_flintlock": {
        states: {
          default: {
            blend_transition: 0.2,
            transitions: [{"hold":"!query.is_sprinting&&query.get_equipped_item_name=='short_flintlock'"}]
          },
          hold: {
            animations: ["hold"],
            blend_transition: 0.2,
            transitions: [{"default":"query.is_sprinting||query.get_equipped_item_name!='short_flintlock'"}]
          }
        }
      }
    }
  },
  "animation_controllers/snail.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.snail.root": {
        initial_state: "default",
        states: {"default":{"animations":["default",{"move":"query.ground_speed>0"},{"attack":"variable.attack_time > 0.0"}]}}
      },
      "controller.animation.snail.look": {
        initial_state: "default",
        states: {"default":{"animations":[{"move":"query.modified_move_speed"},"look_at_target"]}}
      }
    }
  },
  "animation_controllers/star.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.star.default": {"initial_state":"default","states":{"default":{"animations":[{"spin":"query.modified_move_speed"}]}}}
    }
  },
  "animation_controllers/toward.controller.animation.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {"controller.animation.toward":{"states":{"default":{"animations":["toward"]}}}}
  },
  "animation_controllers/vindicator_bug_fix.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.vindicator.bug_fix": {"initial_state":"default","states":{"default":{"animations":["vindicator_bug_fix"]}}}
    }
  },
  "animation_controllers/wait.animation_controllers.json": {
    version: "1.10.0",
    kind: "animation_controllers",
    data: {
      "controller.animation.wait.par": {"states":{"default":{"particle_effects":[{"effect":"flame"}],"animations":["par"]}}},
      "controller.animation.wait.base": {"states":{"default":{"animations":["base"]}}},
      "controller.animation.wait.summon": {
        states: {
          default: {"transitions":[{"summon":"query.is_casting"}]},
          summon: {"transitions":[{"default":"!query.is_casting && query.all_animations_finished"}],"animations":["summon"]}
        }
      },
      "controller.animation.wait.roaring": {
        states: {
          default: {"transitions":[{"roaring":"query.is_roaring"}]},
          roaring: {"transitions":[{"default":"!query.is_roaring"}],"animations":["roaring"]}
        }
      },
      "controller.animation.wait.delayed_attacking": {
        states: {
          default: {"blend_transition":0.2,"transitions":[{"roaring":"query.is_delayed_attacking"}]},
          roaring: {
            blend_transition: 0.2,
            transitions: [{"default":"!query.is_delayed_attacking && query.all_animations_finished"}],
            animations: ["delayed_attacking"]
          }
        }
      },
      "controller.animation.wait.charged": {
        states: {
          default: {"animations":["basex"],"transitions":[{"charged":"query.is_charged"}]},
          charged: {"transitions":[{"default":"!query.is_charged && query.all_animations_finished"}],"animations":["charged"]}
        }
      },
      "controller.animation.wait.baby": {
        states: {
          default: {"transitions":[{"baby":"query.is_baby"}]},
          baby: {"transitions":[{"default":"!query.is_baby && query.all_animations_finished"}],"animations":["baby"]}
        }
      },
      "controller.animation.wait.attack": {"states":{"default":{"animations":["attack"]}}},
      "controller.animation.wait.attackx": {
        states: {
          default: {"transitions":[{"attack":"variable.attack_time > 0"}]},
          attack: {
            transitions: [{"default":"!variable.attack_time <= 0 && query.all_animations_finished"}],
            animations: ["attack"]
          }
        }
      },
      "controller.animation.wait.attacky": {
        states: {
          default: {"transitions":[{"attack":"variable.attack_animation_tick"}]},
          attack: {
            transitions: [{"default":"!variable.attack_animation_tick && query.all_animations_finished"}],
            animations: ["attack"]
          }
        }
      }
    }
  }
};
