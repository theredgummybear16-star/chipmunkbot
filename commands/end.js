const name = 'end'
const description = 'Ends the bot\'s client.'
const usages = []
const aliases = ['end']
const enabled = true

const permLevel = 0

function execute (bot, cmd, player, args, handler) {
  bot.end()
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }
