const { parseNbtText } = require('../util/chat/serialization.js')
const parseText = require('../util/text_parser.js')

function inject (bot) {
  bot.chat = {
    queue: [],
    patterns: [],
    message (message) {
      bot._client.write('chat_message', {
        message,
        timestamp: BigInt(Date.now()),
        salt: 0n,
        offset: 0,
        acknowledged: Buffer.allocUnsafe(3)
      })
    },
    
  
    command (command) {
      bot._client.write('chat_command', {
        command,
        timestamp: BigInt(Date.now()),
        salt: 0n,
        argumentSignatures: [],
        signedPreview: false,
        messageCount: 0,
        acknowledged: Buffer.alloc(3),
        previousMessages: []
      })
    }
  }

  setInterval(() => {
    if (!bot.loggedIn) { return }

    const message = bot.chat.queue.shift()
    if (message != null) {
      if (message[0] === '/') bot.chat.command(message.substring(1))
      else bot.chat.message(message)
    }
  }, 200)

  bot.on('packet.profileless_chat', (packet) => {
    const message = parseNbtText(packet.message)
    const senderName = parseNbtText(packet.name)
    const type = bot.registry?.chatFormattingById[packet.type]

    bot.emit('profileless_chat', { message, senderName, type })
    bot.emit('chat', message)
  })

  bot.on('packet.player_chat', (packet) => {console
    const unsigned = parseNbtText(packet.unsignedChatContent)
    const sender = bot.players.find(player => player.uuid === packet.senderUuid)
    const type = bot.registry?.chatFormattingById[packet.type]

    bot.emit('player_chat', { unsigned, sender, type })
    bot.emit('chat', unsigned)
  })

  bot.on('packet.system_chat', (packet) => {
    if (packet.isActionBar) return

    const message = parseNbtText(packet.content)
    if (message?.translate === 'advMode.setCommand.success') return

    bot.emit('system_chat', message)
    bot.emit('chat', message)
  })
}

module.exports = inject
