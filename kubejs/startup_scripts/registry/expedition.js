StartupEvents.registry('item', event => {
  const materials = [
    'spirit_mortar',
    'pressed_tablet',
    'resonant_core',
    'crown_blank',
    'unfinished_crown',
    'bimetal_crown',
    'seal',
    'ember_seed',
    'bound_flux',
    'ember_slag',
    'titanium_concentrate',
    'lunar_navigator',
    'unfinished_navigator',
    'star_seed',
    'rail_bundle',
    'unfinished_rail'
  ]
  materials.forEach(name => {
    event.create('tfce:' + name)
  })
})
