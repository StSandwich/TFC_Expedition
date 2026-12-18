// priority: 10
(() => {
  // ============================================================
  // Occultism × TFC 交互兼容（KubeJS 部分）
  //   1. 占卜棒调谐 TFC 原岩 / TFC 原木 / TFC 树叶 -> 写入
  //      occultism:divination_linked_block 组件
  //      （TFC 锡/锌/金/银矿的调谐与矿种扫描由 TFCE 本地模组实现）
  //   2. 灵火生成由 TFCE 本地模组迁移实现（TFC 打火器 + 魔鬼之梦）
  //   神圣曼陀罗掉落已改由战利品表覆盖实现：
  //     kubejs/data/tfc/loot_table/blocks/plant/sacred_datura.json
  // 注意：Level#isClientSide 是方法，必须带括号调用。
  // ============================================================

  const TFC_DIVINATION_BLOCKS = {
    'tfc:rock/raw/andesite': 'occultism:otherstone_natural',
    'tfc:rock/raw/diorite': 'occultism:otherrock_natural'
  }

  function resolveDivinationTarget(blockId) {
    if (TFC_DIVINATION_BLOCKS[blockId]) {
      return TFC_DIVINATION_BLOCKS[blockId]
    }

    const woodMatch = /^(?:tfc|afc):wood\/(.+)$/.exec(blockId)
    if (!woodMatch) return null

    const path = woodMatch[1]
    if (path.startsWith('leaves/')) return 'occultism:otherworld_leaves_natural'
    if (path.includes('stripped')) return 'occultism:stripped_otherworld_log_natural'
    if (path.startsWith('log/') || path.startsWith('wood/')) return 'occultism:otherworld_log_natural'
    return null
  }

  // ---------- 成熟作物额外掉落魔鬼之梦果 ----------
  BlockEvents.drops(event => {
    if (String(event.block.id) !== 'tfce:datura') return
    const be = event.level.getBlockEntity(event.block.pos)
    if (!be || be.getGrowth() < 1.0) return

    const count = 2 + event.level.getRandom().nextInt(3)
    const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
    const ItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
    const fruit = BuiltInRegistries.ITEM.get(ResourceLocation.parse('tfce:datura'))
    if (fruit) {
      event.addItem(new ItemStack(fruit, count))
    }
  })

  // ---------- 占卜棒调谐 TFC 方块 ----------
  BlockEvents.rightClicked(event => {
    const player = event.player
    const level = event.level
    if (!player || player.isSpectator() || level.isClientSide()) return

    const item = player.getItemInHand(event.hand)
    if (item.id !== 'occultism:divination_rod' || !player.isShiftKeyDown()) return

    const targetId = resolveDivinationTarget(String(event.block.id))
    if (!targetId) return

    try {
      const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
      const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
      const OccultismDataComponents = Java.loadClass('com.klikli_dev.occultism.registry.OccultismDataComponents')

      const targetBlock = BuiltInRegistries.BLOCK.get(ResourceLocation.parse(targetId))
      if (!targetBlock) return

      item.override(
        OccultismDataComponents.DIVINATION_LINKED_BLOCK.get(),
        targetBlock.builtInRegistryHolder()
      )
      player.tell(Text.translatable(
        'message.tfce.divination_rod.attuned',
        Text.translatable(targetBlock.getDescriptionId())
      ))
    } catch (err) {
      console.error('[tfce] occultism divination rod attunement failed: ' + err)
    }
  })
})()
