ServerEvents.recipes(event => {
  // ============================================================
  // 沉浸工程入口门控：被 tfce 配方替代的 IE 原配方
  // 对应新配方见 recipes/ie/entry.js。
  // ============================================================
  const gatedIds = [
    'immersiveengineering:crafting/hammer',
    'immersiveengineering:crafting/cokebrick',
    'immersiveengineering:crafting/component_iron',
    'immersiveengineering:blueprint/component_iron',
    'immersiveengineering:crafting/component_steel',
    'immersiveengineering:blueprint/component_steel',
    'immersiveengineering:crafting/coil_lv',
    'immersiveengineering:crafting/light_engineering',
    'immersiveengineering:crafting/heavy_engineering',
    'immersiveengineering:crafting/dynamo'
  ]

  // ============================================================
  // 暂时禁用 IE 高炉线：
  //   TFC-IE Crossover 已禁用 blastbrick / blastbrick_reinforced 的合成，
  //   这里继续禁用剩余高炉砖台阶、预热器与高炉炼钢/燃料配方；
  //   炼钢继续走 TFC 高炉与锻铁炉路线。
  // ============================================================
  const blastFurnaceIds = [
    'immersiveengineering:crafting/blastbrick_from_slab',
    'immersiveengineering:crafting/blastbrick_to_slab',
    'immersiveengineering:crafting/blastbrick_reinforced_from_slab',
    'immersiveengineering:crafting/blastbrick_reinforced_to_slab',
    'immersiveengineering:crafting/blastfurnace_preheater',
    'immersiveengineering:blastfurnace/steel',
    'immersiveengineering:blastfurnace/steel_block',
    'immersiveengineering:blastfurnace/fuel_charcoal',
    // fuel_charcoal_block 需要 c:storage_blocks/charcoal 标签，当前整合包未提供，配方本身不会加载
    'immersiveengineering:blastfurnace/fuel_coke',
    'immersiveengineering:blastfurnace/fuel_coke_block'
  ]

  // TFC-IE 的砧制板配方：标准板手动路线改为 TFC 薄板 + 剪线钳 -> 2 标准板（见 recipes/metal/plates.js）
  const tfcIePlateAnvilIds = [
    'tfc_ie_addon:anvil/plate_aluminum',
    'tfc_ie_addon:anvil/plate_constantan',
    'tfc_ie_addon:anvil/plate_copper',
    'tfc_ie_addon:anvil/plate_electrum',
    'tfc_ie_addon:anvil/plate_gold',
    'tfc_ie_addon:anvil/plate_iron',
    'tfc_ie_addon:anvil/plate_lead',
    'tfc_ie_addon:anvil/plate_nickel',
    'tfc_ie_addon:anvil/plate_silver',
    'tfc_ie_addon:anvil/plate_steel',
    'tfc_ie_addon:anvil/plate_uranium'
  ]

  // IE 的「锭 -> 9 粒」与「9 粒 -> 锭」合成配方：禁用，改为 Create 搅拌 / TFC 焊接（见 recipes/tfc/nuggets.js）
  const nuggetIds = [
    'immersiveengineering:crafting/copper_ingot_to_nugget_copper',
    'immersiveengineering:crafting/ingot_aluminum_to_nugget_aluminum',
    'immersiveengineering:crafting/ingot_constantan_to_nugget_constantan',
    'immersiveengineering:crafting/ingot_electrum_to_nugget_electrum',
    'immersiveengineering:crafting/ingot_lead_to_nugget_lead',
    'immersiveengineering:crafting/ingot_nickel_to_nugget_nickel',
    'immersiveengineering:crafting/ingot_silver_to_nugget_silver',
    'immersiveengineering:crafting/ingot_steel_to_nugget_steel',
    'immersiveengineering:crafting/ingot_uranium_to_nugget_uranium',
    'immersiveengineering:crafting/netherite_ingot_to_nugget_netherite',
    'immersiveengineering:crafting/nugget_aluminum_to_ingot_aluminum',
    'immersiveengineering:crafting/nugget_constantan_to_ingot_constantan',
    'immersiveengineering:crafting/nugget_electrum_to_ingot_electrum',
    'immersiveengineering:crafting/nugget_lead_to_ingot_lead',
    'immersiveengineering:crafting/nugget_uranium_to_ingot_uranium',
    'immersiveengineering:crafting/nugget_netherite_to_netherite_ingot'
  ]

  gatedIds.concat(blastFurnaceIds, nuggetIds, tfcIePlateAnvilIds).forEach(id => event.remove({ id: id }))
})
