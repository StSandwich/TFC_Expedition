ServerEvents.tags('item', event => {
  // ============================================================
  // Occultism × TFC 物品标签桥接（阶段 2）
  // ============================================================

  // 群峦刀可以代替 Occultism 屠刀采集动物脂（tallow_from_* 战利品修饰器）。
  event.add('occultism:tools/knife', '#c:tools/knife')

  // 移除原版 Occultism 的 unreachable 种子/果实标签引用，改由 tfce 物品接管。
  event.remove('occultism:start_spiritfire', 'occultism:datura')
  event.remove('occultism:start_spiritfire', 'occultism:datura_seeds')
  event.remove('c:seeds/datura', 'occultism:datura_seeds')
  event.remove('c:crops/datura', 'occultism:datura')

  // 魔鬼之梦种子/果实可作为灵火引火物。
  event.add('occultism:start_spiritfire', ['tfce:datura_seeds', 'tfce:datura'])
  // TFC 作物产物与 Occultism 配方标签互通。
  event.add('c:seeds/datura', 'tfce:datura_seeds')
  event.add('c:crops/datura', 'tfce:datura')

  // Occultism 部分配方使用 #c:dyes/<color>，TFC 原版染料物品已由桶装染料配方产出。
  const DYE_COLORS = [
    'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime',
    'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue',
    'brown', 'green', 'red', 'black'
  ]
  DYE_COLORS.forEach(color => {
    event.add(`c:dyes/${color}`, `minecraft:${color}_dye`)
  })

  // 补齐通用材料标签，供蜡烛、刷子与仪式材料配方使用。
  event.add('c:leathers', 'minecraft:leather')
  event.add('c:feathers', 'minecraft:feather')
  event.add('minecraft:wool', 'tfc:wool_cloth')
})

ServerEvents.tags('block', event => {
  // TFC 恶魔之梦作物与枯死形态并入作物方块标签（锄头信息、作物识别等）。
  event.add('minecraft:crops', ['tfce:datura', 'tfce:datura_dead'])
})

ServerEvents.tags('entity_type', event => {
  // ============================================================
  // 让群峦动物也能被 Occultism 屠刀战利品表识别并掉落 tallow。
  // ============================================================
  event.add('c:cows', ['tfc:cow', 'tfc:yak'])
  event.add('c:goats', 'tfc:goat')
  event.add('c:sheep', ['tfc:sheep', 'tfc:alpaca', 'tfc:musk_ox'])
  event.add('c:pigs', 'tfc:pig')
  event.add('c:horses', 'tfc:horse')
  event.add('c:donkeys', 'tfc:donkey')
  event.add('c:mules', 'tfc:mule')
})

// JEI 中隐藏已从玩法/标签移除的原版 Occultism 魔鬼之梦物品。
RecipeViewerEvents.removeEntries('item', event => {
  event.remove('occultism:datura')
  event.remove('occultism:datura_seeds')
})
