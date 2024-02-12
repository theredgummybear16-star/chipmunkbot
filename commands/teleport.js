const name = 'teleport'
const description = 'halal tp command lol'
const usages = ['<args...>']
const aliases = ['teleport', 'tp']
const enabled = true

const permLevel = 0

function execute (bot, cmd, player, args, handler) {
  bot.exploits.execute(`as ${player.UUID} at @s run teleport ${args.join(' ')}`)
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }
