ServerEvents.recipes(event => {
  // ============================================================
  // 移除原版 TFC 风车 / 水车配方
  //   - TFC 水车：20 种 TFC 木材合成配方（AFC 另加 14 种同款水车，一并移除）
  //   - TFC 风车：无独立合成配方，通过在木轴上安装风车叶片搭建；
  //     这里移除风车叶片（白 / 乡村 / 格栅）的合成配方，切断生存获取路径。
  //   IE 自带的风车与水车配方保持不变，供动能发电机使用。
  // ============================================================
  event.remove({ id: /^tfc:crafting\/wood\/water_wheel\// })
  event.remove({ id: /^afc:crafting\/wood\/water_wheel\// })

  ;[
    'tfc:crafting/windmill_blade/white',
    'tfc:crafting/rustic_windmill_blade',
    'tfc:crafting/lattice_windmill_blade'
  ].forEach(id => event.remove({ id: id }))

  // TFC-IE Crossover 改写的「锭 -> 9 粒」合成配方：禁用，改为 Create 搅拌 / TFC 焊接（见 recipes/tfc/nuggets.js）
  event.remove({ id: 'minecraft:iron_nugget' })
  event.remove({ id: 'minecraft:gold_nugget' })
})
