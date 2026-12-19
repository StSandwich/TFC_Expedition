ServerEvents.recipes(event => {
  event.remove({ id: /^occultism:crushing\/(?!iesnium_).*_from_(ore|raw|raw_block)$/ })
})
