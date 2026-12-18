ServerEvents.recipes(event => {
  // ============================================================
  // 末影之眼清除与 Sable Photomancy 适配
  // 参考 TFCR2 recipes/ender_purge.js：本包无末地、无末影人，
  // 摄影/投影配方中的末影之眼统一改为恶魂之泪。
  // ============================================================

  // 直接删除：末影之眼合成、末影水晶（末地内容）
  ;[
    'minecraft:ender_eye',
    'minecraft:end_crystal'
  ].forEach(id => event.remove({ id: id }))

  const swap = (id, from, to) => event.replaceInput({ id: id }, from, to)

  // 追踪子弹：末影之眼 → 恶魂之泪
  swap('immersiveengineering:blueprint/bullet_homing', 'minecraft:ender_eye', 'minecraft:ghast_tear')

  // 摄影/投影（Sable Photomancy）：末影之眼 → 恶魂之泪
  swap('sable_schematic_api:camera', 'minecraft:ender_eye', 'minecraft:ghast_tear')
  swap('sable_schematic_api:projector', 'minecraft:ender_eye', 'minecraft:ghast_tear')
  swap('sable_schematic_api:projector_screen_locator', 'minecraft:ender_eye', 'minecraft:ghast_tear')

  // 原版末影箱：末影之眼 → 恶魂之泪
  swap('minecraft:ender_chest', 'minecraft:ender_eye', 'minecraft:ghast_tear')

  // TFCR2 中 create:golden_sheet 由 Create 冲压产线提供；
  // 本包金属统一口径下标准金板为 #c:plates/gold（IE plate_gold），这里改用标准金板标签。
  swap('sable_schematic_api:film', 'create:golden_sheet', '#c:plates/gold')

  // 蓝图桌：原版平滑石/工作台在 TFC 无获取途径，改用群峦平滑岩与工作台标签
  // （与 TFCR2 create.js 的 crafting_table → #tfc:workbenches 处理方法一致）
  swap('sable_schematic_api:blueprint_table', 'minecraft:smooth_stone', '#c:stones/smooth')
  swap('sable_schematic_api:blueprint_table', 'minecraft:crafting_table', '#tfc:workbenches')
})
