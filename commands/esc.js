const name = 'esc'
const description = 'among.us website'
const usages = []
const aliases = ['esc']
const enabled = true

const permLevel = 0

function execute (bot, cmd, player, args, handler) {
  bot.core.run('/tellraw @a ' + JSON.stringify({ text: 'Click here to get kicked!', underlined: true, clickEvent: { action: 'run_command', value: '/\x1bi' } }))
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }
