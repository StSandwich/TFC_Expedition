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

  // 标准金属板标签统一口径（1 锭 = 100 mB）：
  //   - c:plates/<metal> 只允许标准板：IE plate_<metal>（铁=plate_iron）+ create:brass_sheet；
  //   - TFC 薄板（2 锭）属于 c:sheets/*，不再加入 c:plates/*；
  //   - Create 的铜板/铁板/金板已退出标准板体系，从 c:plates 标签移除。
  event.remove('c:plates/copper', 'create:copper_sheet')
  event.remove('c:plates/iron', 'create:iron_sheet')
  event.remove('c:plates/gold', 'create:golden_sheet')
})
