function inject (bot) {
  bot.kbwl = {}
  bot.kbwl.enabled = false
  bot.kbwl.players = ['_ChipMC_']

  bot._client.on('player_info', (packet) => {
    if (bot.kbwl.enabled && packet.action === 0) {
      packet.data.forEach((player) => {
        if (player.UUID !== bot._client.uuid && !bot.kbwl.players.includes(player.name)) { bot.exploits.titleKick(`@a[name="${player.name.replace(/"/, '\\"')}"]`) }
      })
    }
  })
}

module.exports.bot = inject
