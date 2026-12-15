// priority: 100
// TFC 19 种可用 Create 序列组装制板/双层薄板的金属。
// KubeJS 2101 不允许在 server_scripts 改写 global，按 TFCR2 的做法使用顶层 const 共享；
// 本文件 priority: 100，先于 tags/item.js 与 recipes/create/materials.js 加载。
const TFCE_SHEET_METALS = [
  'bismuth', 'bismuth_bronze', 'black_bronze', 'black_steel', 'blue_steel',
  'brass', 'bronze', 'cast_iron', 'copper', 'gold', 'nickel', 'red_steel',
  'rose_gold', 'silver', 'steel', 'sterling_silver', 'tin', 'wrought_iron', 'zinc'
]

// 标准金属板（1 锭 = 100 mB）：IE 金属板为主体，黄铜使用 Create 黄铜板。
// TFC 薄板（2 锭 = 200 mB）只属于 TFC 重板体系，不再作为 c:plates 成员。
// 格式：[金属键, 锭标签, 标准板物品, TFC 薄板物品]；
// 手工：TFC 薄板 + 剪线钳 -> 2 标准板；自动：Create 压印 1 锭 -> 1 标准板（8 种已有兼容配方，
// 缺失的铜/金/铁/黄铜由 recipes/metal/plates.js 补齐）；不保留 TFC 砧制板配方。
const TFCE_PLATE_METALS = [
  ['copper', 'c:ingots/copper', 'immersiveengineering:plate_copper', 'tfc:metal/sheet/copper'],
  ['gold', 'c:ingots/gold', 'immersiveengineering:plate_gold', 'tfc:metal/sheet/gold'],
  ['iron', 'c:ingots/iron', 'immersiveengineering:plate_iron', 'tfc:metal/sheet/wrought_iron'],
  ['nickel', 'c:ingots/nickel', 'immersiveengineering:plate_nickel', 'tfc:metal/sheet/nickel'],
  ['silver', 'c:ingots/silver', 'immersiveengineering:plate_silver', 'tfc:metal/sheet/silver'],
  ['steel', 'c:ingots/steel', 'immersiveengineering:plate_steel', 'tfc:metal/sheet/steel'],
  ['brass', 'c:ingots/brass', 'create:brass_sheet', 'tfc:metal/sheet/brass'],
  ['aluminum', 'c:ingots/aluminum', 'immersiveengineering:plate_aluminum', 'tfc_ie_addon:metal/sheet/aluminum'],
  ['constantan', 'c:ingots/constantan', 'immersiveengineering:plate_constantan', 'tfc_ie_addon:metal/sheet/constantan'],
  ['electrum', 'c:ingots/electrum', 'immersiveengineering:plate_electrum', 'tfc_ie_addon:metal/sheet/electrum'],
  ['lead', 'c:ingots/lead', 'immersiveengineering:plate_lead', 'tfc_ie_addon:metal/sheet/lead'],
  ['uranium', 'c:ingots/uranium', 'immersiveengineering:plate_uranium', 'tfc_ie_addon:metal/sheet/uranium']
]
