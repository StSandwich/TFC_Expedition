ServerEvents.tags('fluid', event => {
  // 让 TFC 的熔融金属体系识别自定义合金（可浇铸进铸锭模具、继承金属流体语义）。
  // 熔融岩石不是金属，不加入 tfc:molten_metals，避免被当成可浇铸金属处理。
  event.add('tfc:molten_metals', 'tfce:molten_andesite_alloy')
  event.add('c:molten_stone', 'tfce:molten_stone')
  event.add('c:molten_andesite_alloy', 'tfce:molten_andesite_alloy')
  // 宇航学火箭燃料：参考 TFCR2，禁止岩浆作为燃料，只允许正经燃料（沉浸工程生物柴油）
  event.remove('rocketnautics:rocket_fuel', 'minecraft:lava')
  event.add('rocketnautics:rocket_fuel', [
    'immersiveengineering:biodiesel',
    'immersiveengineering:high_power_biodiesel'
  ])
})
