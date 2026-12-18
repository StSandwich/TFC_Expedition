ServerEvents.tags('item', event => {
  // 原版铁制品在群峦中由「锻铁」承担；先解决 Create/IE 配方里 c:ingots/iron 等标签为空的问题。
  // 注意：不要给 c:storage_blocks/iron 挂 TFC 装饰金属块——那是 4 薄板 + 锤子做的低价装饰块，
  // 挂上后某些按 storage_blocks 解压的配方会变成刷锭漏洞。
  event.add('c:ingots/iron', 'tfc:metal/ingot/wrought_iron')
  // 铁粒仅用于 Create / IE 合成输入（灯、笼灯等），不提供粒 -> TFC 锭逆向配方。
  // Create 已自带 c:nuggets/zinc 与 c:nuggets/brass，无需重复添加。
  event.add('c:nuggets/iron', 'minecraft:iron_nugget')
  // 群峦的红石粉即原版红石；补齐标签，避免 IE 发电机 / Create 玫瑰石英配方输入为空。
  event.add('c:dusts/redstone', 'minecraft:redstone')
  // 宇航学分离药柱使用通用火药标签；TFC 火药即 minecraft:gunpowder
  event.add('c:gunpowders', 'minecraft:gunpowder')

  // 标准金属板标签统一口径（1 锭 = 100 mB）：
  //   - c:plates/<metal> 只允许标准板：IE plate_<metal>（铁=plate_iron）+ create:brass_sheet；
  //   - TFC 薄板（2 锭）属于 c:sheets/*，不再加入 c:plates/*；
  //   - Create 的铜板/铁板/金板已退出标准板体系：同时从子标签 c:plates/<metal>
  //     与父标签 c:plates 的直接条目中移除（Create 在父标签里也直接列出了这三项）。
  event.remove('c:plates/copper', 'create:copper_sheet')
  event.remove('c:plates/iron', 'create:iron_sheet')
  event.remove('c:plates/gold', 'create:golden_sheet')
  event.remove('c:plates', 'create:copper_sheet')
  event.remove('c:plates', 'create:iron_sheet')
  event.remove('c:plates', 'create:golden_sheet')

  // ============================================================
  // Create 相关群峦适配（2026-12-16）：
  //   - Create 面团/食物使用 c:flours/wheat 与 c:sands/*；TFC 面粉/沙子需要补入标签
  //   - Create 纸浆标签加入 TFC/AFC 树苗与 IE 木粉，避免纸板链依赖原版甘蔗/竹子
  //   - c:barrels/wooden 由数据包补入 #tfc:barrels（见 kubejs/data/c/tags/item/barrels/wooden.json）
  // ============================================================
  // TFC More Items 把 IE/Create 标准板写进了 c:sheets/*；标准板（100 mB）与 TFC 薄板（200 mB）
  // 属于不同层级，必须从 c:sheets/* 移除，避免 TFC 砧/焊接配方用标准板冒充 TFC 薄板。
  TFCE_PLATE_METALS.forEach(([metal, ingotTag, plate]) => {
    event.remove(`c:sheets/${metal}`, plate)
  })

  // TFC 矿物宝石补齐通用 c:gems/* 标签（TFCR2 生态的 TerraFirmaThings 王冠等配方需要）。
  event.add('c:gems/opal', 'tfc:gem/opal')
  event.add('c:gems/ruby', 'tfc:gem/ruby')
  event.add('c:gems/sapphire', 'tfc:gem/sapphire')
  event.add('c:gems/topaz', 'tfc:gem/topaz')

  // Create: Aeroworks 踏板模块需要石质压力板；原版石质压力板在 TFC 无配方，
  // 统一指向 TFC 岩石压力板（含全部 TFC 岩石变体）。
  event.add('tfce:stone_pressure_plates', /^tfc:rock\/pressure_plate\//)

  event.add('c:flours', 'tfc:food/wheat_flour')
  event.add('c:flours/wheat', 'tfc:food/wheat_flour')
  event.add('c:sands/colorless', [
    'tfc:sand/white', 'tfc:sand/yellow', 'tfc:sand/brown',
    'tfc:sand/black', 'tfc:sand/green', 'tfc:sand/pink'
  ])
  event.add('c:sands/red', 'tfc:sand/red')
  // TFC/AFC 树苗已由 #minecraft:saplings 自动进入 create:pulpifiable，无需重复逐项添加
  event.add('create:pulpifiable', 'immersiveengineering:dust_wood')
})
