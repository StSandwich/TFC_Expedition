ServerEvents.recipes(event => {
  // Dashpanels 的 navball 切成配方引用未注册物品（仅可选 Sable 兼容存在时注册），
  // 已在 kubejs/data/dashpanels/recipe/navball.json 中用 neoforge:false 禁用。
  // 电缆绝缘原版用法 dried_kelp，TFC 世界只有 tfc:food/dried_kelp（海带烘干）。
  event.replaceInput({ mod: 'dashpanels' }, 'minecraft:dried_kelp', 'tfc:food/dried_kelp')
})
