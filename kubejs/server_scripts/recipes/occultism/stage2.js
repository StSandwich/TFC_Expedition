ServerEvents.recipes(event => {
  const { shaped } = event.recipes.kubejs

  // ============================================================
  // Occultism 阶段 2：TFC 化入口与灵火转化
  //   原版配方依赖 minecraft:andesite / diorite / oak_sapling，
  //   群峦世界无法获得，全部替换为 TFC 对应方块/物品。
  // ============================================================
  ;[
    'occultism:spirit_fire/otherstone',
    'occultism:spirit_fire/otherrock',
    'occultism:spirit_fire/otherworld_sapling_natural',
    'occultism:crafting/divination_rod'
  ].forEach(id => event.remove({ id: id }))

  // TFC 安山岩原岩 -> 彼岸石
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'tfc:rock/raw/andesite' },
    result: { count: 1, id: 'occultism:otherstone' }
  }).id('tfce:spirit_fire/otherstone_from_tfc_andesite')

  // TFC 闪长岩原岩 -> 彼岸岩
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'tfc:rock/raw/diorite' },
    result: { count: 1, id: 'occultism:otherrock' }
  }).id('tfce:spirit_fire/otherrock_from_tfc_diorite')

  // TFC 橡树苗 -> 不稳定异界树苗
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'tfc:wood/sapling/oak' },
    result: { count: 1, id: 'occultism:otherworld_sapling_natural' }
  }).id('tfce:spirit_fire/otherworld_sapling_from_tfc_oak')

  // ============================================================
  // TFC 加热体系：烤制彼岸石/彼岸岩
  //   原版熔炉被 TFC 禁用，改用 TFC heating（篝火/炭炉等均可）。
  // ============================================================
  event.custom({
    type: 'tfc:heating',
    ingredient: { item: 'occultism:otherstone' },
    result_item: { count: 1, id: 'occultism:burnt_otherstone' },
    temperature: 300.0
  }).id('tfce:heating/occultism/burnt_otherstone')

  event.custom({
    type: 'tfc:heating',
    ingredient: { item: 'occultism:otherrock' },
    result_item: { count: 1, id: 'occultism:burnt_otherrock' },
    temperature: 300.0
  }).id('tfce:heating/occultism/burnt_otherrock')

  // 黏土块 -> 高岭土（灵火转化）
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'minecraft:clay' },
    result: { count: 1, id: 'tfc:kaolin_clay' }
  }).id('tfce:spirit_fire/kaolin_clay_from_clay')

  // ============================================================
  // 占卜棒：用群峦透镜替代本包缺失的 #c:glass_blocks 原版玻璃板
  // ============================================================
  shaped('occultism:divination_rod', [
    ' g ',
    'lxl',
    ' g '
  ], {
    g: '#c:ingots/gold',
    l: 'tfc:lens',
    x: 'occultism:spirit_attuned_gem'
  }).id('tfce:crafting/occultism/divination_rod')
})
