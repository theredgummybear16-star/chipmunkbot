const name = 'eval'
const description = 'secure!!1'
const usages = ['<code...>']
const aliases = ['eval']
const enabled = true

const permLevel = 0

const util = require('util')

function execute (bot, cmd, player, args, handler) {
  const result = bot.eval(args.join(' ').replace(/\xa7.?/g, ''))
  bot.core.run('minecraft:tellraw @a ' + JSON.stringify({ text: util.inspect(result), color: bot.colors.primary }))
}

module.exports = { name, description, usages, aliases, enabled, execute, permLevel }
