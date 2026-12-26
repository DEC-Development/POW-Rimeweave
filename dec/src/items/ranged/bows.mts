import { defineItem } from "@dec-development/rimeweave/item";

export const item_iron_bow = defineItem({
  id: "iron_bow",
  displayName: "铁弓",
  texture: "textures/items/iron_bow_standby",
  maxStackSize: 1,
  ranged: {
    kind: "bow",
    chargeTicks: 10,
    appearance: {
      pulling: [
        "textures/items/iron_bow_pulling_0",
        "textures/items/iron_bow_pulling_1",
        "textures/items/iron_bow_pulling_2",
      ],
    },
  },
});
