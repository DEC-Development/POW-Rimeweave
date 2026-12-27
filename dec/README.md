# DecIsland 1.10.1 迁移工程

框架由仓库根目录的 `framework/` 子模块提供。请按[根目录说明](../README.md)安装和构建。下文原六端核查结果及安装包信息均为旧工具链的历史记录，当前基岩版、Fabric 和 LeviLamina 已出包，最新平台状态见[迁移进度](../README.md#迁移进度)。

**历史交付记录。** 已做六端构建、静态数值核对、离线场景模拟、解包审计和 Fabric 数据加载验证。尚未在六个游戏环境中加载存档。计数反映注册覆盖范围，完整行为等价仍待验证。

历史导入、原包对照和平台审计脚本见 [4187252 的工具目录](https://github.com/DEC-Development/POW-Rimeweave/tree/4187252/dec/tools)。复现旧检查时请使用该提交及其对应的依赖。

物品和方块声明位于 [src/items](./src/items) 和 [src/blocks](./src/blocks)。[基岩原生数据](../archive/dec-migration/legacy/bedrock) 归档于生产工程外，供旧版回归测试使用。实际输出以框架构建结果为准。

## 选择安装包

[dist](./dist) 中每个平台只选对应的一个包。建议用新世界核对。迁移保留了原来的 `dec:` 标识符，原附加包与迁移包同时启用会冲突。国际基岩包和 LeviLamina 配套包共用包 UUID，请分别安装到对应环境。

| 目标 | 运行环境 | 安装方式 |
| --- | --- | --- |
| Fabric | Minecraft 1.21.1、Java 21、Fabric Loader ≥ 0.16.14、Fabric API ≥ 0.116.12+1.21.1 | 将 [Fabric JAR](./dist/dec-1.10.1-fabric-aot-win32-x64.jar) 放入客户端与服务端的 mods |
| NeoForge | Minecraft 1.21.1、Java 21、NeoForge 21.1.x | 安装 [NeoForge JAR](./dist/dec-1.10.1-neoforge-aot-win32-x64.jar) |
| Forge | Minecraft 1.21.1、Java 21、Forge 52.1.22 | 安装 [Forge JAR](./dist/dec-1.10.1-forge-aot-win32-x64.jar) |
| 国际基岩版 | 1.26.32，清单依赖 @minecraft/server 1.16.0 | 导入 [MCAddon](./dist/dec-1.10.1-mc1.26.32-bedrock.mcaddon)，同时启用行为包和资源包。需要匹配该模块的客户端版本 |
| 国际基岩版（较新版本） | 1.26.70，清单依赖 @minecraft/server 2.12.0 | 导入 [MCAddon](./dist/dec-1.10.1-mc1.26.70-bedrock.mcaddon)，同时启用行为包和资源包。已通过解包审计，尚未在游戏中验证；与 1.26.32 包使用相同 UUID，应选择一个版本安装 |
| LeviLamina | BDS 1.21.120、LeviLamina 1.7.5、LegacyScriptEngine Node.js 0.16.1 | 解开 [服务端 ZIP](./dist/dec-1.10.1-levilamina.zip)，安装 plugins/dec，再为世界安装并启用 dec.mcaddon 的两份包。玩法在配套包的 Script API 中运行 |
| 网易版 | Rimeweave 1.19.50 规则后端，Python ModSDK | 解开 [网易规则包](./dist/dec-1.10.1-netease-rules.zip)，将 behavior_pack 与 resource_pack 配对导入开发环境。旧版兼容性和 Python 事件接口待实机确认 |

当前三个 Java 包内嵌面向 Windows x64 的 AOT 原生库，不能直接用于 Linux 或其他架构。国际基岩版、LeviLamina 与三个 Java 加载器共用 Rimeweave 物品及方块回调。国际基岩版和 LeviLamina 都保留原生实体、结构、动画与世界生成。若目标版本要求拼图实验选项，请在新建测试世界时一并开启。网易 1.19.50 使用独立的 Python ModSDK 回调。

## 构建与检查

使用 Node.js 22.18 或更高版本。Java 目标还需 JDK 21、Clang/LLVM、curl 和对应的 Gradle 依赖，参见[框架 AOT 说明](../framework/docs/java-aot.md)。以下命令在仓库根目录执行。

```powershell
git submodule update --init --remote -- framework
npm ci
npm test

npm run build -- bedrock --minecraft 1.26.70
```

### 旧工具链核查记录

旧版通过 63 组迁移测试和 34 组框架相关测试。[逐条目核查表](../archive/dec-migration/verification.csv) 记录了 651 个物品和 164 个方块的历史结果。当前 `npm test` 不刷新此表。

| 范围 | 离线核查内容 |
| --- | --- |
| 物品 | 基础属性、各类冷却、投掷物、燃料、闪光和堆肥。按原包门槛两侧的输入运行回调，45 个单一魔力门槛额外对照消耗和射弹。核对 92 个条目的基础磨损，逐一组合九把镰刀的两次独立命中判定 |
| 食物与放置 | 80 种食物逐项测试效果、权重区间和容器。55 种放置物覆盖原包允许的基底、受限基底和上方占位 |
| 方块 | 遍历 437 组状态组合，含无状态方块各一组。使用原包材料、空手及随机值上下界模拟交互与刻回调。另核对九座召唤台、三种板条箱、九种单层作物的生长概率边界和玉米上下株 |
| 实体 | 核对血量、伤害、移速、射弹参数及自然生成权重。核对远程连射、阶段计时、召唤序列、死亡后继实体和射弹命中回调。额外模拟火枪概率、雪阵和药水云 |
| 产物 | 六端解包检查。原生包对比实体、结构和生成文件。Java 端检查结构池、处理器、群系和模板引用。网易另用模拟 ModSDK 执行打包后的部分玩法 |

[Fabric 加载检查](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/CheckFabric.java) 在独立目录通过 Knot 加载 dist 里的 JAR，只重映射检查程序。读取实际注册表和数据包，[逐项预期值](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/fabric-values.mjs) 直接取自基岩源文件。按 ID 比较 651 个物品的堆叠和有效耐久、80 种食物的营养与进食时长、93 件武器的伤害加成、211 件穿戴物的槽位与防御、164 个方块的状态数量和硬度及抗爆值。再核对 197 种非射弹实体的属性注册和 100 种射弹（含变体）的类型。检查 535 条配方的原料与产物上限，核对 1,766 张掉落表的注册数。用游戏原生读取器检查 179 个结构模板的所有调色板条目，并执行 Fabric API 的群系修改和原版地物排序。最终在群系中检查 59 个地物和 63 种自定义生物。该程序不启动服务器，不创建存档，不执行客户端渲染、区块生成或战斗。Fabric 日志中的 `No data fixer registered` 表示自定义实体没有旧存档数据升级器。不可据此承诺旧存档兼容。

旧版世界生成检查用原版读取器加载了 179 个 NBT 和 274 个生成 JSON，未实际生成区块。

## 维护位置

从 [main.mts](./src/main.mts) 进入游戏逻辑。[content.mts](./src/content.mts) 按顺序加载掉落表、实体、方块、物品和配方。新增声明时，在对应目录的 `index.mts` 中导出或导入文件。掉落表引用稍后注册的物品时，使用延迟读取的 `drops` 或 `pools`。

| 要修改的内容 | 入口 |
|---|---|
| 生物与 Boss | [实体分类](./src/entities/index.mts)、[共用 AI 行为](./src/entities/behaviors.mts)、[生命周期](./src/entities/lifecycle.mts)、[技能](./src/entities/skills.mts)、[召唤](./src/entities/summons.mts) |
| 夜间事件 | [事件选择和调度](./src/events/night.mts)、[波次与装备](./src/events/night-waves.mts) |
| 武器与战斗 | [近战](./src/combat/melee.mts)、[射击](./src/combat/ranged.mts)、[命中](./src/combat/impacts.mts) |
| 任务与剧情 | [任务及奖励引用](./src/quests/orders.mts)、[卷轴提交](./src/quests/scroll.mts)、[故事](./src/quests/story.mts) |
| 旧版资源与导入记录 | [迁移归档](../archive/dec-migration/) |

- [掉落表](./src/loot/) 按用途拆分。独立掉落用 `drops`，互斥抽取用 `pools`。方块掉落自身用 `dropsSelf`，实体装备直接引用已注册的表。114 个任务保留原有奖励，未使用的空占位表已移除。
- [配方](./src/recipes/) 按合成方式拆分。材料和产物直接引用已注册的物品或方块。
- [植物](./src/blocks/plants.mts) 共享外观。`support` 描述基底和上下株关系。`preferredTool` 标明适用工具，特殊挖掘速度在工具的 `effectiveAgainst` 中配置。
- 声音使用统一 ID，例如 `minecraft:block.anvil.land`。框架后端负责原生名称映射。

[逐条目索引 catalog.csv](../archive/dec-migration/catalog.csv) 可用 Excel 打开，包含全部 1,127 个源条目。按 ID 或中文名筛选即可找到基础值、原事件、记录中的声明文件行号和需要复查的内容。空白备注表示导入器没有标出该行的特定问题，仍需在游戏内核对。

### 物品、方块与创造栏

[创造栏](./src/creative.mts) 定义八个标签页。物品沿用原包的 49 个分组，方块再分为六组。作物内部方块通过种子或花卉放置。网易将只有一个成员的组直接显示在标签页上。

| 标签页 | 维护目录 | 示例 |
| --- | --- | --- |
| 近战 | [melee](./src/items/melee) | [绝对零度](./src/items/melee/katanas.mts)、[匿潜刃与暗影之风](./src/items/melee/sword.mts) |
| 远程 | [ranged](./src/items/ranged) | [火器与弹弓](./src/items/ranged/flintlocks.mts) |
| 魔法 | [magic](./src/items/magic) | [图腾](./src/items/magic/totems.mts)、[破坏法杖](./src/items/magic/destroy-staffs.mts)、[生命蛋](./src/items/magic/heart-eggs.mts) |
| 护甲 | [armor](./src/items/armor) | [头盔](./src/items/armor/helmet.mts) |
| 时装 | [fashion](./src/items/fashion) | [面具](./src/items/fashion/masks.mts) |
| 食物与种植 | [food](./src/items/food) | [种子](./src/items/food/seed.mts)、[作物](./src/items/food/crop.mts) |
| 工具与材料 | [supplies](./src/items/supplies) | [夜间事件物品](./src/items/supplies/night-event-items.mts)、[战斧](./src/items/supplies/axe.mts) |
| 方块 | [blocks](./src/blocks) | [种植与收获](./src/blocks/crops.mts)、[召唤台](./src/blocks/summoners.mts)、[机关](./src/blocks/devices.mts) |

修改物品时先按 ID 查找 `defineItem`，直接调整属性或对应方法。例子见 [绝对零度](./src/items/melee/katanas.mts)。主动技能在 `onUse` 中校验魔力、挥砍、扣费和发射冰弹，普攻概率和范围在 `onHitEntity` 中。蓄力完成使用 `onUseComplete`。新增文件要在 [物品入口](./src/items/index.mts) 或 [方块入口](./src/blocks/index.mts) 中静态导入。时间单位为游戏刻，每秒 20 刻。破旧的亚特兰蒂斯没有原生耐久组件，使用工具定义的 `unbreakable` 禁用材料赋予的磨损。Java 内部仍有铁剑的材料上限，玩家持有时没有耐久条。

- [主入口](./src/main.mts) 绑定事件和周期任务。[玩家更新](./src/player/tick.mts) 负责每刻检查，[玩家属性](./src/player/stats.mts) 管理魔力与连击，[物品使用](./src/items/use.mts) 处理消耗和放置。
- [任务数据](./src/quests/orders.mts) 从原包脚本提取 114 条任务。蓝魔法卷轴首次使用显示当前任务，再次使用翻页，潜行使用提交。提交时会一次性检查并扣除材料和当前卷轴，使用原生掉落表发奖。猎人之书的坐标在世界内共享。网易版猎人之书使用独立 Python 回调，蓝魔法卷轴使用共享任务表，网易实现已在模拟宿主逐项检查。
- 任务 030 交 2 个 `dec:echo_shard`（影击碎片）。旧任务脚本和中文文本保留了 ID 与名称，未找到原物品定义、贴图和获得途径。本次新画图标，新增用 1 个原版回响碎片合成 1 个影击碎片的配方。原监守者掉落保持不变。
- 任务 078 交 15 份 `dec:artificial_meat`（人造肉）。在工作台用充能条将 AMC-OFF 变为 AMC-ON，从上到下放生牛肉或人造肉、AMC-ON、含水纸，得到 3 份人造肉并返还 AMC-OFF。制造机是[可合成的物品](./src/items/food/artificial-meat.mts)。
- 原任务编号 074 重复且缺少 076，按原顺序和中文说明补齐编号。任务 051 纠正奇异椒 ID，任务 083 和 103 的消耗物品按实际检测条件修正。部分原包文字与脚本的数量或经验值不同，界面显示脚本的实际值。
- [近战](./src/combat/melee.mts) 处理短剑判定盒、范围伤害和刺剑突进。[ranged.mts](./src/combat/ranged.mts) 处理弹道，枪械自身定义列出每组射速、散布和数量。[terrain.mts](./src/blocks/terrain.mts) 共用破坏与土墙的坐标计算。
- [游戏声明与逻辑](./src)、[世界生成规则](./src/worldgen) 和[结构模板](./assets/structures) 在项目内维护。旧版 [Java 语言与群系映射](../archive/dec-migration/java.json) 已归档。[条目索引](../archive/dec-migration/catalog.csv) 和 [复核清单](../archive/dec-migration/migration.json) 记录导入时的状态。
- [实体声明](./src/entities) 按 Boss、波次、生物、功能实体和射弹拆分。[射弹命中](./src/combat/impacts.mts) 直接编写 21 种命中效果，六种雪阵仅导入相对坐标。基岩实体继续使用原生命中逻辑，禁用重复的脚本命中通知。[故事数据](./src/quests/story.json) 保留原页码和奖励，由 [故事奖励](./src/quests/story.mts) 发放。
- 掠夺者之王按阶段召唤增援和直线尖牙。捕食者先振翅拉高，标出俯冲落点再沿锁定的方向突进，玩家可横移躲开。树叶傀儡补入出生保护、近战和咆哮阶段，咆哮的范围、伤害、击退和怪物豁免按原包提取。Java 物理与动画的细节仍需实机核对。
- [Boss 结界](./src/entities/boss-barrier.mts) 使用框架实体加载、死亡和玩家事件，管理参战者边界、旁观者模式、阶段接替和玩家死亡。离开边界两秒后返回，结界结束时恢复旁观者原游戏模式。实体丢失两秒后清理结界，玩家下次上线也会清理残留状态。该实现尚未包含原包的结界爆炸保护、音乐和雾效，且需要多人和区块卸载实机验证。网易版尚未接入该共享代码。
- [核弹](./src/entities/nuke.mts) 由实体定义的加载回调启动，坐标来自原包的 [数据表](./src/entities/nuke.json)。加载 260 游戏刻后开始清除，作业在实体爆炸后继续。每刻最多处理 128 个坐标，因而完成耗时与原脚本不同。未加载区块和超出世界高度的位置沿用忽略错误的处理。网易版在 Python 回调中使用相同坐标和时序，尚需确认目标旧版客户端的实体事件和方块接口，网易版粒子表现未还原。
- 旧版平台适配曾负责打包。国际基岩版及 LeviLamina 使用框架编译的脚本与创造栏，保留原生模型和基础组件。旧网易后端使用 [Python 回调](../archive/dec-migration/legacy/netease/skills.py)。打包时不再附带原物品函数和故事函数。旧版世界与实体命令由[原生命令声明](../archive/dec-migration/legacy/bedrock/commands.mjs)输出。
- 旧版方块掉落逻辑 为 Java 编写三种板条箱和十种作物的状态条件。鱼腥草第二阶段继承原包的经验花掉落表，第三阶段才掉鱼腥草。[掉落转换](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/java-loot.mjs) 补入药水、抢夺、预损耗、附魔与藏宝图等原生扩展，另转换 53 个嵌套掉落池及 14 个装备等级池。等级池的起始范围和加级概率换算为整数权重，包含越界的空结果。Java 暂用默认概率处理嵌套池中的难度条件，随机装备附魔等级按原版规则近似。五个引用原版实体掉落的生物在 Java 端使用对应原版表。普通、喷溅和滞留衰变药水使用凋零 II（基础时长 40 秒），实际持续时间由 Java 的投掷与药水云规则调整。

### 世界生成

当前模板统一存放于 [assets/structures](./assets/structures)。旧版[生成报告](../archive/dec-migration/worldgen-report.json)列出每个模板的尺寸、已写入的格子、实体数、调色板和拼图连接。以下为旧版转换记录。

- [structures.py](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/structures.py) 按小端坐标顺序读入基岩模板，写出 Java 1.21.1 大端压缩 NBT。179 个模板含 9 个纯实体模板，共 1,647,184 个方块记录、383 个拼图连接、757 处掉落表引用和 199 个刷怪笼。其中 193 个刷怪笼具有明确实体 ID。永冬城塔底的 tower_buttom 在目标池没有同名端口，Java 转换时改接主塔实际的 tower。
- [worldgen.mjs](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/worldgen.mjs) 转换 35 套拼图、54 个原始模板池和 8 个处理器列表。67 条地物规则中，59 条生成矿脉或单方块类地物，8 条建筑类规则各自使用零深度拼图。产物最终含 43 个结构、43 个结构集、62 个模板池、59 个配置地物和 59 个放置地物。
- [biomes.mjs](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/biomes.mjs) 对群系标签的交集、并集和否定逐层求值。[spawns.mjs](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/spawns.mjs) 从 53 份规则中拆出 69 组模组生物生成条件，覆盖 63 种实体。保留末影人等原版候选项所占的权重，由 Java 原版负责这些生物自身的自然生成。
- 旧版平台适配 将数据放入三个 Java 包。Fabric 通过 BiomeModifications 注册，Forge 和 NeoForge 使用各自的 biome_modifier。网易 1.19.50 使用首节模板的加权地物，保留群系和平均区块频率，无法在该端完成新版拼图拼接。

## 数据范围和已知差异

源包包含 651 个物品、164 个方块、197 个非射弹实体、96 个射弹及 19 个原版实体改写。风暴能量的默认组按射弹归类，另外生成四个内部变体。Java 远程 AI 使用原版箭、大小火球、雪球与引燃 TNT，另有自定义射弹。导入 1,463 个 JSON 掉落表，454 个原配方文件中有 450 个转换成 533 条共享配方。四个酿造配方保留在基岩包，并已接入 Java 酿造台。

- **Java 内容差异**。原版 1.21.1 没有新版铜粒、铜剑和铜甲。[copper.mjs](https://github.com/DEC-Development/POW-Rimeweave/blob/4187252/dec/tools/copper.mjs) 补了六个兼容物品和两条铜粒互转配方，使用近似数值与 Dec 贴图改色图标。54 种植株或作物改用原生交叉面或作物模型。原包缺失的 flesh_block 纹理暂用 rotten_flesh_block，monitor_activated 的 0.3 亮度换算为 5。
- **实体**。共享声明包含 823 个基础 AI 目标。Java 为 19 种实体抽取出生属性，为 29 种实体补充近战效果，另有 12 种俯冲攻击、4 种接近目标点火和 12 种加权召唤。六类夜间波次按原包 55 个加权分支生成，Java 落点使用已加载区块的高度图。深海牢笼、冰霜恶魂和深渊之主的三个形态接入定时阶段。已核对原包 14 条实体转换的目标。七个致命伤阶段转换和七个普通死亡后继已接入。灵魂烈焰人、灵魂骷髅、灵魂僵尸按保留原死亡结算并生成 20 秒灵魂处理。仅烈焰人来源有专属掉落与 12 点经验，击杀归属使用 Java 原版玩家及驯服狼判定。计时在实体重载时会重新开始。睡着的冰冻之心受击唤醒，转换后的个体白天消失。原包两个头部实体的死亡召唤引用了缺失的 dec:ash_monster，Java 未生成该召唤。Boss 的免疫条件、增援、咆哮、传送、随机分支、驯服、带电状态和原版实体改写仍不完整。射击间隔小于一刻时取一刻，TNT 使用引燃后的抛物线。部分出生分支共用最高权重分支的行为。绯红史莱姆缺少明确出生尺寸，暂用中型。旧构建的高血量技术实体受 Java 原生属性上限影响。现有框架已支持超出原生上限的自定义实体生命值。
- **生成差异**。Java 按附近 32 格同类数量近似密度限制，群系标签和原版生物相对权重仍有偏差。原包四个无高度图投影的下界结构用负高度，按相对 128 格顶部换算。洞穴地物的最小覆土厚度及局部地形约束无法全部用原生拼图表达。五种多面地物按地面植株处理，向下搜索最多 32 格，暂未复现二次蔓延。旗帜图案、部分红石和方块实体数据、村民职业及交易信息没有完整还原。
- **技能与表现**。国际基岩版已切换到共享回调，旧脚本中尚未移植的世界行为不会自动保留。夜间波次已经接入，雾效、镜头震动、特殊实体事件和部分装备被动仍需复核。灰烬与冰冻牢笼使用原版减益近似原计分状态。玩家动作使用人形骨骼关键帧，缺少粒子时继续结算技能。部分射弹在源包依赖粒子显示，Java 上可能不可见。射弹着火时间未给明细时按 100 刻处理。药水云使用逐目标计时近似，深渊云的缓慢持续时间取 480 刻。部分失效的模型保留了贴图或基础形状。漂流瓶和未知之书按原页码发放奖励，故事中预损耗的弓与打火石按完整耐久发放。
- **经济与成长**。Java 已接入原包材料修理比例，并在 Fabric 实际注册表中核对 4,061 组物品与修理材料。铁砧结算和不同等级耐久附魔的磨损曲线仍需游戏内验证。随机装备附魔、难度条件和部分复杂经验公式尚未等价。原包仍有找不到的掉落表和子表。类别冷却会同步同类物品，仍需验证在切换维度和多人环境下的表现。共享脚本中的魔力使用玩家持久化数据，未导入旧存档计分板。原生包中的脚本和数据格式也需核对目标游戏版本。
- **网易版**。旧版方块适配 保留原生交互、状态、随机刻和掉落，使用 properties 与 block_property。旧版客户端对这些组件的支持仍需确认。藤架跨格传播、肉块选择方向和部分材质变换与共享端有差异。Python 侧已接入切换主手清连击和戒指被动，73 件物品按共享饰品表由服务端计时，客户端原生冷却遮罩可能不显示，实际操作反馈仍待验证。食物饱和度按旧版支持的档位取最近值，工具使用原生磨损和修理规则。Python 回调保留部分原指令，命令版本、蓄力释放事件、雨天、多人弹道及部分新版原生资源仍需适配。

[migration.json](../archive/dec-migration/migration.json) 记录源路径和转换时识别的待复核项，同一文件可能有多条。这个清单没有覆盖所有运行时差异。

## 游戏内验收建议

1. 新建测试世界查看内容日志，检查脚本是否加载。给予 `dec:absolute_zero`，以 20 魔力施放，应剩 1 点魔力、扣 1 点耐久、发射 5 枚。19 魔力时不应触发这段技能。
2. 同时携带两类弹药测试投石器，按背包顺序选择弹药。用 `dec:storm_giant_sword` 检查四枚风暴能量的速度差。
3. 在耕地种植奇异辣椒，成熟采收后核对第五阶段。森林召唤台先用自然精华，再用铁钥匙，确认生成树叶傀儡并复位。检查地雷爆炸、天气召唤台和书架朝向。
4. 在 Java 新世界使用 `/locate structure dec:everlasting_winter_city` 查找永冬城，在实际拼接处检查塔底连接、宝箱和刷怪笼。切换海洋、下界与末地检查各自的生成条件。
5. 分别检查自然刷怪、Boss 切阶段、多人归属、切换维度和存档重载后的状态。测试记录应包含平台、物品或实体 ID、操作、预期结果与实测结果。

