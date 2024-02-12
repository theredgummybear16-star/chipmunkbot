const parseText = require('./../util/text_parser.js')

function bot (bot) {
  bot.chat = {
    queue: [],
    patterns: []
  }
  setInterval(() => {
    if (!bot.loggedIn) { return }

    const message = bot.chat.queue.shift()
    if (message != null) {
      bot._client.write('chat', { message })
    }
  }, 200)

  bot.on('chat', (message, packet) => {
    bot.console.log(`[${bot.host}] ${message.raw}`)

    const msg = message.raw
    if (msg.match(/<.*§r> §r.*/g)) {
      if (packet.sender === '00000000-0000-0000-0000-000000000000') return
      const player = bot.players[packet.sender]
      const message = msg.split('§r> §r')[1]
      bot.emit('message', player, message)
    } else if (msg.match(/<.*> .*/g)) {
      if (packet.sender === '00000000-0000-0000-0000-000000000000') return
      const player = bot.players[packet.sender]
      const message = msg.split('> ')[1]
      bot.emit('message', player, message)
    } else if (msg.match(/.* .*§r: §.*/g)) {
      if (packet.sender === '00000000-0000-0000-0000-000000000000') return
      const player = bot.players[packet.sender]
      const message = msg.split('§r: ')[1].substr(2)
      bot.emit('message', player, message)
    } else if (msg.match(/§.*§b: \/.*/g)) {
      let username = msg.split('§b: ')[0]
      if (username.startsWith('§b')) { username = username.slice(2) }
      const player = bot.players[username]
      if (player == null) return
      const command = msg.split('§b: ')[1]
      bot.emit('cspy', player, command)
    }
  })
}

function client (bot, client) {
  client.on('chat', (packet) => {
    if (JSON.parse(packet.message)?.translate === 'advMode.setCommand.success') return

    const message = parseText(packet.message)
    bot.emit('chat', message, packet)
  })
}

module.exports = { bot, client }
