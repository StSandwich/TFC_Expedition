ServerEvents.recipes(event => {
  // ============================================================
  // Sable: Floaters 兼容
  // 模组配方保持原样（与 TFCR2 一致）：
  //   - minecraft:string 可由 IE 麻纤维合成
  //   - minecraft:stick 可由 TFC 树枝/木棍捆合成
  //   - minecraft:iron_nugget 可由本包 Create 搅拌 / TFC 焊接获得（recipes/tfc/nuggets.js）
  // 仅原版木桶被 TFC 禁用，参考 TFCR2 kubejs.js 补回木桶配方；
  // 本包标准铁板为 #c:plates/iron（TFCR2 原配方使用 create:iron_sheet）。
  // ============================================================
  event.shaped('6x minecraft:barrel', [
    'QLQ',
    'Q Q',
    'QLQ'
  ], {
    L: '#c:plates/iron',
    Q: '#c:chests/wooden'
  }).id('tfce:crafting/barrel')
})
