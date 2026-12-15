# kubejs/data 覆盖说明

- `c/tags/item/foods/raw_meat/bacon.json` 使用 `"replace": true` 是有意的：
  `farmers-delight-tfc 1.0.8` 原标签引用旧物品 ID `farmersdelight:raw_bacon`（FD 1.3.4 已改为
  `farmersdelight:bacon`），必须整体替换该标签以移除失效 ID。
  若以后有其它模组需要向 `c:foods/raw_meat/bacon` 追加条目，请把其物品 ID 合并进此文件的
  `values` 数组，而不是同时保留旧标签来源。
- `farmersdelight/recipe/pie_crust_with_pie_dough.json` 覆盖 `farmers-delight-tfc 1.0.8` 的旧版
  `"result": {"item": ...}` 配方格式，并改为 TFC 的 `advanced_shaped_crafting`（带 `copy_oldest_food`
  修饰器），避免 1.21.1 配方解析失败。
- `tfc_more_coal/recipe/mineral/bituminous_coal.json` 补上 IE 12.4.2 `mineral_mix` 必需的
  `biome_predicates` 字段，使烟煤矿脉正常加载。
- `c/tags/item/tools/sharp.json` 为 `#c:tools/sharp` 提供别名并指向 `#tfc:tools/sharp`；
  `farmers-delight-tfc` 的 `scavenging_ham_from_pig` 战利品条件使用 `#c:tools/sharp`，
  缺少该标签会产生注册警告且条件无法匹配。
