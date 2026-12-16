ServerEvents.recipes(event => {
  // Copycats+ 的 4 条配方直接使用 create:zinc_ingot；
  // 本包 Create 锌锭不在生产链内，统一替换为 c:ingots/zinc（TFC 锌锭）。
  event.replaceInput({ mod: 'copycats' }, 'create:zinc_ingot', '#c:ingots/zinc')
})
