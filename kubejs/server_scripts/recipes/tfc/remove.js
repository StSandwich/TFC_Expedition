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

  // ============================================================
  // 移除 TFC Aeronautics 0.8.0 的禁用占位配方
  //   该模组用 1 木棍 -> 1 木棍（或基岩 -> 木棍）的占位文件覆盖了 TFC 原配方，
  //   会在 JEI 中产生大量假木棍配方并覆盖 TFC 原有配方。
  //   这里统一移除全部占位 ID，避免被 KubeJS 按原配方处理。
  // ============================================================
  // TFC 木材机械：20 种木材 × 6 类（水车、传动轴、齿轮箱、离合器、包壳轴、刀片轴）
  event.remove({ id: /^tfc:crafting\/wood\/(axle|gear_box|clutch|encased_axle|bladed_axle|water_wheel)\// })

  ;[
    'tfc:crafting/windmill_blade/white',
    'tfc:crafting/rustic_windmill_blade',
    'tfc:crafting/lattice_windmill_blade',
    'tfc:crafting/steel_pump',
    'tfc:crafting/power_loom',
    'tfc:crafting/crankshaft',
    'tfc:crafting/trip_hammer',
    'tfc:anvil/steel_pipe',
    'simulated:filling/honey_glue'
  ].forEach(id => event.remove({ id: id }))

  // 风车叶片桶装染色 / 漂白占位
  event.remove({ id: /^tfc:barrel\/windmill_blade\// })
  event.remove({ id: 'tfc:barrel/bleach_windmill_blade' })

  // TFC-IE Crossover 改写的「锭 -> 9 粒」合成配方：禁用，改为 Create 搅拌 / TFC 焊接（见 recipes/tfc/nuggets.js）
  event.remove({ id: 'minecraft:iron_nugget' })
  event.remove({ id: 'minecraft:gold_nugget' })
})
