const name = 'spawnmob'
const description = 'but better'
const usages = ['<amount> [entity]']
const aliases = ['spawnmob']
const enabled = true

const permLevel = 0

function execute (bot, cmd, player, args, handler) {
  const amount = parseInt(args.shift()) || 0
  const entity = args.shift() ?? 'pig'

  const arr = []
  while (arr.length < amount) {
    arr.push(`{id:'${entity.replace(/'/g, '\\\'')}'}`)
  }
  bot.exploits.execute(`at ${player.UUID} run summon area_effect_cloud ~ ~ ~ {Passengers:[${arr.join(',')}]}`)
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }
