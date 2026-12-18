ServerEvents.recipes(event => {
  // ============================================================
  // Create 原版捷径 / 不属于本包的金属路线
  // ============================================================
  // 注：tfcreate-compat 1.0.1 的 RecipeManagerMixin 已在加载阶段移除以下 Create 配方，
  // 这里不再重复列出（否则 KubeJS 的 removed 计数会虚高）：
  //   create:mixing/brass_ingot
  //   create:pressing/{copper,gold,brass}_ingot
  //   create:crafting/materials/{brass_block_from_compacting,brass_ingot_from_decompacting,
  //     brass_nugget_from_decompacting,zinc_block_from_compacting,zinc_ingot_from_decompacting,
  //     zinc_nugget_from_decompacting,copper_nugget}
  const shortcutIds = [
    'create:crafting/materials/andesite_alloy',
    'create:crafting/materials/andesite_alloy_from_zinc',
    'create:mixing/andesite_alloy',
    'create:mixing/andesite_alloy_from_zinc',
    'create:pressing/iron_ingot',
    'create:crafting/materials/brass_ingot_from_compacting',
    'create:crafting/materials/zinc_ingot_from_compacting',
    'create:crafting/materials/copper_ingot',
    'create:sequenced_assembly/precision_mechanism',
    'create:crafting/kinetics/white_sail',
    'create:sandpaper_polishing/rose_quartz',
    // TFC Aeronautics 的紧板冲压与 tfce 标准板压印输入相同（#c:ingots/copper 等），
    // 会抢占标准板产出导致铜阀柄/机壳断料；紧板只保留 TFC 砧上锻打路线。
    'create:pressing/tight_sheet_copper',
    'create:pressing/tight_sheet_wrought_iron',
    'create:pressing/tight_sheet_steel',
  ]

  // 这些 Create 原版配方与 tfcreate-compat 的 TFC 化版本重复，或依赖原版世界删除的物品；
  // 统一移除 Create 原版，保留 tfcreate 版本与 tfce: 自写版本，避免 JEI 重复配方。
  const replacedCreateIds = [
    'create:item_application/andesite_casing_from_log',
    'create:item_application/andesite_casing_from_wood',
    'create:crafting/logistics/andesite_funnel',
    'create:crafting/logistics/andesite_tunnel',
    'create:crafting/appliances/attribute_filter_clear',
    'create:crafting/kinetics/attribute_filter',
    'create:crafting/kinetics/belt_connector',
    'create:item_application/brass_casing_from_log',
    'create:item_application/brass_casing_from_wood',
    'create:crafting/logistics/brass_funnel',
    'create:crafting/kinetics/brass_hand',
    'create:crafting/logistics/brass_tunnel',
    'create:crafting/curiosities/brown_toolbox',
    'create:crafting/kinetics/chute',
    'create:crafting/kinetics/controller_rail',
    'create:item_application/copper_casing_from_wood',
    'create:item_application/copper_casing_from_log',
    'create:crafting/kinetics/copper_valve_handle_from_others',
    'create:crafting/kinetics/copper_valve_handle',
    'create:crafting/kinetics/crafter_slot_cover',
    'create:crafting/appliances/crafting_blueprint',
    'create:crafting/logistics/desk_bell',
    'create:crafting/materials/electron_tube',
    'create:crafting/kinetics/elevator_pulley',
    'create:crafting/kinetics/encased_chain_drive',
    'create:crafting/kinetics/encased_chain_drive_from_zinc',
    'create:crafting/appliances/filter_clear',
    'create:crafting/kinetics/filter',
    'create:crafting/kinetics/goggles',
    'create:crafting/kinetics/fluid_pipe',
    'create:crafting/kinetics/fluid_pipe_vertical',
    'create:crafting/kinetics/fluid_tank',
    'create:crafting/kinetics/fluid_valve',
    'create:crafting/kinetics/hose_pulley',
    'create:crafting/kinetics/item_drain',
    'create:crafting/logistics/item_hatch',
    'create:crafting/kinetics/item_vault',
    'create:crafting/kinetics/mechanical_arm',
    'create:crafting/kinetics/mechanical_crafter',
    'create:crafting/kinetics/mechanical_drill',
    'create:crafting/kinetics/mechanical_harvester',
    'create:crafting/kinetics/mechanical_plough',
    'create:crafting/kinetics/mechanical_press',
    'create:crafting/kinetics/mechanical_saw',
    'create:crafting/kinetics/metal_bracket',
    'create:crafting/curiosities/minecart_coupling',
    'create:crafting/appliances/package_filter_clear',
    'create:crafting/kinetics/package_filter',
    'create:crafting/logistics/package_frogport',
    'create:crafting/logistics/packager',
    'create:crafting/logistics/packager_from_conversion',
    'create:crafting/curiosities/peculiar_bell',
    'create:crafting/kinetics/placard',
    'create:crafting/kinetics/propeller',
    'create:crafting/logistics/pulse_extender',
    'create:crafting/logistics/pulse_repeater',
    'create:crafting/logistics/pulse_timer',
    'create:item_application/railway_casing',
    'create:crafting/logistics/redstone_contact',
    'create:crafting/logistics/redstone_requester',
    'create:crafting/logistics/redstone_requester_clear',
    'create:crafting/kinetics/rope_pulley',
    'create:crafting/schematics/schematic_table',
    'create:crafting/schematics/schematicannon',
    'create:crafting/kinetics/smart_chute',
    'create:crafting/kinetics/smart_fluid_pipe',
    'create:crafting/kinetics/spout',
    'create:crafting/kinetics/steam_engine',
    'create:crafting/kinetics/steam_whistle',
    'create:crafting/kinetics/sticker',
    'create:crafting/kinetics/sticky_mechanical_piston',
    'create:crafting/kinetics/super_glue',
    'create:sequenced_assembly/track',
    'create:crafting/kinetics/track_observer',
    'create:crafting/kinetics/track_observer_from_other_plates',
    'create:crafting/materials/transmitter',
    'create:crafting/kinetics/weighted_ejector',
    'create:crafting/kinetics/whisk',
    'create:crafting/logistics/white_postbox',
    'create:crafting/logistics/white_postbox_from_other_postbox',
    'create:crafting/kinetics/wrench',
  ]

  // 粒 -> TFC 锭逆向配方统一禁用（与 materials.js 的单向锭 -> 粒口径配套）。
  // 主要来源：TFC-IE Crossover 改写后的 minecraft:iron/gold_ingot_from_nuggets，
  // 以及 IE 自带的铜/镍/银/钢粒回炉配方；避免洗沙砾/粉碎矿经铁粒放大成 TFC 锭。
  const reverseNuggetIds = [
    'minecraft:iron_ingot_from_nuggets',
    'minecraft:gold_ingot_from_nuggets',
    'immersiveengineering:crafting/nugget_copper_to_copper_ingot',
    'immersiveengineering:crafting/nugget_nickel_to_ingot_nickel',
    'immersiveengineering:crafting/nugget_silver_to_ingot_silver',
    'immersiveengineering:crafting/nugget_steel_to_ingot_steel',
  ]

  const removeIds = shortcutIds.concat(replacedCreateIds, reverseNuggetIds)
  removeIds.forEach(id => event.remove({ id: id }))

  // tfcreate-compat 中已被 tfce: 取代的重复配方：
  //   - 精密构件（改走标准黄铜板 create:brass_sheet 路线）
  //   - 护目镜（改走 TFC 透镜）
  //   - 蓝图桌 / 蓝图大炮（改走 TFCR2 风格 TFC 配方）
  //   - 压板 / 压块（改走 tfce: 序列组装）
  ;[
    'tfcreate:sequenced_assembly/precision_mechanism',
    'tfcreate:goggles',
    'tfcreate:schematic_table',
    'tfcreate:schematicannon',
    'tfcreate:mechanical_press'
  ].forEach(id => event.remove({ id: id }))
  // 以下正则按 tfcreate-compat 1.0.1 的配方 ID 命名空间匹配；
  // mods/tfcreate-compat.pw.toml 固定为 version = "Kzhwzley"（tfcreate-1.0.1.jar），
  // 升级该模组时需复核正则与 1.0.1 Mixin 已移除的配方列表。
  event.remove({ id: /^tfcreate:pressing\// })
  event.remove({ id: /^tfcreate:compacting\// })

  // tfcreate-compat 的安山合金粉末-焊接链与 TFC 熔炼路线冲突
  event.remove({ id: /^tfcreate:(normal|poor|rich)_andesite_powder$/ })
  event.remove({ id: 'tfcreate:barrel/andesite_powder_washing' })
  event.remove({ id: 'tfcreate:barrel/processed_andesite_powder' })
  event.remove({ id: /^tfcreate:welding\/.*_andesite_alloy$/ })
})
