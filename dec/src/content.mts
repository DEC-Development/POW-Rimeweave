// 掉落内容延迟读取。先注册掉落表和实体，再注册引用它们的方块和物品。
import "./loot/index.mts";
export * from "./entities/index.mts";
export * from "./blocks/index.mts";
export * from "./items/index.mts";
import "./recipes/index.mts";
