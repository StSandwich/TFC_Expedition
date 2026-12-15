ServerEvents.recipes(event => {
  const { shapeless } = event.recipes.kubejs

  // ============================================================
  // 金属原材料统一：
  //   - TFC 相关配方使用 200 mB TFC 薄板（tfc:metal/sheet/* / tfc_ie_addon:metal/sheet/*）
  //   - Create / IE 相关配方使用 100 mB 标准板（IE plate_<metal> / create:brass_sheet）
  //   - 标准板手动配方：TFC 薄板 + 剪线钳 -> 2 标准板（不保留 TFC 砧制板配方）
  //   - 标准板自动配方：Create 压印 1 锭 -> 1 标准板；IE 金属压机 1 锭 -> 1 板 / 2 导线保留
  // ============================================================

  // 1. 手动：TFC 薄板 + IE 剪线钳 -> 2 标准板
  TFCE_PLATE_METALS.forEach(([metal, ingotTag, plate, tfcSheet]) => {
    shapeless(`2x ${plate}`, [tfcSheet, 'immersiveengineering:wirecutter'])
      .damageIngredient({ item: 'immersiveengineering:wirecutter' }, 1)
      .id(`tfce:crafting/${metal}_plate_from_tfc_sheet`)
  })

  // 2. 自动：Create 压印 1 锭 -> 1 标准板
  //    Create 自带 compat pressing 已覆盖 8 种金属；
  //    缺失的铜/金/铁/黄铜用 tfce 命名空间补齐。
  const EXISTING_CREATE_PRESSING = new Set([
    'aluminum', 'constantan', 'electrum', 'lead', 'nickel', 'silver', 'steel', 'uranium'
  ])
  TFCE_PLATE_METALS.forEach(([metal, ingotTag, plate]) => {
    if (EXISTING_CREATE_PRESSING.has(metal)) return
    event.custom({
      type: 'create:pressing',
      ingredients: [{ tag: ingotTag }],
      results: [{ id: plate }]
    }).id(`tfce:pressing/${metal}_plate`)
  })

  // 3. TFC-IE 的砧制板配方已在 recipes/ie/remove.js 禁用；
  //    这里把 tfcreate 的 Create 配方中直接使用的 TFC 薄板输入替换为标准板。
  const TFC_CREATE_SHEET_MAP = [
    ['tfc:metal/sheet/wrought_iron', 'immersiveengineering:plate_iron'],
    ['tfc:metal/sheet/brass', 'create:brass_sheet'],
    ['tfc:metal/sheet/gold', 'immersiveengineering:plate_gold'],
    ['tfc:metal/sheet/copper', 'immersiveengineering:plate_copper']
  ]
  TFC_CREATE_SHEET_MAP.forEach(([oldSheet, plate]) => {
    event.replaceInput({ id: /^tfcreate:/ }, oldSheet, plate)
  })
})
