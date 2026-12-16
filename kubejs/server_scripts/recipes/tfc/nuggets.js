ServerEvents.recipes(event => {
  // ============================================================
  // 金属粒不再使用任何合成配方，只能通过机械/焊接加工获得：
  //   1. Create 搅拌（Mixing）：1 个金属锭 -> 8 个金属粒（每粒 12.5 mB / 100 mB 锭）
  //   2. TFC 焊接（Welding）：两枚同种金属锭 -> 6 个金属粒
  //      （TFC 砧焊接固定有两个输入槽，因此两侧都要求同种金属锭，实际消耗 2 锭）
  // 原版 / TFC-IE / IE / Create 自带的锭 <-> 粒合成配方已在各 remove.js 中禁用。
  // ============================================================
  const NUGGETS = [
    // [ingredient kind, value, nugget item, recipe key]
    ['tag', 'c:ingots/iron', 'minecraft:iron_nugget', 'iron'],
    ['tag', 'c:ingots/gold', 'minecraft:gold_nugget', 'gold'],
    ['tag', 'c:ingots/copper', 'immersiveengineering:nugget_copper', 'copper'],
    ['tag', 'c:ingots/nickel', 'immersiveengineering:nugget_nickel', 'nickel'],
    ['tag', 'c:ingots/silver', 'immersiveengineering:nugget_silver', 'silver'],
    ['tag', 'c:ingots/steel', 'immersiveengineering:nugget_steel', 'steel'],
    ['item', 'tfc:metal/ingot/zinc', 'create:zinc_nugget', 'zinc'],
    ['item', 'tfc:metal/ingot/brass', 'create:brass_nugget', 'brass'],
    ['item', 'immersiveengineering:ingot_aluminum', 'immersiveengineering:nugget_aluminum', 'aluminum'],
    ['item', 'immersiveengineering:ingot_constantan', 'immersiveengineering:nugget_constantan', 'constantan'],
    ['item', 'immersiveengineering:ingot_electrum', 'immersiveengineering:nugget_electrum', 'electrum'],
    ['item', 'immersiveengineering:ingot_lead', 'immersiveengineering:nugget_lead', 'lead'],
    ['item', 'immersiveengineering:ingot_uranium', 'immersiveengineering:nugget_uranium', 'uranium'],
    ['item', 'minecraft:netherite_ingot', 'immersiveengineering:nugget_netherite', 'netherite']
  ]

  NUGGETS.forEach(([kind, value, nugget, key]) => {
    const ingredient = kind === 'tag' ? { tag: value } : { item: value }

    event.custom({
      type: 'create:mixing',
      ingredients: [ingredient],
      results: [{ count: 8, id: nugget }]
    }).id(`tfce:mixing/nugget_${key}`)

    event.custom({
      type: 'tfc:welding',
      first_input: ingredient,
      second_input: ingredient,
      result: { count: 6, id: nugget },
      tier: -1
    }).id(`tfce:welding/nugget_${key}`)
  })
})
