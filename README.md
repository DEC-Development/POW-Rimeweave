# POW-Rimeweave

[DecIsland 1.10.1](dec/README.md) 使用 [Rimeweave](framework/) 子模块。需要 Git 和 Node.js 22.18 以上版本。

```sh
git submodule update --init --remote -- framework
npm ci
npm run build -- bedrock --minecraft 1.26.70
```

`npm run build` 每次先从远端更新 `framework` 到 `main` 最新提交，需要联网。随后直接运行 `node framework/lib/cli.mts build --project dec`。Git 仍会记录子模块提交号，更新后 `git status` 可能显示 `framework` 有变化。框架依赖发生变化时请重新安装依赖。

`npm run check` 检查 DEC 类型。当前 RW 主线缺少部分 DEC 声明及运行时 API，类型检查会阻止出包。旧版自定义后端已移除，旧版的六端验收记录不能用于当前构建。
