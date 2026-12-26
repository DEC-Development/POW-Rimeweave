# DEC 迁移归档

旧工具链留下的导入数据、转换结果与离线核查记录。当前项目的维护入口见 [DEC 项目说明](../../dec/README.md)。

- [条目索引](catalog.csv)、[核查表](verification.csv)、[复核清单](migration.json)和[转换报告](worldgen-report.json)记录迁移时的状态。表中的 `src/` 路径以 `dec/` 为基准。
- [Java 映射](java.json)、[旧世界生成数据](worldgen/)、[旧平台声明](legacy/)和[美术素材](art/)保留旧工具链的数据。基岩原生回归测试读取 `legacy/bedrock` 声明和 `art/geometry` 模型。
- [旧产物 SHA-256](checksums.sha256)和[旧结构 SHA-256](worldgen/bedrock/structures.sha256.json)作为历史记录保存。清单中的产物路径以旧 `dec/` 为基准，结构模板现位于 [dec/assets/structures](../../dec/assets/structures/)，内部相对路径保持一致。
