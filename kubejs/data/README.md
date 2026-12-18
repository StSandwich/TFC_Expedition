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
  - 其余物品标签（`c:flours`、`c:flours/wheat`、`c:sands/colorless`、`c:sands/red`、`create:pulpifiable`、`create:pickywheels` 群系标签）由 KubeJS/数据包生成，详见 `docs/audit/CREATE_RECIPE_AUDIT.md`。

- 第四轮 TFC 附属、Carry On 与自定义 IE 钢脚手架（2026-12-17）：
  - `tfce/tfc/support/steel_scaffolding.json`：参考 TFC:LTT，为 `immersiveengineering:steel_scaffolding_{standard,grate_top,wooden_top}` 定义 TFC 支撑数据（`support_up/down = 3`，`support_horizontal = 16`，水平覆盖 33×33 格，完整包含 32×32 区域）。
  - `tfc/tags/block/support_beams.json`：把上述三种 IE 钢脚手架追加到 TFC 支撑梁方块标签（`replace: false`），与 TFC/AFC/Beneath/FirmaLifeHardCore 的标签合并，作为支撑锚点使用。
  - `carryon/tags/entity_type/entity_whitelist.json`：Carry On 白名单实体标签；配合 `config/carryon-common.toml` 的 `useWhitelistEntities = true` / `useWhitelistBlocks = true` / `pickupPlayers = false`，仅允许搬运非敌对生物（含 TFC `#tfc:farm_animals`、`#tfc:wild_prey_animals`、`#tfc:water_ambient`、`#tfc:water_creatures`、`#tfc:pets`、`#tfc:pests` 及 Beneath 红鹿、Cold Sweat 变色龙、Firmalife 蜜蜂等），禁止所有方块、敌对生物、玩家与物品/矿车等非生物实体。
  - `tfc_items/recipe/heating/{brass,blue_steel}/nugget.json`：修正 TFC More Items 1.2.1 的配方笔误（`brass/nugget` 原料误写 `c:nuggets/blue_steel`；`blue_steel/nugget` 条件误查 `c:nuggets/black_steel`）。同时 `kubejs/server_scripts/tags/item.js` 把 TFC More Items 放入 `c:sheets/*` 的 IE/Create 标准板全部移除（保留 TFC 200 mB 薄板），防止用 100 mB 标准板冒充 200 mB TFC 薄板；并补 `c:gems/{opal,ruby,sapphire,topaz}` 指向 TFC 宝石。
  - `tfc_lumberjack/recipe/compat/immersiveengineering/sawmill/support/spruce.json`：修正 TFC Lumberjack 1.0.4 云杉配方中的 `spruca` 拼写错误。
  - `tfcsuperhammer/recipe/heating/wrought_iron_{superhammer,supershovel}_head.json`：禁用 TFC Alloy Extension 0.1.0 随包附带、但可选模组 TFC Super Hammer 未安装的两条配方。
  - `tfcthings/recipe/crafting/sling_ammo_fire.json`：把 TerraFirmaThings 2.0.1-beta 的非法标签 `#c:tools/igniter` 修正为 `c:tools/igniter`。
  - `tfcthings/recipe/{anvil,crafting}/crown/platinum_*.json` 与 `gold_{agate,beryl,garnet,jade,jasper,tourmaline}.json`：禁用依赖不存在的铂金属/宝石的无法完成配方（保留可用 TFC 宝石的 7 种金王冠配方）；`textile/curios/entities/textile_slots.json` 移除 TFC Textile 2.0.0-b3.2 引用但未注册的 `gloves` Curios 槽位，消除 Curios 报错。

- 审计 findings 修复与数据覆盖（2026-12-17）：
  - `tfc_items/recipe/heating/**`：覆盖 TFC More Items 1.2.1 的 67 条错误加热温度（bronze 930→950、silver 1540→961、aluminum 650→1740、constantan 750→1250、electrum 900→1000、lead 500→330、uranium 1250→1130）及 `zinc/nugget` 产量 5→10 mB；均从模组原文件复制并保留 `neoforge:conditions`。`wrought_iron` 加热产物保留 `tfc:metal/cast_iron`，与 TFC 原生 `heating/metal/*/wrought_iron`（1535°C → cast_iron）一致，不属于错误。
  - `create/tfc/food/{cake_base,cake_base_baked,chocolate_cake,honey_cake}.json` 与 `tfce/tags/item/disabled_createaddition_food.json`：`farmers-delight-tfc` 的 4 个食物定义引用未安装的 `createaddition:*` 物品，且 TFC `DataManager` 直接解析 `JsonOps`、不处理 `neoforge:conditions`；改为引用自定义空物品标签 `#tfce:disabled_createaddition_food`（无实际食物效果），保留原饥饿/衰减字段，消除 4 条 `DataManager` 解析 ERROR。
  - `kubejs/assets/tfc/patchouli_books/field_guide/...`（26 个文件）：Patchouli 指南覆盖，修复 7 条 `No recipe of type` ERROR 及 1 条相关 warning：
    - TFC-IE `chemicals.json`：`tfc:quern/{saltpeter,sulfur}` → `tfc:quern/powder/{saltpeter,sulfur}`。
    - TFC `food/{bread,dairy}.json`（10 种语言）：改为重定向到 Firmalife 的 `firmalife/bread` 与 `firmalife/cheese` 条目，替换被 Firmalife 禁用的旧 TFC 面包/凝乳/奶酪配方页；en_us/ru_ru 沿用 Firmalife 自带重定向文本，zh_cn 使用中文重定向。
    - `tfcthings/crowns.json`：移除已禁用铂王冠配方的 `anvil_recipe` 页与 `recipe2` 引用，保留可用金王冠说明。
    - `advancedtfctech/fleshing_machine.json`：指南引用 `anvil/fleshing_blades` → 实际配方 `crafting/fleshing_blades`。
    - `rnr/making_a_roof.json`：`rnr:crafting/roof_framing` → `rnr:crafting/roof_frame`。
  - 说明：KubeJS 服务端脚本新增 `kubejs/server_scripts/event/primitive_creatures_spawn.js`，通过 `EntityEvents.checkSpawn` 禁止 `primitive_creatures:*` 全部 16 种生物的自然/区块/巡逻/刷怪笼/增援等生成，保留 `STRUCTURE`、`COMMAND`、`SPAWN_EGG`、`BREEDING`、`CONVERSION`、`BUCKET` 供后续随 ruins 定向生成；**不放行 `MOB_SUMMONED`**：该模组的生成判定（D1~D7Procedure、W6665Procedure、Nahida1Procedure）会在判定过程中用 `EntityType.spawn(..., MOB_SUMMONED)` 额外生成同类生物（例如 Beast 的 D6Procedure），放行会让 checkSpawn 取消原生成后仍留下额外生物。`create/tfc_compat.js` 删除与 `tfcreate-compat 1.0.1` 的 6 条 `tfcreate:milling/*_milling` 完全重复的 `tfce:milling/*_flour`（只保留移除 `create:milling/wheat`）。

- Cold Sweat 2.4.5 成就条件覆盖（2026-12-17）：
  - `cold_sweat/advancement/{extreme_temps,desperate_measures,huddle_close}.json` 与 `cold_sweat/advancement/recipes/{thermometer,waterskin}.json`：Cold Sweat 2.4.5 的 `TriggerHelper$TempCondition.CODEC` 只接受扁平字段 `trait`/`below`/`above`，不再读取旧版 Gson 的 `range` 字段（`getTempValueOrRange()` 在该版本中是死代码）。原成就使用 `range`/`type` 导致 `extreme_temps` 与 `thermometer` 条件被解析成 `below=MAX_VALUE, above=-MAX_VALUE`（恒真），`waterskin`/`huddle_close` 则缺少必需的 `trait` 字段。改为扁平数值字段（可居住范围 0.0~1.6），`extreme_temps` 用 `requirements: [["too_cold","too_hot"]]` 表示 OR（内层数组为 OR、外层数组为 AND）；`thermometer` 将 `too_cold`/`too_hot`/`has_recipe` 放在同一内层数组保持原 OR 语义。

- 模组删减（2026-12-18）：
  - 移除 `cc-tweaked`、`cccbridge`（CC:C Bridge 硬依赖 CC:Tweaked）与 `tfc-volcanoes` 及其 KubeJS 配方适配、海龟升级数据、数据包配方和 FTB Quests 任务/语言键。
  - 原 `kubejs/server_scripts/recipes/computercraft.js` 中保留通用的玻璃板配方 `tfce:crafting/glass_pane`，迁移至 `kubejs/server_scripts/recipes/tfc/glass.js`。

- TFCE 本地兼容模组（2026-12-18）：
  - 新增本地 NeoForge 模组 `TFCE`（源码位于仓库同级 `../TFCE`），通过 `local-jars/tfce-local.jar` 与 `mods/tfce.pw.toml` 接入。
  - `data/tfce/tags/block/divination_rod/{tin,zinc,gold,silver}.json`：按矿种汇总 `#c:ores/<metal>/{poor,normal,rich}`。
  - Mixin `DivinationRodItemMixin` 允许 `occultism:divination_rod` 潜行右键调谐任意 TFC 锡/锌/金/银矿石；`ScannerMixin` 将同矿种标签内的全部品级与岩层视为有效扫描目标。
  - `SpiritFireHandler` 从 KubeJS 迁移灵火生成，并参照 Occultism `PlayerEventHandler#spiritFire`：手持 TFC 打火器右键/使用期间，仅检测目标放置格 `new AABB(placePos)` 内、匹配 `#occultism:start_spiritfire` 标签的掉落物；在可替换位置生成 `occultism:spirit_fire`、播放打火石音效并消耗掉落物。

- Occultism 阶段 2 接入（2026-12-18）：
  - `occultism/neoforge/biome_modifier/add_grove_underground.json`：覆写为在 `#tfce:tfc_overworld`（`tfce/tags/worldgen/biome/tfc_overworld.json`，含 TFC 4.2.16 全部 125 个群系）生成地下彼岸树林；`occultism/worldgen/placed_feature/ore_silver*.json` 清空 `placement`，避免与 TFC 自身银矿重复。
  - `kubejs/server_scripts/recipes/occultism/stage2.js`：替换依赖原版安山岩/闪长岩/橡树苗的灵火转化；新增 TFC 加热烤彼岸石/彼岸岩、群峦刀破坏神圣曼陀罗掉落恶魔之梦种子、黏土块灵火转化高岭土、群峦透镜版占卜棒配方。
  - `kubejs/server_scripts/event/occultism.js`：占卜棒对 TFC 原岩/原木/树叶的调谐（写入 `occultism:divination_linked_block` 组件）；灵火生成已迁移至 TFCE 模组的 `SpiritFireHandler`。
  - `kubejs/server_scripts/tags/occultism.js`：群峦刀并入 `occultism:tools/knife`，群峦动物并入 `c:cows/goats/sheep/pigs/horses/donkeys/mules` 以产出 tallow；种子加入 `occultism:start_spiritfire`；补齐 `c:dyes/*`、`c:leathers`、`c:feathers`、`minecraft:wool`。
  - `kubejs/assets/occultism/lang/*.json`：覆盖魔灵全典中与 TFC 实际流程不符的指引文本。
  - `config/ftbquests/quests/chapters/tfce_occultism_start.snbt`：新增“彼岸秘仪：灵火与初契”章节（10 个任务，含中英文文本）。
  - 恶魔之梦 TFC 作物（2026-12-18 追加）：
    - `kubejs/startup_scripts/registry/occultism_crop.js`：用 KubeJS TFC `tfc:crop` 构建器注册 `tfce:datura`（9 个生长阶段；仅 age 8 / growth 100% 显示成熟模型，其余阶段使用幼苗模型；`growthModifier 0.07`、`expiryModifier 16`、N/P/K 各 0.1）；自动生成 `tfce:datura_seeds`（可种植）与 `tfce:datura_dead` 枯死方块；另注册果实物品 `tfce:datura`（命名与 Occultism 对齐）。
    - `tfce/tfc/climate_range/datura.json`：宽气候范围（-50~60°C，0~100 湿度），几乎全群系可种。
    - `tfc:plant/sacred_datura` 战利品表覆盖（`tfc/loot_table/blocks/plant/sacred_datura.json`）：群峦利刃/剪刀破坏时直接掉落 2 个 `tfce:datura_seeds`，不再掉落神圣曼陀罗本身。
    - `growthModifier 0.07`：按 TFC 自然生长结算，约 2 天（48000 tick）成熟；无额外加速脚本。
    - `tags/occultism.js`：从 `c:seeds/datura`、`c:crops/datura`、`occultism:start_spiritfire` 移除原版 `occultism:datura_seeds` / `occultism:datura`，改为 `tfce:datura_seeds` / `tfce:datura`；新作物方块并入 `minecraft:crops`；JEI 隐藏原版两个物品（注册表级删除无法由 KubeJS 完成）。
    - `event/occultism.js`：`BlockEvents.drops` 在 `tfce:datura` 的 CropBlockEntity growth=100% 时额外掉落 2~4 个 `tfce:datura` 果实。

- 宇航学 / Sable 附属 / 动态光源兼容（2026-12-18）：
  - `rocketnautics/worldgen/{configured_feature,placed_feature}/vein/titanium.json` 与 `tfc/tags/worldgen/placed_feature/in_biome/veins.json`：将火箭宇航学钛矿接入 TFC 群系矿脉生成（钛矿替换辉长岩/玄武岩/闪长岩/花岗岩原岩，rarity 80，Y -60~30）。
  - `kubejs/cold_sweat/item/insulator/space_helmet.json`：`rocketnautics:space_helmet` 提供 Cold Sweat 隔热（cold 60 / heat 0）；`config/coldsweat/world.toml` 的 Dimensions 设定月球 -50°C、深空 -273°C。
  - `tags/item.js` 增加 `c:gunpowders`（`minecraft:gunpowder`）；`tags/fluid.js` 按 TFCR2 从 `rocketnautics:rocket_fuel` 移除 `minecraft:lava`，并加入 IE biodiesel / high_power_biodiesel。
  - 配方适配（2026-12-19，按 TFCR2）：`recipes/aerospace.js` 完成月壤 2×2 保底、月壤粉碎末地石粉、钛合金、IE 电弧炉钛锭/下界合金锭、干燥海带→AFC 橡胶条与橡胶条搅拌、火箭部件/航天头盔补配方及定向材料替换；`recipes/ender_purge.js` 完成 Photomancy 末影之眼→恶魂之泪、胶片→标准金板标签、蓝图桌 TFC 平滑岩/工作台；`recipes/sablefloaters.js` 参考 TFCR2 补回原版木桶配方；`recipes/aeronautics.js` 移除旧岩浆岩末地石粉路线。
