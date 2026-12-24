import java.io.File;
import java.util.*;
import net.fabricmc.api.EnvType;
import net.fabricmc.loader.impl.game.minecraft.Hooks;
import net.fabricmc.loader.impl.launch.knot.Knot;
import net.minecraft.SharedConstants;
import net.minecraft.commands.Commands;
import net.minecraft.core.registries.*;
import net.minecraft.nbt.*;
import net.minecraft.server.packs.resources.ResourceManager;
import net.minecraft.world.level.levelgen.structure.templatesystem.StructureTemplate;
import net.minecraft.world.entity.MobCategory;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.ai.attributes.Attributes;
import net.minecraft.world.item.ArmorItem;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.alchemy.*;
import net.minecraft.core.component.DataComponents;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.*;
import net.minecraft.server.packs.repository.ServerPacksSource;
import net.minecraft.world.level.WorldDataConfiguration;

// 只初始化加载器、模组和游戏数据，不启动服务器、不创建世界。
public class CheckFabric {
    public static void main(String[] args) {
        try {
            ClassLoader loader = new Knot(EnvType.SERVER).init(new String[0]);
            loader.loadClass("CheckFabric$Probe").getMethod("run").invoke(null);
            System.exit(0);
        } catch (Throwable error) {
            error.printStackTrace();
            System.exit(1);
        }
    }

    public static class Probe {
        static void count(String kind, Collection<ResourceLocation> ids, int expected) {
            long n = ids.stream().filter(k -> k.getNamespace().equals("dec")).count();
            System.out.println(kind + " = " + n);
            if (n != expected) throw new IllegalStateException(kind + " != " + expected);
        }

        // 原版遇到不存在的方块可能回退到空气。先显式检查调色板，再读模板。
        static void checkStructures(ResourceManager manager) {
            var files = manager.listResources("structure", id ->
                id.getNamespace().equals("dec") && id.getPath().endsWith(".nbt"));
            count("templates", files.keySet(), 179);
            for (var file : files.entrySet()) {
                try (var in = file.getValue().open()) {
                    var nbt = NbtIo.readCompressed(in, NbtAccounter.unlimitedHeap());
                    for (var entry : nbt.getList("palette", Tag.TAG_COMPOUND)) {
                        var state = (CompoundTag)entry;
                        var id = ResourceLocation.parse(state.getString("Name"));
                        var block = BuiltInRegistries.BLOCK.getOptional(id).orElseThrow(() ->
                            new IllegalStateException("Unknown block " + id));
                        var props = state.getCompound("Properties");
                        for (String key : props.getAllKeys()) {
                            var prop = block.getStateDefinition().getProperty(key);
                            if (prop == null || prop.getValue(props.getString(key)).isEmpty())
                                throw new IllegalStateException(id + " " + key + "=" + props.getString(key));
                        }
                    }
                    new StructureTemplate().load(BuiltInRegistries.BLOCK.asLookup(), nbt);
                } catch (Exception error) {
                    throw new IllegalStateException(file.getKey().toString(), error);
                }
            }
        }

        // 逐 ID 比较，避免总数一致掩盖属性错配。这里只检查注册值，实际挖掘速度还受工具和效果影响。
        static void checkValues() throws java.io.IOException {
            var failures = new ArrayList<String>();
            int foods = 0, weapons = 0, armor = 0;
            var rows = java.nio.file.Files.readAllLines(java.nio.file.Path.of("expected.tsv"));
            for (String line : rows) {
                String[] v = line.split("\t");
                var id = ResourceLocation.parse(v[1]);
                switch (v[0]) {
                    case "item" -> {
                        var stack = BuiltInRegistries.ITEM.getOptional(id).orElseThrow().getDefaultInstance();
                        // TieredItem 保留内部材料上限，原生 UNBREAKABLE 会关闭耐久条和磨损。
                        int durability = stack.isDamageableItem() ? stack.getMaxDamage() : 0;
                        if (stack.getMaxStackSize() != Integer.parseInt(v[2]) || durability != Integer.parseInt(v[3]))
                            failures.add(id + " stack=" + stack.getMaxStackSize() + " maxDamage=" + stack.getMaxDamage());
                        // 基岩 damage 为玩家基础伤害之外的加值，直接核对主手加成。
                        if (!v[7].equals("-1")) {
                            weapons++;
                            double[] bonus = {0};
                            stack.forEachModifier(EquipmentSlot.MAINHAND, (attr, modifier) -> {
                                if (attr.equals(Attributes.ATTACK_DAMAGE)) bonus[0] += modifier.amount();
                            });
                            if (bonus[0] != Integer.parseInt(v[7])) failures.add(id + " damage=" + bonus[0]);
                        }
                        if (!v[8].equals("-")) {
                            armor++;
                            if (!(stack.getItem() instanceof ArmorItem gear) ||
                                    gear.getEquipmentSlot() != EquipmentSlot.valueOf(v[8].toUpperCase(Locale.ROOT)) ||
                                    gear.getDefense() != Integer.parseInt(v[9])) failures.add(id + " armor");
                        }
                        var food = stack.get(net.minecraft.core.component.DataComponents.FOOD);
                        if (food != null) foods++;
                        if (food == null ? !v[4].equals("-1") :
                            food.nutrition() != Integer.parseInt(v[4]) ||
                            Math.abs(food.saturation() - Float.parseFloat(v[5])) > 0.00001f ||
                            Math.abs(food.eatSeconds() - Float.parseFloat(v[6])) > 0.00001f)
                            failures.add(id + " food=" + food);
                    }
                    case "block" -> {
                        var block = BuiltInRegistries.BLOCK.getOptional(id).orElseThrow();
                        var states = block.getStateDefinition().getPossibleStates();
                        if (states.size() != Integer.parseInt(v[2]) || block.getExplosionResistance() != Float.parseFloat(v[4]) ||
                                states.stream().anyMatch(s -> s.getDestroySpeed(net.minecraft.world.level.EmptyBlockGetter.INSTANCE,
                                    net.minecraft.core.BlockPos.ZERO) != Float.parseFloat(v[3])))
                            failures.add(id + " states=" + states.size() + " resistance=" + block.getExplosionResistance());
                    }
                    case "actor", "projectile" -> {
                        var type = BuiltInRegistries.ENTITY_TYPE.getOptional(id).orElseThrow();
                        if (net.minecraft.world.entity.ai.attributes.DefaultAttributes.hasSupplier(type) != v[0].equals("actor"))
                            failures.add(id + " attribute supplier");
                    }
                    default -> throw new IllegalStateException(line);
                }
            }
            if (!failures.isEmpty()) throw new IllegalStateException(String.join("\n", failures));
            System.out.println("IDs checked = " + rows.size() + ", foods = " + foods + ", weapons = " + weapons + ", armor = " + armor);
            if (rows.size() != 1112 || foods != 80 || weapons != 93 || armor != 211)
                throw new IllegalStateException("Incomplete source coverage");
        }

        static ItemStack item(String id) {
            return new ItemStack(BuiltInRegistries.ITEM.getOptional(ResourceLocation.parse(id)).orElseThrow());
        }

        static void checkRepairs() throws java.io.IOException {
            var errors = new ArrayList<String>();
            var rows = java.nio.file.Files.readAllLines(java.nio.file.Path.of("repairs.tsv"));
            for (String line : rows) {
                var parts = line.split("\t");
                var tool = item(parts[0]);
                var ingredient = item(parts[1]);
                if (!tool.getItem().isValidRepairItem(tool, ingredient))
                    errors.add(parts[0] + " rejects " + parts[1]);
            }
            if (!errors.isEmpty()) throw new IllegalStateException(String.join("\n", errors));
            System.out.println("repair pairs = " + rows.size());
            if (rows.size() != 4061) throw new IllegalStateException("Incomplete repair coverage");
        }

        // 直接调用游戏酿造逻辑，确认加载器注入生效，水瓶和喷溅瓶不会被误转。
        static void checkBrewing() throws Exception {
            net.minecraft.world.inventory.AnvilMenu.class.getDeclaredMethods();
            var brewing = PotionBrewing.bootstrap(net.minecraft.world.flag.FeatureFlags.VANILLA_SET);
            var awkward = PotionContents.createItemStack(Items.POTION, Potions.AWKWARD);
            for (String id : List.of("shell","snailfish","spiral_shell","steel_ingot")) {
                var reagent = item("dec:" + id);
                if (!brewing.isIngredient(reagent) || !brewing.hasMix(awkward, reagent) ||
                    brewing.hasMix(PotionContents.createItemStack(Items.POTION, Potions.WATER), reagent) ||
                    brewing.hasMix(PotionContents.createItemStack(Items.SPLASH_POTION, Potions.AWKWARD), reagent))
                    throw new IllegalStateException("Ingredient mismatch " + id);
                var out = brewing.mix(reagent, awkward.copy());
                if (id.equals("snailfish") ? !out.is(Items.POTION) || !out.get(DataComponents.POTION_CONTENTS).is(Potions.POISON)
                        : !out.is(item(id.equals("steel_ingot")?"dec:haste_potion":"dec:resistance_potion").getItem()))
                    throw new IllegalStateException("Brewing output mismatch " + id + " " + out);
            }
            System.out.println("brewing = 4");
        }

        public static void run() throws Exception {
            SharedConstants.tryDetectVersion();
            Bootstrap.bootStrap();
            Hooks.startServer(new File("."), null);
            count("blocks", BuiltInRegistries.BLOCK.keySet(), 164);
            count("items", BuiltInRegistries.ITEM.keySet(), 921);
            count("entities", BuiltInRegistries.ENTITY_TYPE.keySet(), 297);
            int actors = 0, states = 0;
            for (var key : BuiltInRegistries.ENTITY_TYPE.keySet()) {
                if (!key.getNamespace().equals("dec")) continue;
                if (net.minecraft.world.entity.ai.attributes.DefaultAttributes.hasSupplier(
                        BuiltInRegistries.ENTITY_TYPE.get(key))) actors++;
            }
            for (var key : BuiltInRegistries.BLOCK.keySet()) {
                if (key.getNamespace().equals("dec"))
                    states += BuiltInRegistries.BLOCK.get(key).getStateDefinition().getPossibleStates().size();
            }
            System.out.println("actors with attributes = " + actors + ", block states = " + states);
            if (actors != 197 || states != 437) throw new IllegalStateException("Incomplete game registries");
            checkValues();
            checkRepairs();
            checkBrewing();
            var packs = new WorldLoader.PackConfig(ServerPacksSource.createPackRepository(
                java.nio.file.Path.of("datapacks"), new net.minecraft.world.level.validation.DirectoryValidator(path -> false)),
                WorldDataConfiguration.DEFAULT, false, true);
            var config = new WorldLoader.InitConfig(packs, Commands.CommandSelection.DEDICATED, 2);
            WorldLoader.load(config, context -> new WorldLoader.DataLoadOutput<>(true, context.datapackDimensions()),
                (manager, data, layers, unused) -> {
                    data.updateRegistryTags();
                    count("recipes", data.getRecipeManager().getRecipeIds().toList(), 535);
                    // 配方能够反序列化时，原料标签仍可能没有任何成员。
                    for (var holder : data.getRecipeManager().getRecipes()) {
                        if (!holder.id().getNamespace().equals("dec")) continue;
                        var recipe = holder.value();
                        for (var ingredient : recipe.getIngredients())
                            if (!ingredient.isEmpty() && ingredient.getItems().length == 0)
                                throw new IllegalStateException("Empty ingredient in " + holder.id());
                        var result = recipe.getResultItem(layers.compositeAccess());
                        if (result.isEmpty() || result.getCount() > result.getMaxStackSize())
                            throw new IllegalStateException("Invalid result in " + holder.id() + " " + result);
                    }
                    int expectedLoot = manager.listResources("loot_table", id ->
                        id.getNamespace().equals("dec") && id.getPath().endsWith(".json")).size();
                    if (expectedLoot < 1463) throw new IllegalStateException("Missing loot files");
                    count("loot", data.fullRegistries().getKeys(Registries.LOOT_TABLE), expectedLoot);
                    var access = layers.compositeAccess();
                    count("structures", access.registryOrThrow(Registries.STRUCTURE).keySet(), 43);
                    count("pools", access.registryOrThrow(Registries.TEMPLATE_POOL).keySet(), 62);
                    count("features", access.registryOrThrow(Registries.PLACED_FEATURE).keySet(), 59);
                    count("configured", access.registryOrThrow(Registries.CONFIGURED_FEATURE).keySet(), 59);
                    count("processors", access.registryOrThrow(Registries.PROCESSOR_LIST).keySet(), 8);
                    count("structure sets", access.registryOrThrow(Registries.STRUCTURE_SET).keySet(), 43);
                    checkStructures(manager);
                    // Fabric API 在 MinecraftServer 构造结束时执行此步骤。离线检查只调用该步骤。
                    try {
                        var api = Class.forName("net.fabricmc.fabric.impl.biome.modification.BiomeModificationImpl");
                        api.getMethod("finalizeWorldGen", net.minecraft.core.RegistryAccess.class)
                            .invoke(api.getField("INSTANCE").get(null), access);
                    } catch (ReflectiveOperationException error) {
                        throw new IllegalStateException("Fabric biome modifications", error);
                    }
                    var biomes = access.registryOrThrow(Registries.BIOME).stream().toList();
                    net.minecraft.world.level.biome.FeatureSorter.buildFeaturesPerStep(biomes,
                        biome -> biome.getGenerationSettings().features(), true);
                    Set<ResourceLocation> placed = new HashSet<>(), mobs = new HashSet<>();
                    for (var biome : access.registryOrThrow(Registries.BIOME)) {
                        for (var step : biome.getGenerationSettings().features())
                            for (var feature : step)
                                feature.unwrapKey().ifPresent(k -> placed.add(k.location()));
                        for (var category : MobCategory.values())
                            for (var spawn : biome.getMobSettings().getMobs(category).unwrap())
                                mobs.add(BuiltInRegistries.ENTITY_TYPE.getKey(spawn.type));
                    }
                    count("features in biomes", placed, 59);
                    count("mobs in biomes", mobs, 63);
                    manager.close();
                    return true;
                }, Runnable::run, Runnable::run).join();
        }
    }
}
