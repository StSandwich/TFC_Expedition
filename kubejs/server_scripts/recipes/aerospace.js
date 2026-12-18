ServerEvents.recipes(event => {
  // ============================================================
  // Create Cosmonautics（rocketnautics）群峦适配
  // 参考 TerraFirmaRebirth（TFCR2）aerospace.js / ie/arc_furnace.js：
  //   1. 钛矿走 TFC 矿脉（kubejs/data/rocketnautics/worldgen/...）
  //   2. 月壤 2×2 保底合成 + 月壤粉碎出末地石粉（替代岩浆岩路线）
  //   3. 钛合金：下界合金碎片改为下界合金锭（配套电弧炉下界合金锭）
  //   4. 钛锭走电弧炉（TFC 无原版熔炉）
  //   5. 补全官方没有配方的火箭部件与航天头盔
  // ============================================================

  const { shaped } = event.recipes.kubejs

  const stackJson = s => {
    const m = /^(\d+)x\s+(.+)$/.exec(s)
    return m ? { count: Number(m[1]), id: m[2] } : { id: s }
  }

  const sizedIngredient = value => {
    if (typeof value !== 'string') return value
    const m = /^(\d+)x\s+(.+)$/.exec(value)
    const count = m ? Number(m[1]) : 1
    const id = m ? m[2] : value
    return {
      count,
      basePredicate: id.startsWith('#') ? { tag: id.slice(1) } : { item: id }
    }
  }

  // 仅纯净金锭（排除 TFC Alloy Extension 的劣等锭），与 TFCR2 pureIngot 等价
  const PURE_GOLD_INGOT_4 = {
    count: 4,
    basePredicate: {
      type: 'neoforge:difference',
      base: { item: 'tfc:metal/ingot/gold' },
      subtracted: {
        type: 'neoforge:components',
        items: ['tfc:metal/ingot/gold'],
        components: {
          'tfc_alloy_ext:inferior_origin': { base_metal: 'gold' }
        }
      }
    }
  }

  const arcFurnace = (results, input, additives, time, energy, slag) => {
    const data = {
      type: 'immersiveengineering:arc_furnace',
      results: (Array.isArray(results) ? results : [results]).map(stackJson),
      input: sizedIngredient(input),
      additives: (additives || []).map(sizedIngredient),
      time: time || 200,
      energy: energy || 5000
    }
    if (slag) data.slag = { tag: 'c:slag' }
    return data
  }

  // ---------- 1. 月壤路线（参考 TFCR2） ----------
  // 官方只有精准采集掉本体/烧炼破碎月壤；烧炼走原版熔炉，本包不可用，补 2×2 保底
  shaped('rocketnautics:lunar_regolith', ['XX', 'XX'], {
    X: 'rocketnautics:lunar_shattered_regolith'
  }).id('kubejs:crafting/lunar_regolith_from_shattered')

  // 官方：末地石 → 粉碎 → 末地石粉（本包无末地，断链）
  // 魔改：月壤 → 粉碎 → 末地石粉（月尘），同时删除旧岩浆岩路线（见 aeronautics.js）
  event.remove({ id: 'aeronautics:crushing/end_stone_powder' })
  event.custom({
    type: 'create:crushing',
    ingredients: [{ item: 'rocketnautics:lunar_regolith' }],
    processing_time: 250,
    results: [
      { id: 'aeronautics:end_stone_powder' },
      { chance: 0.5, id: 'aeronautics:end_stone_powder' }
    ]
  }).id('kubejs:crushing/moon_dust_from_lunar_regolith')

  // ---------- 2. 钛合金：下界合金锭 ----------
  // 3 钛锭 + 1 下界合金锭，超级加热搅拌（对齐 TFCR2）
  event.remove({ id: 'rocketnautics:mixing/titanium_alloy' })
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'superheated',
    ingredients: [
      { item: 'rocketnautics:titanium_ingot' },
      { item: 'rocketnautics:titanium_ingot' },
      { item: 'rocketnautics:titanium_ingot' },
      { item: 'minecraft:netherite_ingot' }
    ],
    results: [{ count: 4, id: 'rocketnautics:titanium_alloy' }]
  }).id('kubejs:mixing/titanium_alloy')

  // ---------- 3. 下界合金锭与钛锭：电弧炉路线 ----------
  // TFCR2 中全部 smelting/blasting 被移除，由电弧炉补钛锭/下界合金锭；
  // 本包同样没有可用的原版熔炉，这里补齐并移除火箭宇航学自带烧炼配方。
  event.remove({ id: /^rocketnautics:(smelting|blasting)\// })

  event.custom(arcFurnace(
    'minecraft:netherite_ingot',
    '8x tfc:metal/ingot/red_steel',
    ['8x tfc:metal/ingot/blue_steel', '32x minecraft:nether_wart'],
    400, 102400
  )).id('immersiveengineering:arc_furnace/netherite_ingot')

  event.custom(arcFurnace(
    'minecraft:netherite_ingot',
    '4x minecraft:netherite_scrap',
    [PURE_GOLD_INGOT_4],
    400, 102400
  )).id('immersiveengineering:arc_furnace/netherite_ingot_from_scrap')

  event.custom(arcFurnace(
    '2x rocketnautics:titanium_ingot',
    'rocketnautics:titanium_ore',
    [],
    400, 102400, true
  )).id('immersiveengineering:arc_furnace/titanium_ingot_from_ore')

  event.custom(arcFurnace(
    '2x rocketnautics:titanium_ingot',
    'rocketnautics:deepslate_titanium_ore',
    [],
    400, 102400, true
  )).id('immersiveengineering:arc_furnace/titanium_ingot_from_deepslate_ore')

  event.custom(arcFurnace(
    'rocketnautics:titanium_ingot',
    'rocketnautics:raw_titanium',
    [],
    200, 51200
  )).id('immersiveengineering:arc_furnace/titanium_ingot_from_raw')

  event.custom(arcFurnace(
    'rocketnautics:titanium_ingot',
    'rocketnautics:crushed_raw_titanium',
    [],
    100, 25600
  )).id('immersiveengineering:arc_furnace/titanium_ingot_from_crushed')

  // ---------- 4. 干燥海带 → AFC 橡胶条 ----------
  // 与 TFCR2 create.js 一致：原版干海带在 TFC 世界不可得，统一改用橡胶条
  event.replaceInput({ mod: 'rocketnautics' }, 'minecraft:dried_kelp', 'afc:rubber_bar')

  // TFCR2 的 Create 搅拌橡胶条配方（加热）：硫粉 + 200 mB 胶乳
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'heated',
    ingredients: [
      { item: 'tfc:powder/sulfur' },
      { type: 'neoforge:single', amount: 200, fluid: 'afc:latex' }
    ],
    results: [{ id: 'afc:rubber_bar' }]
  }).id('create:mixing/rubber_bar')

  // ---------- 5. OEI 材料统一的定向替代 ----------
  // TFCR2 通过 One Enough Item 把原版铁锭/铁块/紫水晶碎片替换为 TFC 材料；
  // 本包未安装 OEI，按相同口径在 rocketnautics 配方内定向替换。
  event.replaceInput({ mod: 'rocketnautics' }, 'minecraft:iron_ingot', 'tfc:metal/ingot/wrought_iron')
  event.replaceInput({ mod: 'rocketnautics' }, 'minecraft:iron_block', 'tfc:metal/block/wrought_iron')
  event.replaceInput({ mod: 'rocketnautics' }, 'minecraft:amethyst_shard', 'tfc:gem/amethyst')
  // 本包不全局挂 c:storage_blocks/iron（避免装饰金属块刷锭漏洞），只替换磁力稳定器配方
  event.replaceInput(
    { id: 'rocketnautics:magnetic_stabilizer' },
    '#c:storage_blocks/iron',
    'tfc:metal/block/wrought_iron'
  )

  // ---------- 6. 火箭部件 / 航天头盔：官方未注册配方，按 TFCR2 补全 ----------
  // 材料：钛板/钛合金板（辊压）、钛机壳（方块贴板）、加固板（粉碎黑曜石）、蓝钢板

  // 推进器支架：发动机与箭体的受力连接件
  shaped('rocketnautics:thruster_mount', [
    ' T ',
    'TCT',
    ' T '
  ], {
    T: '#c:plates/titanium_alloy',
    C: 'rocketnautics:titanium_casing'
  }).id('kubejs:crafting/rocketnautics/thruster_mount')

  // 发动机喷管：底部大喇叭
  shaped('rocketnautics:engine_nozzle', [
    'SAS',
    'S S',
    'S S'
  ], {
    S: '#c:plates/titanium_alloy',
    A: '#c:plates/obsidian'
  }).id('kubejs:crafting/rocketnautics/engine_nozzle')

  // 发动机管路：燃料输送
  shaped('rocketnautics:engine_pipes', [
    'PTP',
    'P P',
    'PTP'
  ], {
    P: 'create:fluid_pipe',
    T: '#c:plates/titanium'
  }).id('kubejs:crafting/rocketnautics/engine_pipes')

  // 软管锚：远程流体网络连接
  shaped('rocketnautics:hose_anchor', [
    ' T ',
    'TVT',
    ' I '
  ], {
    T: '#c:plates/titanium',
    V: 'create:fluid_valve',
    I: '#c:ingots/titanium'
  }).id('kubejs:crafting/rocketnautics/hose_anchor')

  // 航天头盔：4 蓝钢板 + 钛合金板 + 玻璃面窗（终局防护）
  shaped('rocketnautics:space_helmet', [
    'BTB',
    'BGB'
  ], {
    B: 'tfc:metal/sheet/blue_steel',
    T: '#c:plates/titanium_alloy',
    G: 'minecraft:glass'
  }).id('kubejs:crafting/rocketnautics/space_helmet')
})
