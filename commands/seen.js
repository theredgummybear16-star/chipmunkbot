const { literal, argument, string, DynamicCommandExceptionType } = require('brigadier-commands')
const TextMessage = require('../util/command/text_message')
const NEVER_SEEN_ERROR = new DynamicCommandExceptionType(username => new TextMessage([username, ' was never seen']))

module.exports = {
  register (dispatcher) {
    const node = dispatcher.register(
      literal('seen')
        .then(
          argument('username', string())
            .executes(this.seenCommand)
        )
    )

    node.description = 'Shows when a player was first and last seen'
    node.permissionLevel = 0
  },

  seenCommand (context) {
    const source = context.source
    const bot = source.bot

    const username = context.getArgument('username')
    if (bot.seen[username] == null) throw NEVER_SEEN_ERROR.create(username)

    const { first, last } = bot.seen[username]
    source.sendFeedback([
      { text: '', ...bot.styles.primary },
      { text: username, ...bot.styles.secondary },
      ' was first seen on ',
      { text: first, ...bot.styles.secondary },
      ' and last seen on ',
      { text: last, ...bot.styles.secondary }
    ], false)
  }
}
