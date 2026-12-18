// ============================================================
// 魔鬼之梦：群峦(TFC)作物
//   - 使用 KubeJS TFC 的 tfc:crop 构建器，可种在群峦耕地上
//   - 0..8 共 9 个生长阶段；贴图/模型只分两个阶段：
//     growth < 100%（age 0..7）使用幼苗模型，仅 growth = 100%（age 8）切换成熟模型
//   - growthModifier 0.07：按 TFC 生长结算，约 2 天（48000 tick）成熟
//   - 种子：tfce:datura_seeds；成熟果实由 drops 事件掉落 tfce:datura
// ============================================================
StartupEvents.registry('item', event => {
  event.create('tfce:datura')
    .displayName(Text.translate('item.tfce.datura'))
    .texture('occultism:item/datura')
})

StartupEvents.registry('block', event => {
  event.create('tfce:datura', 'tfc:crop')
    .displayName(Text.translate('block.tfce.datura'))
    .stages(8)
    .growthModifier(0.07)
    .expiryModifier(16)
    .requiredNitrogen(0.1)
    .requiredPhosphorous(0.1)
    .requiredPotassium(0.1)
    .models((age, m) => {
      // 只有 growth = 1.0（age 8）时才显示成熟模型
      m.parent(age >= 8 ? 'occultism:block/crop/datura_stage5' : 'occultism:block/crop/datura_stage0')
    })
    .deadBlock(d => {
      d.models((stage, m) => m.parent('occultism:block/crop/datura_stage0'))
    })
    .seedItem(seed => {
      seed.displayName(Text.translate('item.tfce.datura_seeds'))
      seed.texture('occultism:item/datura_seeds')
    })
    .productItem(null)
})
