ServerEvents.recipes(event => {
  // ============================================================
  // Create 核心与 Create: Connected 的群峦适配（第二轮）
  //   - 原版桶/原版金属板/原版材料替换为 TFC 对应物
  //   - 参考 TFCR2 的已验证做法，但按本包金属统一口径实现：
  //     标准板 100 mB = IE plate_<metal> / create:brass_sheet
  // ============================================================
  const swap = (filter, from, to) => event.replaceInput(filter, from, to)

  // 1. 食材与流体容器
  // 原版水桶/牛奶桶在 TFC 不可得；改用 TFC 的 fluid_content 食材（匹配木桶/陶壶等流体容器）
  event.remove({ id: 'create:crafting/appliances/dough' })
  const water100 = { type: 'tfc:fluid_content', fluid: { amount: 100, fluid: 'minecraft:water' } }
  event.custom({
    type: 'tfc:advanced_shapeless_crafting',
    ingredients: [{ tag: 'c:flours/wheat' }, water100],
    primary_ingredient: water100,
    result: { count: 1, id: 'create:dough' }
  }).id('kubejs:crafting/create_dough')

  event.remove({ id: 'create:crafting/curiosities/cake' })
  event.custom({
    type: 'minecraft:crafting_shaped',
    category: 'misc',
    key: {
      E: { tag: 'c:eggs' },
      M: { type: 'tfc:fluid_content', fluid: { amount: 1000, tag: 'firmalife:milks' } },
      P: { tag: 'c:foods/dough' },
      S: { item: 'minecraft:sugar' }
    },
    pattern: [' M ', 'SES', ' P '],
    result: { count: 1, id: 'minecraft:cake' }
  }).id('kubejs:crafting/create_cake')

  // 2. TFC 作物通过 Create 石磨/粉碎轮加工面粉（替代原版小麦）
  event.remove({ id: 'create:milling/wheat' })
  ;[
    ['barley', '大麦'],
    ['maize', '玉米'],
    ['oat', '燕麦'],
    ['rice', '水稻'],
    ['rye', '黑麦'],
    ['wheat', '小麦']
  ].forEach(([grain]) => {
    event.custom({
      type: 'create:milling',
      ingredients: [{ item: `tfc:food/${grain}_grain` }],
      processing_time: 150,
      results: [{ id: `tfc:food/${grain}_flour` }]
    }).id(`tfce:milling/${grain}_flour`)
  })

  // 3. 原版甘蔗在 TFC 世界不可得（TFC Canes 是手杖，不是甘蔗）
  ;[
    'create:milling/sugar_cane',
    'create:pressing/sugar_cane'
  ].forEach(id => event.remove({ id }))

  // 4. 原版世界生成/矿物捷径在 TFC 世界无意义或不可得，清理掉避免 JEI 出现死配方
  ;[
    'create:milling/andesite',
    'create:milling/cobblestone',
    'create:milling/granite',
    'create:milling/gravel',
    'create:milling/sandstone',
    'create:milling/terracotta',
    'create:compacting/andesite_from_flint',
    'create:compacting/diorite_from_flint',
    'create:compacting/granite_from_flint',
    'create:splashing/sand',
    'create:splashing/red_sand',
    'create:splashing/gravel',
    'create:splashing/soul_sand',
    'create:haunting/soul_sand',
    'create:crushing/leather_horse_armor',
    'create:crushing/iron_horse_armor',
    'create:crushing/golden_horse_armor',
    'create:crushing/diamond_horse_armor',
    'create:crushing/gravel',
    'create:crushing/wool',
    'create:milling/wool'
  ].forEach(id => event.remove({ id }))
  event.remove({ id: /^create:haunting\/infested_/ })
  event.remove({ id: /^create:crushing\/(deepslate_)?(coal|copper|diamond|emerald|gold|iron|lapis|redstone|zinc)_ore$/ })
  event.remove({ id: /^create:crushing\/raw_(iron|copper|gold|zinc)(_block)?$/ })
  event.remove({ id: /^create:crushing\/(nether_gold_ore|nether_quartz_ore)$/ })

  // ============================================================
  // Create: Connected
  //   - 本包标准板：IE plate_iron/plate_copper/plate_gold、黄铜板 create:brass_sheet
  //   - Create 的 zinc_ingot/brass_ingot/iron_sheet/copper_sheet/golden_sheet 不在产线内
  // ============================================================
  swap({ mod: 'create_connected' }, 'create:brass_ingot', '#c:ingots/brass')
  swap({ mod: 'create_connected' }, 'create:zinc_ingot', '#c:ingots/zinc')
  swap({ mod: 'create_connected' }, 'create:iron_sheet', '#c:plates/iron')
  swap({ mod: 'create_connected' }, 'create:copper_sheet', '#c:plates/copper')
  swap({ mod: 'create_connected' }, 'create:golden_sheet', '#c:plates/gold')
  swap({ mod: 'create_connected' }, 'minecraft:iron_bars', 'tfc:metal/bars/wrought_iron')

  // 原版流体桶不可得：删除“空催化剂 + 桶”的物品应用配方，保留注液器/工作盆的流体灌装路线
  ;[
    'create_connected:item_application/blasting_catalyst_from_empty',
    'create_connected:item_application/splashing_catalyst_from_empty',
    'create_connected:item_application/freezing_catalyst_from_empty',
    'create_connected:item_application/chocolate_coating_catalyst_from_empty',
    'create_connected:item_application/honey_coating_catalyst_from_empty'
  ].forEach(id => event.remove({ id }))

  // 控制芯片：以标准金板为基底，产物/废料改为 TFC 可得的金板/铁板/石英碎片
  event.remove({ id: 'create_connected:sequenced_assembly/control_chip' })
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { tag: 'c:plates/gold' },
    loops: 3,
    results: [
      { chance: 120.0, id: 'create_connected:control_chip' },
      { chance: 8.0, id: 'minecraft:redstone' },
      { chance: 8.0, id: 'create:electron_tube' },
      { chance: 5.0, id: 'immersiveengineering:plate_gold' },
      { chance: 3.0, id: 'minecraft:gold_nugget' },
      { chance: 2.0, id: 'immersiveengineering:plate_iron' },
      { chance: 2.0, id: 'create:crushed_raw_gold' },
      { id: 'tfc_ie_addon:mineral/quartz_shard' },
      { id: 'minecraft:compass' }
    ],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create_connected:incomplete_control_chip' },
          { item: 'create:electron_tube' }
        ],
        results: [{ id: 'create_connected:incomplete_control_chip' }]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'create_connected:incomplete_control_chip' },
          { item: 'minecraft:redstone' }
        ],
        results: [{ id: 'create_connected:incomplete_control_chip' }]
      },
      {
        type: 'create:pressing',
        ingredients: [{ item: 'create_connected:incomplete_control_chip' }],
        results: [{ id: 'create_connected:incomplete_control_chip' }]
      }
    ],
    transitional_item: { id: 'create_connected:incomplete_control_chip' }
  }).id('create_connected:sequenced_assembly/control_chip')

  // 5. Create 食物配方的群峦食材适配
  //    - 可可豆用 Firmalife 的 TFC 可可豆
  //    - 面包/苹果/浆果改用 c:foods 标签（含 TFC 产物）
  //    - 原版 Create 蜂蜜曲奇注液配方与 FarmersDelight_TFC 的 TFC 配方重复且含旧版 fluid_stack 字段，
  //      已在 kubejs/data/create/recipe/filling/honey_cookie.json 禁用
  event.replaceInput({ id: 'create:mixing/chocolate' }, 'minecraft:cocoa_beans', 'firmalife:food/cocoa_beans')
  event.replaceInput({ id: 'create:filling/sweet_roll' }, 'minecraft:bread', '#c:foods/bread')
  event.replaceInput({ id: 'create:filling/honeyed_apple' }, 'minecraft:apple', '#c:foods/fruit/apple')
  event.replaceInput({ id: 'create:filling/chocolate_glazed_berries' }, 'minecraft:sweet_berries', '#c:foods/fruit/berries')
  // Create 核心里直接使用原版铁栏杆的配方（item_drain 已由 tfcreate 替换，这里兜底所有仍加载的配方）
  swap({ mod: 'create' }, 'minecraft:iron_bars', 'tfc:metal/bars/wrought_iron')
})
