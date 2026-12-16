ServerEvents.recipes(event => {
  // ============================================================
  // Cold Sweat + Cold Sweat: Altitude 的群峦材料适配
  //   - 魂火灯：海洋之心（群峦世界无法获得）→ 群峦透镜（玻璃加工产物）
  //   - 防风衬里：幻翼膜 → 群峦羊毛布（TFC 羊毛布，可早期获得）
  // ============================================================
  event.remove({ id: 'cold_sweat:soulspring_lamp' })
  event.shaped('cold_sweat:soulspring_lamp', [
    ' G ',
    'IHI',
    ' C '
  ], {
    G: '#c:nuggets/gold',
    I: '#c:ingots/iron',
    H: 'tfc:lens',
    C: '#c:chains'
  }).id('cold_sweat:soulspring_lamp')

  event.remove({ id: 'coldsweat_altitude:windproof_lining' })
  event.shaped('coldsweat_altitude:windproof_lining', [
    ' L ',
    'LML',
    ' L '
  ], {
    L: 'minecraft:leather',
    M: 'tfc:wool_cloth'
  }).id('coldsweat_altitude:windproof_lining')
})
