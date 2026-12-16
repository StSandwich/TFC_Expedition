ServerEvents.recipes(event => {
  // ============================================================
  // CC:Tweaked + CC:C Bridge 群峦适配
  // TFC 移除了原版石头/工作台/音符盒的合成与玻璃板配方，
  // 金苹果也被移除；把配方输入替换为 TFC 对应物，避免 CC 全链路断配方。
  // ============================================================
  const swap = (filter, from, to) => event.replaceInput(filter, from, to)

  swap({ mod: 'computercraft' }, 'minecraft:stone', '#c:stones/smooth')
  swap({ mod: 'computercraft' }, 'minecraft:crafting_table', '#tfc:workbenches')
  swap({ mod: 'computercraft' }, 'minecraft:note_block', '#minecraft:planks')
  swap({ mod: 'computercraft' }, 'minecraft:golden_apple', 'tfc:metal/sheet/gold')
  // 高级无线调制解调器：末影之眼在群峦世界无稳定来源，改用群峦透镜
  swap({ mod: 'computercraft' }, 'minecraft:ender_eye', 'tfc:lens')

  // TFC 用 neoforge:false 禁用了原版玻璃板配方，而 c:glass_panes 只包含原版玻璃板；
  // 恢复 6 玻璃 → 16 玻璃板，供 CC、CC:C Bridge 与 TFC Glass Workshop 使用。
  event.shaped('16x minecraft:glass_pane', ['GGG', 'GGG'], { G: 'minecraft:glass' })
    .id('tfce:crafting/glass_pane')

  // CC:C Bridge：TFC 皮革胸甲不可合成 → 皮革；闪长岩装饰块不生成 → 标准铁板
  swap({ id: 'cccbridge:animatronic_block' }, 'minecraft:leather_chestplate', 'minecraft:leather')
  swap({ id: 'cccbridge:redrouter_block' }, 'minecraft:redstone_torch', 'create:redstone_link')
  ;[
    'cccbridge:scroller_block',
    'cccbridge:source_block'
  ].forEach(id => swap({ id: id }, 'create:cut_asurine', '#c:plates/iron'))

  // 普通无线调制解调器：c:ender_pearls 在群峦世界无稳定来源，改用群峦紫水晶宝石
  swap({ id: 'computercraft:wireless_modem_normal' }, '#c:ender_pearls', 'tfc:gem/amethyst')

  // TFC 禁用原版工作台；巧匠海龟的工作台升级不可用，隐藏展示/升级配方。
  // 玩家头颅彩蛋配方依赖 #minecraft:skulls（群峦世界无对应掉落），一并移除。
  ;[
    'computercraft:turtle_normal/minecraft/crafting_table',
    'computercraft:turtle_advanced/minecraft/crafting_table',
    'computercraft:skull_cloudy',
    'computercraft:skull_dan200'
  ].forEach(id => event.remove({ id }))
})
