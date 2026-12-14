// ============================================================
// TFC: Expedition — 服务端脚本入口（框架自检）
// 约定：
//   1. 文件名前缀数字控制加载顺序（00_ 最先），同目录按文件名排序；
//   2. 按功能分子目录（recipes/、tags/、machines/、progression/…）；
//   3. 不要在脚本里留调试日志，仅在需要时用 console.info 并标注 TODO 移除。
// ============================================================

ServerEvents.loaded(event => {
  console.info('[TFC:Expedition] server_scripts loaded')
})
