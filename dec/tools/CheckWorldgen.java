import java.nio.file.*;
import java.util.*;
import java.util.stream.*;
import com.google.gson.*;
import com.mojang.serialization.*;
import net.minecraft.SharedConstants;
import net.minecraft.server.Bootstrap;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.data.registries.VanillaRegistries;
import net.minecraft.resources.*;
import net.minecraft.nbt.*;
import net.minecraft.world.level.levelgen.structure.*;
import net.minecraft.world.level.levelgen.structure.pools.StructureTemplatePool;
import net.minecraft.world.level.levelgen.structure.templatesystem.*;
import net.minecraft.world.level.levelgen.feature.ConfiguredFeature;
import net.minecraft.world.level.levelgen.placement.PlacedFeature;

/**
 * 用 Mojang 映射的 1.21.1 独立检查数据格式。注册表引用另外由 audit.mjs 逐个回读。
 * 离线环境没有加载模组，用已注册的同类原版对象代替自定义引用。
 */
class CheckWorldgen {
    static final Map<String,Codec<?>> codecs = new LinkedHashMap<>();

    public static void main(String[] args) throws Exception {
        SharedConstants.tryDetectVersion();
        Bootstrap.bootStrap();
        var ops = RegistryOps.create(JsonOps.INSTANCE, VanillaRegistries.createLookup());
        codecs.put("processor_list", StructureProcessorType.DIRECT_CODEC);
        codecs.put("template_pool", StructureTemplatePool.DIRECT_CODEC);
        codecs.put("structure", Structure.DIRECT_CODEC);
        codecs.put("structure_set", StructureSet.DIRECT_CODEC);
        codecs.put("configured_feature", ConfiguredFeature.DIRECT_CODEC);
        codecs.put("placed_feature", PlacedFeature.DIRECT_CODEC);
        var root = Path.of(args[0]);
        int checked = 0, errors = 0;
        Set<String> issues = new TreeSet<>();
        try (var paths = Files.walk(root)) {
            for (var path : paths.filter(Files::isRegularFile).toList()) {
                var relative = root.relativize(path);
                if (path.toString().endsWith(".nbt")) {
                    var nbt = NbtIo.readCompressed(path,NbtAccounter.unlimitedHeap());
                    for (var entry : nbt.getList("palette",Tag.TAG_COMPOUND)) {
                        var state = (CompoundTag)entry;
                        String id = state.getString("Name");
                        if (id.startsWith("dec:")) {
                            state.putString("Name","minecraft:stone");
                            state.remove("Properties");
                            continue;
                        }
                        var def = BuiltInRegistries.BLOCK.get(ResourceLocation.parse(id)).getStateDefinition();
                        var props = state.getCompound("Properties");
                        for (var key : props.getAllKeys()) {
                            var property = def.getProperty(key);
                            if (property==null || property.getValue(props.getString(key)).isEmpty())
                                issues.add(id+" "+key+"="+props.getString(key));
                        }
                    }
                    var template = new StructureTemplate();
                    template.load(BuiltInRegistries.BLOCK.asLookup(),nbt);
                    checked++;
                    continue;
                }
                String dir = relative.getName(0).toString();
                var codec = codecs.get(dir);
                if (codec==null) continue;
                String json = Files.readString(path)
                    .replaceAll("\"#dec:[^\"]+\"","[\"minecraft:plains\"]")
                    .replaceAll("(\"(?:fallback|start_pool|processors)\"\\s*:\\s*)\"dec:[^\"]+\"","$1\"minecraft:empty\"")
                    .replaceAll("(\"structure\"\\s*:\\s*)\"dec:[^\"]+\"","$1\"minecraft:igloo\"")
                    .replaceAll("(\"feature\"\\s*:\\s*)\"dec:[^\"]+\"","$1\"minecraft:ore_coal\"")
                    .replaceAll("\"dec:[^\"]+\"","\"minecraft:stone\"");
                var result = codec.parse(ops, JsonParser.parseString(json));
                checked++;
                if (result.isError()) {
                    errors++;
                    System.err.println(relative+" "+result.error().get().message());
                }
            }
        }
        for (String issue : issues) System.err.println(issue);
        System.out.println("Checked "+checked+" files, "+errors+" codec errors, "+issues.size()+" state issues");
        System.exit(errors+issues.size()>0?1:0);
    }
}
