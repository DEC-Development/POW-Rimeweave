# POW-Rimeweave

[DecIsland 1.10.1](dec/README.md) 使用 [Rimeweave](framework/) 子模块。需要 Git 和 Node.js 22.18 以上版本。

## 迁移进度

DecIsland 1.10.1 已通过 Rimeweave 构建出五个目标的安装包。当前处于玩法还原和跨平台验证阶段，尚未完成游戏内验收。

| 平台 | 当前结果 |
| --- | --- |
| Bedrock 1.26.70 | 已出包。解包核对了 53 份自然生成规则、179 个结构模板、135 个粒子和 6 种事件雾效 |
| Fabric 1.21.1 | 已出包。Java 世界生成已接入，实际模板转换测试覆盖红石、容器、刷怪笼和村民交易 |
| LeviLamina | 已出包。服务端与配套包联机行为待验证 |
| Forge、NeoForge 1.21.1 | 均已出包。`afterBreak` 在服务器刻末确认事件未取消且方块类型变化后触发，同种方块即时替换可能漏判 |
| 网易版 | 已补充方块和物品组件，当前项目需要的 TypeScript 运行时尚未支持 |

已接入永冬恶魂的八套阵列、幻影僵尸和骷髅骑士自主寻骑、逐玩家 Java 雾效、有限循环粒子、蝠翼穿戴动画与铁弓拉弦贴图。暴雪沿用项目已有的限时攻击，原脚本缺失。Java 蝠翼使用贴图平面，视觉效果待实机核对。

[归档清单](archive/dec-migration/catalog.csv) 中的 651 个物品、164 个方块、197 个实体、96 个投射物均有对应声明。另有 4 个投射物变体。注册覆盖之外，仍需验证 Boss 阶段切换、多人结界、存档升级和不同平台的视觉效果。部分缺失的历史实体和奖励没有可靠定义，暂未补造。

玩法由 [DEC 源码](dec/src/) 维护，[世界生成](dec/src/worldgen/) 和 [自然生成](dec/src/entities/spawning.mts) 使用通用声明。框架负责转换平台资源。旧工具链资料与回归夹具保存在 [迁移归档](archive/dec-migration/)。

## 构建与检查

```sh
git submodule update --init --remote -- framework
npm ci
npm run build -- bedrock --minecraft 1.26.70
```

`npm run build` 每次先从远端更新 `framework` 到 `main` 最新提交，需要联网。随后直接运行 `node framework/lib/cli.mts build --project dec`。Git 仍会记录子模块提交号，更新后 `git status` 可能显示 `framework` 有变化。框架依赖发生变化时请重新安装依赖。

`npm test` 运行类型检查和 [DEC 资源测试](dec/test/)。`npm run check` 单独检查 DEC 类型。本轮通过了 8 项项目测试和 31 项框架专项测试。
