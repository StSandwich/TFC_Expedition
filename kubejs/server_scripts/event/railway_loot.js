ServerEvents.generateData('after_mods', event => {
  const compat = {
    biomesoplenty: 'dead fir hellbark jacaranda magic mahogany palm redwood umbran willow',
    blue_skies: 'bluebright dusk frostbright lunar maple starlit',
    byg: 'aspen baobab blue_enchanted bulbis cika cypress ebony embur ether fir green_enchanted holly imparius jacaranda lament mahogany maple nightshade palm pine rainbow_eucalyptus redwood skyris sythian white_mangrove willow witch_hazel zelkova',
    create_dd: 'rose rubber smoked spirit',
    hexcasting: 'edified',
    natures_spirit: 'aspen cypress fir ghaf joshua maple olive palo_verde redwood sugi willow wisteria',
    quark: 'ancient azalea blossom',
    twilightforest: 'canopy darkwood mangrove minewood sortingwood timewood transwood twilight_oak'
  }
  Object.keys(compat).forEach(mod => {
    compat[mod].split(' ').forEach(wood => {
      const track = 'track_' + mod + '_' + wood
      ;['', '_narrow', '_wide'].forEach(gauge => {
        if (!Item.exists('railways:' + track + gauge)) {
          event.json('railways:loot_table/blocks/' + track + gauge, { type: 'minecraft:empty', pools: [] })
        }
      })
    })
  })
})
