function bot (bot) {
  bot.on('login', () => {
    bot.chat.queue.push('/commandspy:commandspy on')
    // bot.chat.queue.push('/essentials:vanish enable')
    bot.chat.queue.push('/essentials:god enable')
  })

  bot.on('cspy', (player, command) => {
    if (command.startsWith('/')) { command = command.slice(1) }
    const args = command.split(' ')
    command = args.shift()

    switch (command) {
      case 'icu':
      case 'icontrolu:icu':
        if (args[0] === 'control' && (bot._client.username.startsWith(args[1]) || args[1] === bot._client.uuid)) { bot.core.run(`essentials:sudo ${player.UUID} icontrolu:icu stop`) }
    }
  })

  bot.on('chat', (message) => {
    // if (/\u00a76Vanish for .*\u00a76: disabled/.test(message.raw)) { bot.core.run(`sudo ${bot._client.uuid} essentials:vanish enable`) } else if (/§6God mode§c disabled§6./.test(message.raw)) { bot.core.run(`sudo ${bot._client.uuid} essentials:god enable`) } else if (/§rSuccessfully disabled CommandSpy/.test(message.raw)) { bot.core.run(`sudo ${bot._client.uuid} commandspy:commandspy on`) } else if (/§6Your nickname is now .*§6./.test(message.raw)) { bot.core.run(`essentials:nick ${bot._client.uuid} off`) }
  })

  bot._client.on('player_info', (packet) => {
    if (packet.action === 0) {
      packet.data.forEach((player) => {
        if (player.UUID === bot._client.uuid && player.name !== bot._client.username) { bot.core.run(`essentials:sudo ${bot._client.uuid} username ${bot._client.username}`) }
      })
    }
  })
}
function client (bot, client) {
  client.on('game_state_change', (packet) => {
    switch (packet.reason) {
      case 3:
        if (packet.gameMode !== 1) { bot.chat.queue.push('/minecraft:gamemode creative @s[type=player]') }
        break
      case 4:
        bot._client.write('client_command', { payload: 0 })
    }
  })

  client.on('update_health', (packet) => {
    if (packet.health <= 0) { bot._client.write('client_command', { payload: 0 }) }
  })

  // bot._client.on('declare_commands', () => bot.chat.queue.push(bot.brand === 'kaboom' ? '/op @s[type=player]' : '/trigger opme')) // assumes that the vanilla server has an 'opme' trigger
}

module.exports = { bot, client }
