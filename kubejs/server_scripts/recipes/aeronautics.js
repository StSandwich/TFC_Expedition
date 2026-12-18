ServerEvents.recipes(event => {
  // ============================================================
  // Create Aeronautics / TFC Aeronautics 及附属的群峦适配
  //   - TFC Aeronautics 已把核心与大多数附属配方改写为 TFC 材料，
  //     这里只补齐其余附属直接写死原版/旧 Create 物品的配方。
  // ============================================================
  const swap = (filter, from, to) => event.replaceInput(filter, from, to)

  // 1. Sable 悬浮结构无末地来源：已按 TFCR2 改为月壤粉碎出末地石粉（月尘），
  //    见 recipes/aerospace.js（rocketnautics:lunar_regolith 路线）；此处不再使用岩浆岩路线。

  // 2. Simulated / Create 的纸类配方：群峦纸可由 TFC 造纸获得，无需改动

  // 3. Create: Aeroworks
  //    铜锭 -> 铜标签（群峦铜锭）
  //    干海带 -> TFC 干海带（海带烘干）
  //    原版石质压力板（TFC 无获取途径）-> 群峦岩石压力板标签
  swap({ mod: 'aeroworks' }, 'minecraft:copper_ingot', '#c:ingots/copper')
  swap({ mod: 'aeroworks' }, 'minecraft:dried_kelp', 'tfc:food/dried_kelp')
  swap({ mod: 'aeroworks' }, 'minecraft:stone_pressure_plate', '#tfce:stone_pressure_plates')

  // 4. Create Aeronautics: Transmission & Linkage
  //    旧 Create 铜板/铁板在金属统一后被移除 -> 标准板标签（IE 板）
  //    干海带 -> TFC 干海带；蜂蜜桶 -> Firmalife 原蜜（TFC 蜂蜜产物）
  swap({ mod: 'aeronautics_utility_objects' }, 'create:copper_sheet', '#c:plates/copper')
  swap({ mod: 'aeronautics_utility_objects' }, 'create:iron_sheet', '#c:plates/iron')
  swap({ mod: 'aeronautics_utility_objects' }, 'minecraft:dried_kelp', 'tfc:food/dried_kelp')
  swap({ mod: 'aeronautics_utility_objects' }, 'create:honey_bucket', 'firmalife:food/raw_honey')

  // 5. Create Aeronautics: Throwable Rope Connector
  //    皓蓝石（Create 装饰石，群峦世界不生成）-> 群峦平滑石台阶标签
  swap({ mod: 'create_aeronautics_throwable_rope_connector' },
    'create:polished_cut_asurine_slab', '#c:stones/smooth_slabs')

  // 6. Create Aeronautics: FTB Chunks
  //    Create 黄铜锭不在生产链内 -> 群峦黄铜锭标签
  swap({ id: 'create_aeronautics_ftb_chunks:mechanical_crafting/contraption_claim_block' },
    'create:brass_ingot', '#c:ingots/brass')
})
