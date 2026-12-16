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

- 新一批模组兼容性覆盖（2026-12-16）：
  - `coralstfc/recipe/milling/{coral_block_yellow,dead_coral,dead_coral_block}.json`
    修正 Corals TFC 1.0.1 的旧版 Create 研磨产物字段（`item` → `id`），避免 Create 6 解析失败。
  - `cold_sweat/recipe/compat/create/waterskin_filling.json`
    将 Cold Sweat 2.4.5 的旧版 `fluid_stack` 字段改为 Create 6 的 `neoforge:single` 流体格式。
  - `dashpanels/recipe/navball.json`
    禁用引用未注册物品 `dashpanels:navball` 的切割配方（该物品仅在可选 Sable 兼容存在时注册）。
  - `tfc/loot_table/blocks/rock/magma/*.json`
    修正 TFC Cold Sweat 2.1.3 岩浆岩掉落表的嵌套战利品表字段（`name` → `value`），保留「岩浆岩掉落对应原岩」的行为。
  - `create_connected/loot_table/blocks/dye_depot_*_fan_dyeing_catalyst.json`
    为未安装可选模组 Dye Depot 的 16 个催化剂战利品表提供空表覆盖，消除数据包加载报错。


- 第三轮 Create 适配新增/补充的覆盖与标签（2026-12-16）：
  - `create/recipe/filling/honey_cookie.json` 使用 `neoforge:false` 禁用：`farmers-delight-tfc` 的旧版 Create 注液配方使用 Create 5 的 `fluid_stack` 字段，与 FD TFC 自带的蜂蜜曲奇配方重复且无法在 Create 6 解析；TFC 配方仍保留。
  - `farmersdelight/recipe/integration/create/filling/chocolate_pie.json`
    改为 Create 6 的 `neoforge:single` 流体输入（500 mB `create:chocolate`），替换原 `fluid_tag` 旧格式。
  - `farmersdelight/recipe/integration/create/mixing/pie_crust_from_mixing.json`
    改为 Create 6 可解析的 `create:mixing`：3 份 `#c:flours/wheat`（已补入 TFC 小麦粉）+ 250 mB 牛奶，替换 TFC ingredient/fluid_content 混入 Create 配方的写法。
  - `c/tags/item/barrels/wooden.json`
    追加 `#tfc:barrels`，使 `create_connected` 的筒仓/储液罐等使用 `c:barrels/wooden` 的配方可用 TFC 木桶。
  - 其余物品标签（`c:flours`、`c:flours/wheat`、`c:sands/colorless`、`c:sands/red`、`create:pulpifiable`、`create:pickywheels` 群系标签、CC 海龟升级数据）由 KubeJS/数据包生成，详见 `docs/audit/CREATE_RECIPE_AUDIT.md`。
