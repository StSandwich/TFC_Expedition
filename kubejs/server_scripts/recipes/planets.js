ServerEvents.recipes(event => {
  const { sequenced_assembly, deploying, pressing } = event.recipes.create
  const chassis = 'tfce:unfinished_navigator'
  sequenced_assembly('tfce:lunar_navigator', 'create:precision_mechanism', [
    deploying(chassis, [chassis, 'aeronautics:end_stone_powder']),
    deploying(chassis, [chassis, 'planetary_expansion:helium3_crystal']),
    deploying(chassis, [chassis, 'tfc:lens']),
    pressing(chassis, chassis)
  ], chassis, 1).id('tfce:sequenced_assembly/lunar_navigator')

  const substitutions = {
    'minecraft:bucket': 'create:fluid_tank',
    'minecraft:ender_pearl': 'tfce:lunar_navigator',
    'minecraft:end_crystal': 'tfce:lunar_navigator',
    'minecraft:ender_eye': 'tfc:lens',
    'minecraft:nether_star': 'occultism:spirit_attuned_crystal',
    'minecraft:diamond': 'tfc:gem/diamond',
    'minecraft:iron_ingot': 'tfc:metal/ingot/wrought_iron',
    'minecraft:copper_ingot': 'tfc:metal/ingot/copper',
    'minecraft:tinted_glass': 'minecraft:glass',
    'create:iron_sheet': 'immersiveengineering:plate_iron',
    'create:copper_sheet': 'immersiveengineering:plate_copper'
  }
  Object.keys(substitutions).forEach(input => {
    event.replaceInput({ mod: 'planetary_expansion' }, input, substitutions[input])
  })
  event.custom({
    type: 'occultism:spirit_fire',
    ingredient: { item: 'tfc:gem/diamond' },
    result: { id: 'occultism:spirit_attuned_gem', count: 1 }
  }).id('tfce:spirit_fire/attune_diamond')
  event.custom({
    type: 'immersiveengineering:arc_furnace',
    input: { item: 'minecraft:raw_iron' },
    additives: [{ item: 'immersiveengineering:coal_coke' }],
    results: [{ id: 'tfc:metal/ingot/wrought_iron', count: 1 }],
    time: 200, energy: 51200
  }).id('tfce:arc_furnace/colonial_iron')
})
