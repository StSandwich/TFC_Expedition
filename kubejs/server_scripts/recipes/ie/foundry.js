ServerEvents.recipes(event => {
  // 12 份中 9 份砌炉，余下 3 份可投产。首锅不需要焦炭、电力或加热器。
  event.custom({
    type: 'create:mixing',
    ingredients: [
      [{ item: 'occultism:burnt_otherstone' }, { item: 'occultism:burnt_otherrock' }],
      { item: 'tfc:powder/graphite' },
      { item: 'tfc:mortar' }, { item: 'tfc:mortar' }, { item: 'tfc:mortar' }
    ],
    results: [{ id: 'tfce:spirit_mortar', count: 12 }]
  }).id('tfce:mixing/spirit_mortar')

  // IE 12.4.2 的金属压机本身需要重型工程块，首张符板须能在通电前制作。
  event.recipes.create.mechanical_crafting('tfce:pressed_tablet', [
    ' m ',
    'msm',
    ' g '
  ], {
    m: 'tfce:spirit_mortar',
    s: '#c:plates/steel',
    g: 'create:cogwheel'
  }).id('tfce:mechanical_crafting/pressed_tablet')

  event.custom({
    type: 'immersiveengineering:metal_press',
    energy: 2400,
    input: { item: 'tfce:spirit_mortar' },
    mold: 'immersiveengineering:mold_plate',
    result: { id: 'tfce:pressed_tablet' }
  }).id('tfce:metal_press/pressed_tablet')

  // 保留原精密构件流水线，首把工程师锤仍走原路线。
  event.custom({
    type: 'create:deploying',
    ingredients: [{ item: 'tfce:resonant_core' }, { item: 'create:cogwheel' }],
    results: [{ id: 'create:precision_mechanism' }]
  }).id('tfce:deploying/resonant_mechanism')

  event.custom({
    type: 'create:mixing',
    ingredients: [
      { item: 'tfce:resonant_core' }, { item: 'tfc:ceramic/fire_brick' },
      { item: 'tfc:powder/kaolinite' }
    ],
    results: [{ id: 'tfce:seal', count: 4 }]
  }).id('tfce:mixing/resonant_seals')
})
