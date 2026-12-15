ServerEvents.recipes(event => {
  // ============================================================
  // 安山合金：TFC 坩埚冶金路线（参考 TFC:LTT）
  //   松散岩石/圆石/原岩 -> 熔融岩石
  //   含铁物品 -> 熔融铸铁（由 TFC 既有 heating 配方提供）
  //   熔融岩石 + 熔融铸铁 -> 熔融安山合金（TFC alloy）
  //   熔融安山合金 -> 铸锭模具浇铸 create:andesite_alloy
  // ============================================================

  // 熔融岩石来自不同形态的石头：松散岩石 10 mB、圆石 25 mB、原岩 30 mB
  event.custom({
    type: 'tfc:heating',
    ingredient: { tag: 'c:stones/loose' },
    result_fluid: { amount: 10, id: 'tfce:molten_stone' },
    temperature: 1060
  }).id('tfce:heating/molten_stone_from_loose_rock')

  event.custom({
    type: 'tfc:heating',
    ingredient: { tag: 'c:cobblestones/normal' },
    result_fluid: { amount: 25, id: 'tfce:molten_stone' },
    temperature: 1060
  }).id('tfce:heating/molten_stone_from_cobblestone')

  event.custom({
    type: 'tfc:heating',
    ingredient: { tag: 'c:stones/raw' },
    result_fluid: { amount: 30, id: 'tfce:molten_stone' },
    temperature: 1060
  }).id('tfce:heating/molten_stone_from_raw_rock')

  // 熔融安山合金：约 60% 熔融岩石 + 40% 熔融铸铁（TFC 合金容器内自动按比例熔配）
  event.custom({
    type: 'tfc:alloy',
    contents: [
      { fluid: 'tfce:molten_stone', min: 0.58, max: 0.62 },
      { fluid: 'tfc:metal/cast_iron', min: 0.38, max: 0.42 }
    ],
    result: 'tfce:molten_andesite_alloy'
  }).id('tfce:alloy/andesite_alloy')

  // 冷却后的安山合金可以重新熔化，方便回收
  event.custom({
    type: 'tfc:heating',
    ingredient: { item: 'create:andesite_alloy' },
    result_fluid: { amount: 100, id: 'tfce:molten_andesite_alloy' },
    temperature: 1435
  }).id('tfce:heating/molten_andesite_alloy')

  // 浇铸：普通铸锭模具 10% 破裂率；耐火铸锭模具 1%
  event.custom({
    type: 'tfc:casting',
    fluid: { amount: 100, fluid: 'tfce:molten_andesite_alloy' },
    mold: { item: 'tfc:ceramic/ingot_mold' },
    result: { count: 1, id: 'create:andesite_alloy' },
    break_chance: 0.1
  }).id('tfce:casting/andesite_alloy')

  event.custom({
    type: 'tfc:casting',
    fluid: { amount: 100, fluid: 'tfce:molten_andesite_alloy' },
    mold: { item: 'tfc:ceramic/fire_ingot_mold' },
    result: { count: 1, id: 'create:andesite_alloy' },
    break_chance: 0.01
  }).id('tfce:casting/andesite_alloy_fire_mold')
})
