// ============================================================
// Primitive creatures：禁用自然生成（含区块生成、巡逻、刷怪笼等），
// 计划后续改为随遗迹/ruins 结构或脚本定向生成。
// 保留命令、刷怪蛋、繁殖、转化、结构生成，便于后续接入。
//
// 注意：不能放行 MOB_SUMMONED。该模组的生成判定本身会在
// D1~D7Procedure / W6665Procedure / Nahida1Procedure 中调用
// EntityType.spawn(..., MobSpawnType.MOB_SUMMONED) 额外生成同类生物
// （例如 Beast 的 D6Procedure 是生成判定，却有 20% 概率直接刷出一只 Beast），
// 放行 MOB_SUMMONED 会让 checkSpawn 取消原自然生成后仍留下这只额外生物。
// ============================================================
(() => {
  const PRIMITIVE_CREATURES_ENTITIES = [
    'primitive_creatures:beast',
    'primitive_creatures:golem_2',
    'primitive_creatures:idolater_',
    'primitive_creatures:iloger_1',
    'primitive_creatures:iloger_2',
    'primitive_creatures:iloger_3',
    'primitive_creatures:iloger_4',
    'primitive_creatures:iloger_5',
    'primitive_creatures:iloger_6',
    'primitive_creatures:iloger_10',
    'primitive_creatures:musselwarden',
    'primitive_creatures:nahida',
    'primitive_creatures:piloger_9',
    'primitive_creatures:tfc',
    'primitive_creatures:viloger_10',
    'primitive_creatures:wiloger'
  ]
  const ALLOWED_SPAWN_TYPES = new Set([
    'COMMAND',
    'SPAWN_EGG',
    'STRUCTURE',
    'BREEDING',
    'CONVERSION',
    'BUCKET'
  ])

  PRIMITIVE_CREATURES_ENTITIES.forEach(id => {
    EntityEvents.checkSpawn(id, event => {
      const spawnType = event.getType().name()
      if (!ALLOWED_SPAWN_TYPES.has(spawnType)) {
        event.cancel()
      }
    })
  })
})()
