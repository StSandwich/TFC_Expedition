ServerEvents.recipes(event => {
  const { mechanical_crafting } = event.recipes.create
  const { shaped } = event.recipes.kubejs

  // ============================================================
  // 沉浸工程入口门控（参考 TFC:LTT）
  //   把 IE 的入口工具、焦炉砖、关键零件与工程块改到 Create 的
  //   精密构件 / 机械合成器之后；原有 IE 快捷配方在 remove.js 中禁用。
  // ============================================================

  // 工程师锤：保留 TFC 砧锻打出的 IE 锤头，组装需要 Create 精密构件
  shaped('immersiveengineering:hammer', [
    'h ',
    'sp'
  ], {
    h: 'tfc_ie_addon:tool_head/ie_hammer',
    s: '#c:rods/wooden',
    p: 'create:precision_mechanism'
  }).id('tfce:crafting/ie_hammer')

  // 焦炉砖：TFC 砂浆 + 耐火砖 + 标准黄铜板 create:brass_sheet（3 个/次）
  shaped('3x immersiveengineering:cokebrick', [
    'csc',
    'sms',
    'csc'
  ], {
    c: 'tfc:mortar',
    s: 'tfc:ceramic/fire_brick',
    m: 'create:brass_sheet'
  }).id('tfce:crafting/cokebrick')

  // 工程师组件：改由 Create 机械合成器生产（4 张对应金属板 + 铜锭）
  mechanical_crafting('immersiveengineering:component_iron', [
    'i i',
    ' c ',
    'i i'
  ], {
    i: '#c:plates/iron',
    c: '#c:ingots/copper'
  }).id('tfce:mechanical_crafting/component_iron')

  mechanical_crafting('immersiveengineering:component_steel', [
    'i i',
    ' c ',
    'i i'
  ], {
    i: '#c:plates/steel',
    c: '#c:ingots/copper'
  }).id('tfce:mechanical_crafting/component_steel')

  // 低压线圈：改由 Create 机械合成器生产
  mechanical_crafting('immersiveengineering:coil_lv', [
    'www',
    'wiw',
    'www'
  ], {
    w: 'immersiveengineering:wirecoil_copper',
    i: '#c:ingots/iron'
  }).id('tfce:mechanical_crafting/coil_lv')

  // 轻型工程块：参考 TFC:LTT，改为机械合成器 + 精密构件
  mechanical_crafting('4x immersiveengineering:light_engineering', [
    'igi',
    'gpg',
    'igi'
  ], {
    i: '#c:sheetmetals/iron',
    g: 'immersiveengineering:component_iron',
    p: 'create:precision_mechanism'
  }).id('tfce:mechanical_crafting/light_engineering')

  // 重型工程块：钢板金属 + 钢组件 + 2 琥珀金锭 + 精密构件（5 个/次）
  mechanical_crafting('5x immersiveengineering:heavy_engineering', [
    ' clc ',
    'laral',
    ' clc '
  ], {
    c: '#c:sheetmetals/steel',
    l: 'immersiveengineering:component_steel',
    a: '#c:ingots/electrum',
    r: 'create:precision_mechanism'
  }).id('tfce:mechanical_crafting/heavy_engineering')

  // 发电机：需要 Create 黄铜机壳（第一台 IE 发电设备的明确门槛）
  shaped('immersiveengineering:dynamo', [
    'rcr',
    'ili'
  ], {
    r: '#c:dusts/redstone',
    c: 'create:brass_casing',
    i: '#c:ingots/iron',
    l: 'immersiveengineering:coil_lv'
  }).id('tfce:crafting/dynamo')
})
