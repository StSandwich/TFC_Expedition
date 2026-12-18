ServerEvents.recipes(event => {
  // TFC 用 neoforge:false 禁用了原版玻璃板配方，而 c:glass_panes 只包含原版玻璃板；
  // 恢复 6 玻璃 → 16 玻璃板，供 TFC Glass Workshop 与其他模组配方使用。
  event.shaped('16x minecraft:glass_pane', ['GGG', 'GGG'], { G: 'minecraft:glass' })
    .id('tfce:crafting/glass_pane')
})
