// priority: 100
// 自定义流体：TFC 坩埚冶金用（不生成世界方块、不提供铁桶）
// 注册 ID 一旦发布不可更改：tfce:molten_stone / tfce:molten_andesite_alloy
// 显示名使用翻译键，文本位于 kubejs/assets/tfce/lang/{zh_cn,en_us}.json。
StartupEvents.registry('fluid', event => {
  event.create('tfce:molten_stone')
    .displayName(Text.translate('fluid.tfce.molten_stone'))
    .stillTexture('tfce:block/molten_stone_still')
    .flowingTexture('tfce:block/molten_stone_flow')
    .noBlock()
    .noBucket()

  event.create('tfce:molten_andesite_alloy')
    .displayName(Text.translate('fluid.tfce.molten_andesite_alloy'))
    .stillTexture('tfce:block/molten_andesite_alloy_still')
    .flowingTexture('tfce:block/molten_andesite_alloy_flow')
    .noBlock()
    .noBucket()
})
