ServerEvents.recipes(event => {
  // ============================================================
  // 切石机（群峦化）
  // 原版切石机配方依赖不可获得的 minecraft:stone；而 Create、Copycats+、
  // Create: Connected 与 Dashpanels 的大量切石配方都依赖切石机。
  // 改为 TFC 锻铁锭 + 群峦平滑岩，恢复切石机的正常获取途径。
  // ============================================================
  event.remove({ id: 'minecraft:stonecutter' })
  event.shaped('minecraft:stonecutter', [
    ' I ',
    'SSS'
  ], {
    I: 'tfc:metal/ingot/wrought_iron',
    S: '#c:stones/smooth'
  }).id('tfce:crafting/stonecutter')
})
