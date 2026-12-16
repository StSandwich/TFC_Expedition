PlayerEvents.loggedIn(event => {
  const { player } = event
  if (!player.persistentData.tfceColdSweatStart) {
    player.persistentData.tfceColdSweatStart = true
    // Cold Sweat 配合群峦气候后开局较严苛：首次登录提供一个温度计与 20 分钟恩典。
    player.give('cold_sweat:thermometer')
    player.potionEffects.add('cold_sweat:grace', 20 * 60 * 20)
  }
})
