ServerEvents.recipes(event => {
  const { sequenced_assembly, deploying, pressing } = event.recipes.create
  const { shaped } = event.recipes.kubejs

  // ============================================================
  // 1. TFC 金属板材自动化（参考 TFC:LTT / TFCR2）
  //    TFC 锭 x2 -> 部署 + 3 次压印 -> TFC 薄板
  //    TFC 薄板 x2 -> 部署 + 3 次压印 -> TFC 双层薄板
  //    与 TFC 砧上手工锻造等价，但可接入 Create 流水线。
  // ============================================================
  const SHEET_METALS = TFCE_SHEET_METALS

  SHEET_METALS.forEach(metal => {
    const ingot = `tfc:metal/ingot/${metal}`
    const sheet = `tfc:metal/sheet/${metal}`
    const doubleSheet = `tfc:metal/double_sheet/${metal}`

    sequenced_assembly(sheet, ingot, [
      deploying(ingot, [ingot, ingot]),
      pressing(ingot, ingot),
      pressing(ingot, ingot),
      pressing(ingot, ingot)
    ], ingot, 1).id(`tfce:sequenced_assembly/tfc_sheet/${metal}`)

    sequenced_assembly(doubleSheet, sheet, [
      deploying(sheet, [sheet, sheet]),
      pressing(sheet, sheet),
      pressing(sheet, sheet),
      pressing(sheet, sheet)
    ], sheet, 1).id(`tfce:sequenced_assembly/tfc_double_sheet/${metal}`)
  })

  // ============================================================
  // 2. 锻铁 / 钢的 Create 序列组装（参考 TFC:LTT）
  //     TFC 砧上的三连击改为辊压三连击，材料成本保持一致。
  // ============================================================
  // 生铁坯 -> 精炼铁坯 -> 锻铁锭
  sequenced_assembly('tfc:refined_iron_bloom', 'tfc:raw_iron_bloom', [
    pressing('tfc:raw_iron_bloom', 'tfc:raw_iron_bloom'),
    pressing('tfc:raw_iron_bloom', 'tfc:raw_iron_bloom'),
    pressing('tfc:raw_iron_bloom', 'tfc:raw_iron_bloom')
  ], 'tfc:raw_iron_bloom', 1).id('tfce:sequenced_assembly/refined_iron_bloom')

  sequenced_assembly('tfc:metal/ingot/wrought_iron', 'tfc:refined_iron_bloom', [
    pressing('tfc:refined_iron_bloom', 'tfc:refined_iron_bloom'),
    pressing('tfc:refined_iron_bloom', 'tfc:refined_iron_bloom'),
    pressing('tfc:refined_iron_bloom', 'tfc:refined_iron_bloom')
  ], 'tfc:refined_iron_bloom', 1).id('tfce:sequenced_assembly/wrought_iron_ingot')

  // 生铁锭 -> 高碳钢锭 -> 钢锭
  sequenced_assembly('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/pig_iron', [
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel'),
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel'),
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel')
  ], 'tfc:metal/ingot/high_carbon_steel', 1).id('tfce:sequenced_assembly/high_carbon_steel')

  sequenced_assembly('tfc:metal/ingot/steel', 'tfc:metal/ingot/high_carbon_steel', [
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel'),
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel'),
    pressing('tfc:metal/ingot/high_carbon_steel', 'tfc:metal/ingot/high_carbon_steel')
  ], 'tfc:metal/ingot/high_carbon_steel', 1).id('tfce:sequenced_assembly/steel_ingot')

  // ============================================================
  // 3. 精密构件：标准黄铜板 + Create 序列组装
  //    1 黄铜板（create:brass_sheet，1 锭）+ 小/大齿轮 + 铁粒 + 锌粒 + 压印 -> 1 精密构件
  // ============================================================
  sequenced_assembly('create:precision_mechanism', 'create:brass_sheet', [
    deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'create:cogwheel']),
    deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'create:large_cogwheel']),
    deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'minecraft:iron_nugget']),
    deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'create:zinc_nugget']),
    pressing('create:incomplete_precision_mechanism', 'create:incomplete_precision_mechanism')
  ], 'create:incomplete_precision_mechanism', 2)
    .id('tfce:sequenced_assembly/precision_mechanism')

  // ============================================================
  // 4. 机器门槛与 TFC 化物品
  // ============================================================
  // 机械压机：LTT 式门槛，需要 TFC 钢双击锭
  shaped('create:mechanical_press', [
    'S',
    'C',
    'I'
  ], {
    S: 'create:shaft',
    C: 'create:andesite_casing',
    I: 'tfc:metal/double_ingot/steel'
  }).id('tfce:crafting/mechanical_press')

  // 工程师护目镜：原版需要 c:glass_blocks（本包无原版玻璃标签），改用 TFC 透镜
  shaped('create:goggles', [
    ' S ',
    'GPG'
  ], {
    S: '#c:strings',
    G: 'tfc:lens',
    P: '#c:plates/gold'
  }).id('tfce:crafting/goggles')

  // 风帆：原版需要 minecraft:wool 标签（TFC 未提供），改用 FD 帆布 / TFC 羊毛布
  shaped('2x create:white_sail', [
    'aca',
    'cbc',
    'aca'
  ], {
    a: '#c:rods/wooden',
    b: 'farmersdelight:canvas',
    c: '#tfc:lumber'
  }).id('tfce:crafting/white_sail_from_canvas')

  shaped('4x create:white_sail', [
    'aca',
    'cbc',
    'aca'
  ], {
    a: '#c:rods/wooden',
    b: 'tfc:wool_cloth',
    c: '#tfc:lumber'
  }).id('tfce:crafting/white_sail_from_wool_cloth')

  // 蓝图桌 / 蓝图大炮：参考 TFCR2，改用 TFC 木料、平滑石、标准铁板（#c:plates/iron）与风箱
  shaped('create:schematic_table', [
    'WWW',
    ' S ',
    ' S '
  ], {
    W: '#tfc:lumber',
    S: '#c:stones/smooth'
  }).id('tfce:crafting/schematic_table')

  shaped('create:schematicannon', [
    ' W ',
    'LWL',
    'ABA'
  ], {
    W: '#c:plates/iron',
    L: '#tfc:lumber',
    A: 'create:andesite_casing',
    B: 'tfc:bellows'
  }).id('tfce:crafting/schematicannon')
})
