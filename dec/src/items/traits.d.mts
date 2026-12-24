import "@dec-development/rimeweave/item";

// DEC 装备分类与加成只属于本项目。基础护甲值由 equipment.protection 提供。
declare module "@dec-development/rimeweave/item" {
  interface ItemProperties {
    readonly weaponClass?: {
      readonly family: "magic" | "melee" | "ranged" | "summon" | "thrown";
      readonly style?: "axe" | "dagger" | "dart" | "darts" | "katana" | "magic_book" | "sickle" | "spear" | "staff" | "summon_staff" | "sundries" | "sword";
    };
    readonly movementBonus?: { readonly walking?: number; readonly sneaking?: number; readonly swimming?: number };
  }

  interface ArmorDefinition {
    readonly set?: "amethyst" | "crying" | "dirt" | "emerald" | "everlasting_winter" | "frozen" | "lava" | "rupert" | "steel" | "stone" | "turtle" | "wood";
    readonly category?: "decoration" | "standalone";
    readonly magicProtection?: number;
    readonly magicReduction?: number;
    readonly physicalProtection?: number;
    readonly resilience?: number;
  }
}
