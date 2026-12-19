ServerEvents.recipes(event => {
  event.custom({
    type: 'tfc:anvil',
    ingredient: { item: 'tfc:metal/sheet/red_steel' },
    result: { id: 'tfce:crown_blank', count: 1 },
    rules: ['bend_last', 'hit_second_last', 'draw_third_last'],
    tier: 6
  }).id('tfce:anvil/crown_blank')

  event.shaped('4x tfce:seal', [' B ', 'GOG', ' K '], {
    B: 'tfc:ceramic/fire_brick', G: 'tfc:powder/graphite',
    O: 'occultism:burnt_otherstone', K: 'tfc:powder/kaolinite'
  }).id('tfce:crafting/seal')

  event.shapeless('2x occultism:chalk_white_impure', [
    'tfc:powder/lime', 'tfc:powder/kaolinite', 'occultism:burnt_otherstone'
  ]).id('tfce:crafting/white_chalk')
  event.shapeless('2x occultism:chalk_purple_impure', [
    'occultism:chalk_white_impure', 'tfc:gem/amethyst', 'tfc:powder/graphite'
  ]).id('tfce:crafting/purple_chalk')
  event.shapeless('4x minecraft:candle', [
    'occultism:tallow', 'tfc:wool_cloth'
  ]).id('tfce:crafting/ritual_candles')

  const ritual = (name, activation, items, output, count) => {
    event.custom({
      type: 'occultism:ritual',
      activation_item: { item: activation },
      duration: 200,
      ingredients: items.map(item => ({ item: item })),
      pentacle_id: 'occultism:craft_foliot',
      result: { id: output, count: count },
      ritual_dummy: { id: output, count: 1 },
      ritual_type: 'occultism:craft'
    }).id('tfce:ritual/' + name)
  }
  ritual('resonant_core', 'tfce:pressed_tablet', [
    'immersiveengineering:wire_copper', 'immersiveengineering:coal_coke',
    'tfce:datura', 'create:brass_sheet'
  ], 'tfce:resonant_core', 2)
  ritual('bind_ember', 'tfce:bimetal_crown', [
    'tfce:seal', 'tfce:seal', 'tfce:seal', 'tfce:seal',
    'tfce:titanium_concentrate', 'immersiveengineering:component_steel'
  ], 'tfce:ember_seed', 1)
  ritual('wart', 'tfce:seal', [
    'tfce:datura', 'tfc:powder/sulfur', 'occultism:otherstone', 'minecraft:clay_ball'
  ], 'minecraft:nether_wart', 8)
  ritual('burner', 'tfcreate:primitive_heater', [
    'tfce:seal', 'tfc:powder/sulfur', 'immersiveengineering:coal_coke', 'create:precision_mechanism'
  ], 'create:blaze_burner', 1)
  ritual('stellar_ember', 'tfce:bimetal_crown', [
    'aeronautics:end_stone_powder', 'planetary_expansion:cerulean_crystal',
    'planetary_expansion:fulgurite', 'planetary_expansion:helium3_crystal'
  ], 'tfce:star_seed', 1)

  const mix = (name, items, output, count, heat) => {
    event.custom({
      type: 'create:mixing',
      heat_requirement: heat,
      ingredients: items.map(item => ({ item: item })),
      results: [{ id: output, count: count }]
    }).id('tfce:mixing/' + name)
  }
  const flux = 'tfce:bound_flux'
  const slag = 'tfce:ember_slag'
  const catalyst = ['tfc:powder/graphite', 'tfc:fire_clay', 'tfc:powder/flux']
  mix('ember_flux', ['tfce:ember_seed'].concat(catalyst), flux, 8, 'heated')
  mix('stellar_flux', ['tfce:star_seed'].concat(catalyst), flux, 16, 'heated')
  mix('recover_flux', [slag, slag, slag, slag, 'tfc:powder/sulfur', 'tfc:fire_clay',
    'immersiveengineering:coal_coke'], flux, 4, 'heated')
  mix('wart', ['minecraft:nether_wart', 'tfce:datura', 'minecraft:clay_ball'],
    'minecraft:nether_wart', 2, 'heated')
  mix('blaze_cake', ['tfc:powder/sulfur', 'immersiveengineering:coal_coke',
    'minecraft:nether_wart', 'tfc:powder/graphite'], 'create:blaze_cake', 2, 'heated')
})
